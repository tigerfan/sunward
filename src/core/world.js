// Shared procedural world definition: path, terrain height, biomes and fields.
// Deterministic and analytic so terrain meshes, vegetation, gameplay physics,
// pylons and collectibles all agree on where everything is.

import { fbm2, valueNoise2, smoothstep, clamp, lerp, TAU } from './noise.js';

// ---------------------------------------------------------------------------
// Winding dirt path. Forward in the game is -Z; z is the path parameter.
// ---------------------------------------------------------------------------
export const PATH_HALF_WIDTH = 2.45;
export const PATH_SHOULDER = 3.4;

// The trail's heading (degrees to the rider's right of -Z) is authored as a
// smooth storybook curve: a gentle sunward sweep for the opening vista, then
// long, graceful S-bends that wind forever through the hills. We integrate the
// heading into a lookup table once at boot so pathX/pathXDeriv stay O(1).
const PATH_KNOTS = [
  [0, 0], [20, 6], [45, 10], [70, 8], [100, 2], [130, -5], [160, -12],
  [190, -18], [215, -10], [240, 4], [270, 18], [300, 22], [330, 12],
  [360, -8], [390, -22], [420, -20], [450, -4], [480, 14], [510, 22],
  [540, 14], [570, -4], [600, -18], [630, -16], [660, 0], [690, 14],
  [720, 14], [750, 4], [780, 0],
];
const D2R = Math.PI / 180;

function hermiteKnots(a) {
  const K = PATH_KNOTS;
  if (a <= 0) return 0;
  if (a >= K[K.length - 1][0]) return K[K.length - 1][1];
  let i = 0;
  while (i < K.length - 2 && a > K[i + 1][0]) i++;
  const x0 = K[i][0], y0 = K[i][1], x1 = K[i + 1][0], y1 = K[i + 1][1];
  const m0 = i > 0 ? (y1 - K[i - 1][1]) / (x1 - K[i - 1][0]) : (y1 - y0) / (x1 - x0);
  const m1 = i < K.length - 2 ? (K[i + 2][1] - y0) / (K[i + 2][0] - x0) : (y1 - y0) / (x1 - x0);
  const h = x1 - x0;
  const t = (a - x0) / h;
  const t2 = t * t, t3 = t2 * t;
  return (2 * t3 - 3 * t2 + 1) * y0 + (t3 - 2 * t2 + t) * h * m0 + (-2 * t3 + 3 * t2) * y1 + (t3 - t2) * h * m1;
}

function periodicHeading(a) {
  const t = a - 780;
  return 17 * Math.sin(t * 0.021) + 8.5 * Math.sin(t * 0.044 + 0.9) + 4 * Math.sin(t * 0.011 + 1.7);
}

function pathHeading(a) {
  if (a <= 0) return 14 * Math.sin(a * 0.03) + 8 * Math.sin(a * 0.07);
  if (a >= 860) return periodicHeading(a);
  const hk = a <= 780 ? hermiteKnots(a) : 0;
  const hp = periodicHeading(a);
  return hk + (hp - hk) * smoothstep(720, 860, a);
}

const PATH_Z_MIN = -20000;
const PATH_Z_MAX = 2000;
const PATH_STEP = 1;
const PATH_LEN = Math.round((PATH_Z_MAX - PATH_Z_MIN) / PATH_STEP) + 1;
const PATH_TABLE = new Float32Array(PATH_LEN);
const PATH_ZERO = -PATH_Z_MIN;
{
  PATH_TABLE[PATH_ZERO] = 0;
  for (let i = PATH_ZERO; i > 0; i--) {
    const zMid = PATH_Z_MIN + i * PATH_STEP - 0.5;
    const slope = -Math.tan(pathHeading(-zMid) * D2R);
    PATH_TABLE[i - 1] = PATH_TABLE[i] - slope;
  }
  for (let i = PATH_ZERO; i < PATH_LEN - 1; i++) {
    const zMid = PATH_Z_MIN + i * PATH_STEP + 0.5;
    const slope = -Math.tan(pathHeading(-zMid) * D2R);
    PATH_TABLE[i + 1] = PATH_TABLE[i] + slope;
  }
}

export function pathX(z) {
  let f = (z - PATH_Z_MIN) / PATH_STEP;
  if (f <= 0) return PATH_TABLE[0] + (-Math.tan(pathHeading(-PATH_Z_MIN) * D2R)) * (z - PATH_Z_MIN);
  if (f >= PATH_LEN - 1) return PATH_TABLE[PATH_LEN - 1] + (-Math.tan(pathHeading(-PATH_Z_MAX) * D2R)) * (z - PATH_Z_MAX);
  const i = Math.floor(f);
  const t = f - i;
  return PATH_TABLE[i] + (PATH_TABLE[i + 1] - PATH_TABLE[i]) * t;
}

export function pathXDeriv(z) {
  return -Math.tan(pathHeading(-z) * D2R);
}

// Gentle, bikeable elevation profile. Baseline around y = 6.
export function pathY(z) {
  return (
    6.4 +
    4.0 * Math.sin(z * 0.0105 + 0.9) +
    1.9 * Math.sin(z * 0.024 + 0.3) +
    0.85 * Math.sin(z * 0.0062 + 2.0)
  );
}

export function pathYDeriv(z) {
  return (
    4.0 * 0.0105 * Math.cos(z * 0.0105 + 0.9) +
    1.9 * 0.024 * Math.cos(z * 0.024 + 0.3) +
    0.85 * 0.0062 * Math.cos(z * 0.0062 + 2.0)
  );
}

// Closest parameter t on the path curve for a world point (x, z).
export function closestPathZ(x, z) {
  let t = z;
  for (let i = 0; i < 3; i++) {
    const px = pathX(t);
    const dx = pathXDeriv(t);
    t = z - (px - x) * dx;
    // Keep the solve local; far-away points only need a good approximation.
    t = clamp(t, z - 70, z + 70);
  }
  return t;
}

export function pathDistance(x, z) {
  const t = closestPathZ(x, z);
  const dx = x - pathX(t);
  const dz = z - t;
  return Math.sqrt(dx * dx + dz * dz);
}

// Frame on the path at parameter z, facing forward (-Z direction of travel).
export function pathFrame(z) {
  const a = pathXDeriv(z);
  const L = Math.sqrt(1 + a * a);
  const yaw = Math.atan2(a, 1.0);
  return {
    x: pathX(z),
    y: pathY(z),
    z,
    yaw,
    forwardX: -a / L,
    forwardZ: -1 / L,
    rightX: 1 / L,
    rightZ: -a / L,
    slope: -pathYDeriv(z) / Math.sqrt(1 + a * a + pathYDeriv(z) * pathYDeriv(z)),
  };
}

// Point offset laterally (positive = rider's right when travelling forward).
export function pathOffsetPoint(z, lateral) {
  const f = pathFrame(z);
  return { x: f.x + f.rightX * lateral, z: f.z + f.rightZ * lateral };
}

// ---------------------------------------------------------------------------
// Rolling hills. Hill amplitude grows away from the path corridor so the road
// always sits in gentle, rideable terrain while the surrounding land rolls.
// ---------------------------------------------------------------------------
export function hillField(x, z) {
  return (
    15.5 * fbm2(x * 0.0062 + 11.0, z * 0.0062 + 3.0, 4, 21) +
    6.2 * fbm2(x * 0.018 - 4.0, z * 0.018 + 7.0, 3, 47) +
    1.6 * fbm2(x * 0.058 + 2.0, z * 0.058 - 3.0, 2, 73)
  );
}

const PATH_CORRIDOR_IN = 3.1;
const PATH_CORRIDOR_OUT = 27.0;

export function terrainHeight(x, z) {
  const t = closestPathZ(x, z);
  const dx = x - pathX(t);
  const dz = z - t;
  const d = Math.sqrt(dx * dx + dz * dz);
  const base = pathY(t);
  const w = smoothstep(PATH_CORRIDOR_IN, PATH_CORRIDOR_OUT, d);
  let h = base + w * hillField(x, z);
  // Soft micro-relief only outside the road bed.
  const micro = smoothstep(3.3, 8.0, d);
  h += micro * (0.32 * fbm2(x * 0.16 + 4.0, z * 0.16 - 2.0, 2, 5) + 0.1 * valueNoise2(x * 0.55, z * 0.55, 9));
  // Shallow grassy verge just off the path so it feels nestled into the land.
  return h;
}

export function terrainNormal(x, z, out = { x: 0, y: 1, z: 0 }) {
  const e = 0.55;
  const hx = terrainHeight(x + e, z) - terrainHeight(x - e, z);
  const hz = terrainHeight(x, z + e) - terrainHeight(x, z - e);
  const nx = -hx;
  const ny = 2 * e;
  const nz = -hz;
  const len = Math.hypot(nx, ny, nz);
  out.x = nx / len;
  out.y = ny / len;
  out.z = nz / len;
  return out;
}

export function terrainSlope(x, z, dirX, dirZ) {
  const e = 0.75;
  return (
    terrainHeight(x + dirX * e, z + dirZ * e) - terrainHeight(x - dirX * e, z - dirZ * e)
  ) / (2 * e);
}

// ---------------------------------------------------------------------------
// Biomes / vegetation masks.
// ---------------------------------------------------------------------------
export function fieldBelt(x, z) {
  // Guaranteed sunflower fields framing the opening stretch, plus a wide
  // recurring belt further along the route so fields never vanish.
  const ahead = -z;
  const startBelt = smoothstep(-55, -5, ahead) * (1 - smoothstep(150, 235, ahead));
  const rolling = 0.55 + 0.45 * Math.sin(ahead * 0.021 + 1.3);
  return Math.max(startBelt, smoothstep(200, 280, ahead) * rolling * 0.9);
}

// 0..1 — how strongly a point belongs to a sunflower field.
export function sunflowerField(x, z) {
  const t = closestPathZ(x, z);
  const dx = x - pathX(t);
  const dz = z - t;
  const d = Math.sqrt(dx * dx + dz * dz);
  const macro = fbm2(x * 0.0105 + 31.0, z * 0.0105 - 12.0, 3, 101);
  const fine = fbm2(x * 0.028 - 5.0, z * 0.028 + 8.0, 2, 131);
  let field = macro * 0.78 + fine * 0.22;
  const belt = fieldBelt(x, z);
  const nearStart = (1 - smoothstep(7, 58, d)) * belt;
  field = Math.max(field, nearStart * 0.95 - 0.1);
  // Side bias: right side of the opening path is a proud sunflower hillside.
  if (z > -170 && z < 12) {
    const side = smoothstep(-2, 18, dx) * (1 - smoothstep(84, 130, d));
    field = Math.max(field, side * 0.85);
  }
  field = field - 0.22 * smoothstep(50, 120, d) * (1 - belt);
  const edge = smoothstep(4.6, 7.4, d);
  return clamp(smoothstep(0.12, 0.46, field) * edge, 0, 1);
}

// Open meadow / grass quality (0..1): dense lush grass away from the road bed.
export function grassDensity(x, z, d = pathDistance(x, z)) {
  const lush = 0.62 + 0.38 * fbm2(x * 0.03 + 7.0, z * 0.03 - 4.0, 3, 211);
  return smoothstep(3.05, 5.2, d) * clamp(lush, 0, 1);
}

// Charming open groves, kept clear of the road and the densest flower hearts.
export function treeMask(x, z) {
  const t = closestPathZ(x, z);
  const d = Math.hypot(x - pathX(t), z - t);
  const groove = fbm2(x * 0.017 + 51.0, z * 0.017 + 23.0, 3, 301);
  const clearing = smoothstep(10.0, 26.0, d);
  return smoothstep(0.16, 0.42, groove) * clearing;
}

export function isOnPath(x, z) {
  return pathDistance(x, z) < PATH_HALF_WIDTH + 0.55;
}

// The sun direction used for lighting, lens flare and flower orientation.
export const SUN_DIR = { x: 0.48, y: 0.23, z: -0.81 };
{
  const len = Math.hypot(SUN_DIR.x, SUN_DIR.y, SUN_DIR.z);
  SUN_DIR.x /= len;
  SUN_DIR.y /= len;
  SUN_DIR.z /= len;
}

export { TAU };
