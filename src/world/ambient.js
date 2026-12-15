// Living world atmosphere: drifting dandelion seeds & golden pollen, wind-blown
// petals, butterflies near the sunflower fields, distant bird flocks (plus a
// small flock circling the floating castle), airy wind streaks while boosting,
// and golden sparkle bursts for sunpetal pickups.
//
// Everything wraps around the rider, is quality-scalable and stays cheap:
// 9 draw calls total (2 GPU point layers, 2 instanced CPU layers, bird wings,
// boost streaks, burst points).

import * as THREE from 'three';
import { pathOffsetPoint, terrainHeight, sunflowerField, pathY, SUN_DIR } from '../core/world.js';
import { THEME } from '../core/theme.js';
import { hash2, clamp, smoothstep, TAU } from '../core/noise.js';

const WIND_X = THEME.windX;
const WIND_Z = THEME.windZ;

const MAX_POLLEN = 170;
const MAX_SEEDS = 24;
const MAX_PETALS = 16;
const MAX_BF = 34;
const MAX_BIRDS = 32;
const MAX_BURST = 160;
const MAX_STREAKS = 44;

const _m = new THREE.Matrix4();
const _p = new THREE.Vector3();
const _s = new THREE.Vector3();
const _q = new THREE.Quaternion();
const _q2 = new THREE.Quaternion();
const _q3 = new THREE.Quaternion();
const X_AXIS = new THREE.Vector3(1, 0, 0);
const Y_AXIS = new THREE.Vector3(0, 1, 0);
const Z_AXIS = new THREE.Vector3(0, 0, 1);

const QUALITY_COUNTS = {
  pollen: [70, 120, 170],
  seeds: [8, 16, 24],
  petals: [8, 12, 16],
  butterflies: [14, 24, 32],
  streaks: [20, 32, 44],
};

// Bird flocks: V formations + one circling the floating castle.
const FLOCK_DEFS = [
  { ahead: 86, dx: -38, alt: 23, yaw: 0.08, driftA: 16, driftB: 11, rate: 0.045, circle: 0 },
  { ahead: 120, dx: 38, alt: 34, yaw: 0.14, driftA: 18, driftB: 13, rate: 0.038, circle: 0 },
  { ahead: 62, dx: -16, alt: 18, yaw: -0.04, driftA: 12, driftB: 9, rate: 0.055, circle: 0 },
  { ahead: 320, dx: -48, alt: 96, yaw: 0.0, driftA: 8, driftB: 8, rate: 0.03, circle: 15 },
];
const FLOCK_COUNTS = [
  [6, 5, 0, 5],
  [8, 7, 6, 6],
  [9, 8, 7, 7],
];

const BUTTERFLY_COLORS = [
  0xfff3d6, 0xffe08a, 0xffc24d, 0xff9a3c, 0xfff7ea,
  0x9fd0ff, 0xc7b6ff, 0xffa68f, 0xffe9a8, 0xbfe6ff,
];

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
function wrapAxis(v, center, size) {
  const half = size * 0.5;
  let d = (v - center + half) % size;
  if (d < 0) d += size;
  return center + d - half;
}

function makeSeedTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 31);
  g.addColorStop(0, 'rgba(255,253,244,0.95)');
  g.addColorStop(0.28, 'rgba(255,249,226,0.5)');
  g.addColorStop(1, 'rgba(255,244,210,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  ctx.strokeStyle = 'rgba(255,251,236,0.72)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 15; i++) {
    const a = (i / 15) * TAU + 0.15;
    const r1 = 22 + (i % 3) * 4;
    ctx.beginPath();
    ctx.moveTo(32 + Math.cos(a) * 7, 32 + Math.sin(a) * 7);
    ctx.lineTo(32 + Math.cos(a) * r1, 32 + Math.sin(a) * r1);
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(255,255,250,0.95)';
  ctx.beginPath();
  ctx.arc(32, 32, 2.7, 0, TAU);
  ctx.fill();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

// Soft additive glow points (used for burst sparkles).
function makeBurstPoints(maxPoints) {
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(maxPoints * 3);
  const col = new Float32Array(maxPoints * 3);
  const size = new Float32Array(maxPoints);
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage));
  geo.setAttribute('aColor', new THREE.BufferAttribute(col, 3).setUsage(THREE.DynamicDrawUsage));
  geo.setAttribute('aSize', new THREE.BufferAttribute(size, 1).setUsage(THREE.DynamicDrawUsage));
  geo.setDrawRange(0, 0);
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6);
  const mat = new THREE.ShaderMaterial({
    uniforms: { uPx: { value: 900 } },
    vertexShader: /* glsl */ `
      attribute vec3 aColor;
      attribute float aSize;
      uniform float uPx;
      varying vec3 vColor;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        float dist = max(0.5, -mv.z);
        gl_PointSize = clamp(aSize * uPx / dist, 1.0, 300.0);
        vColor = aColor;
      }
    `,
    fragmentShader: /* glsl */ `
      precision highp float;
      varying vec3 vColor;
      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float d = length(c) * 2.0;
        if (d > 1.0) discard;
        float halo = exp(-d * d * 5.0) * (1.0 - d);
        float core = exp(-d * d * 28.0);
        float a = clamp(halo * 0.72 + core * 0.65, 0.0, 1.0);
        gl_FragColor = vec4(vColor * a, 1.0);
      }
    `,
    transparent: true,
    depthWrite: false,
    depthTest: true,
    blending: THREE.AdditiveBlending,
    fog: false,
  });
  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  points.renderOrder = 13;
  points.name = 'ambient-burst';
  return { points, geo, mat, pos, col, size, maxPoints };
}

// ---------------------------------------------------------------------------
// Pollen motes (GPU wrapped)
// ---------------------------------------------------------------------------
function makePollen() {
  const geo = new THREE.BufferGeometry();
  const seed = new Float32Array(MAX_POLLEN * 3);
  const param = new Float32Array(MAX_POLLEN * 4);
  for (let i = 0; i < MAX_POLLEN; i++) {
    const h1 = hash2(i, 1, 4101), h2 = hash2(i, 2, 4103), h3 = hash2(i, 3, 4105), h4 = hash2(i, 4, 4107);
    seed[i * 3] = h1;
    seed[i * 3 + 1] = h2;
    seed[i * 3 + 2] = h3;
    param[i * 4] = 0.09 + h4 * 0.2; // world size
    param[i * 4 + 1] = hash2(i, 5, 4109); // twinkle phase
    param[i * 4 + 2] = 0.35 + hash2(i, 6, 4111) * 0.9; // speed
    param[i * 4 + 3] = hash2(i, 7, 4113); // warmth
  }
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(MAX_POLLEN * 3), 3));
  geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 3));
  geo.setAttribute('aParam', new THREE.BufferAttribute(param, 4));
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6);
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uPlayer: { value: new THREE.Vector3() },
      uWind: { value: new THREE.Vector2(WIND_X, WIND_Z) },
      uPx: { value: 900 },
    },
    vertexShader: /* glsl */ `
      attribute vec3 aSeed;
      attribute vec4 aParam;
      uniform float uTime;
      uniform vec3 uPlayer;
      uniform vec2 uWind;
      uniform float uPx;
      varying vec3 vColor;
      varying float vFade;
      void main() {
        vec3 box = vec3(62.0, 10.5, 66.0);
        vec3 base = aSeed * box;
        float t = uTime;
        float sp = 0.35 + 0.75 * aParam.z;
        vec3 drift;
        drift.x = uWind.x * t * sp + sin(t * 0.42 + aSeed.z * 31.0 + aSeed.x * 7.0) * 1.7;
        drift.z = uWind.y * t * sp + cos(t * 0.37 + aSeed.x * 27.0 + aSeed.y * 5.0) * 1.7;
        drift.y = sin(t * 0.55 + aSeed.y * 23.0 + aSeed.x * 11.0) * 0.9 + sin(t * 0.21 + aSeed.z * 17.0) * 0.5;
        vec3 p = base + drift;
        vec3 center = vec3(uPlayer.x, uPlayer.y + 3.5, uPlayer.z - 8.0);
        p = mod(p - center + box * 0.5, box) - box * 0.5 + center;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        float dist = max(0.4, -mv.z);
        float tw = 0.35 + 0.65 * pow(0.5 + 0.5 * sin(t * (1.3 + 1.7 * aSeed.y) + aParam.y * 6.2831), 2.0);
        gl_PointSize = clamp(aParam.x * uPx / dist * (0.7 + 0.3 * tw), 1.0, 54.0);
        vColor = mix(vec3(1.0, 0.84, 0.48), vec3(1.0, 0.62, 0.24), aParam.w) * (0.36 + 0.72 * tw);
        vFade = smoothstep(0.5, 2.3, dist);
      }
    `,
    fragmentShader: /* glsl */ `
      precision highp float;
      varying vec3 vColor;
      varying float vFade;
      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float d = length(c) * 2.0;
        if (d > 1.0) discard;
        float a = exp(-d * d * 5.5) * (1.0 - d);
        gl_FragColor = vec4(vColor * a * vFade, 1.0);
      }
    `,
    transparent: true,
    depthWrite: false,
    depthTest: true,
    blending: THREE.AdditiveBlending,
    fog: false,
  });
  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  points.renderOrder = 10;
  points.name = 'ambient-pollen';
  return { points, geo, mat, count: MAX_POLLEN };
}

// ---------------------------------------------------------------------------
// Dandelion seeds (GPU wrapped, soft textured fuzz)
// ---------------------------------------------------------------------------
function makeSeeds() {
  const geo = new THREE.BufferGeometry();
  const seed = new Float32Array(MAX_SEEDS * 3);
  const param = new Float32Array(MAX_SEEDS * 4);
  for (let i = 0; i < MAX_SEEDS; i++) {
    seed[i * 3] = hash2(i, 11, 4201);
    seed[i * 3 + 1] = hash2(i, 12, 4203);
    seed[i * 3 + 2] = hash2(i, 13, 4205);
    param[i * 4] = 0.46 + hash2(i, 14, 4207) * 0.46; // world size (metres)
    param[i * 4 + 1] = hash2(i, 15, 4209) * 6.283;
    param[i * 4 + 2] = 0.45 + hash2(i, 16, 4211) * 0.6; // drift speed
    param[i * 4 + 3] = hash2(i, 17, 4213);
  }
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(MAX_SEEDS * 3), 3));
  geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 3));
  geo.setAttribute('aParam', new THREE.BufferAttribute(param, 4));
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6);
  const tex = makeSeedTexture();
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uPlayer: { value: new THREE.Vector3() },
      uWind: { value: new THREE.Vector2(WIND_X, WIND_Z) },
      uPx: { value: 900 },
      uMap: { value: tex },
    },
    vertexShader: /* glsl */ `
      attribute vec3 aSeed;
      attribute vec4 aParam;
      uniform float uTime;
      uniform vec3 uPlayer;
      uniform vec2 uWind;
      uniform float uPx;
      varying float vAlpha;
      void main() {
        vec3 box = vec3(46.0, 11.0, 54.0);
        vec3 base = aSeed * box;
        float t = uTime;
        float sp = 0.3 + 0.55 * aParam.z;
        vec3 drift;
        drift.x = uWind.x * t * sp + sin(t * 0.31 + aSeed.z * 23.0) * 2.4 + sin(t * 0.7 + aSeed.x * 17.0) * 0.8;
        drift.z = uWind.y * t * sp + cos(t * 0.27 + aSeed.x * 19.0) * 2.4;
        drift.y = sin(t * 0.38 + aSeed.y * 21.0 + aSeed.x * 9.0) * 1.2 - 0.12 * t * 0.2;
        vec3 p = base + drift;
        vec3 center = vec3(uPlayer.x, uPlayer.y + 3.9, uPlayer.z - 9.0);
        p = mod(p - center + box * 0.5, box) - box * 0.5 + center;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        float dist = max(0.5, -mv.z);
        float rot = aParam.y + t * (0.25 + 0.5 * aParam.w);
        float c = cos(rot), s = sin(rot);
        // rotate the sprite via gl_PointCoord trick in fragment? keep simple: spin
        gl_PointSize = clamp(aParam.x * uPx / dist, 2.0, 84.0);
        vAlpha = smoothstep(1.6, 4.6, dist) * (0.36 + 0.28 * aParam.w);
        c += 0.0; s += 0.0;
      }
    `,
    fragmentShader: /* glsl */ `
      precision highp float;
      uniform sampler2D uMap;
      varying float vAlpha;
      void main() {
        vec4 t = texture2D(uMap, gl_PointCoord);
        float a = t.a * vAlpha;
        if (a < 0.01) discard;
        gl_FragColor = vec4(vec3(1.0, 0.97, 0.88) * t.rgb, a);
      }
    `,
    transparent: true,
    depthWrite: false,
    depthTest: true,
    blending: THREE.NormalBlending,
    fog: false,
  });
  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  points.renderOrder = 11;
  points.name = 'ambient-seeds';
  return { points, geo, mat, tex, count: MAX_SEEDS };
}

// ---------------------------------------------------------------------------
// Wind-blown petals / leaves (instanced, CPU wrapped)
// ---------------------------------------------------------------------------
function makePetalGeometry() {
  // Rounded leaf/petal shape (6-vertex fan), slightly cupped; local +Z = tip.
  const pos = [
    0.0, 0.0, -0.26,
    -0.23, 0.015, -0.04,
    -0.17, 0.05, 0.28,
    0.0, 0.08, 0.66,
    0.17, 0.05, 0.28,
    0.23, 0.015, -0.04,
  ];
  const col = [];
  const c = new THREE.Color();
  const shades = [0.62, 0.82, 1.0, 1.0, 1.0, 0.82];
  for (let i = 0; i < 6; i++) {
    c.setRGB(shades[i], shades[i] * 0.97, shades[i] * 0.92, THREE.LinearSRGBColorSpace);
    col.push(c.r, c.g, c.b);
  }
  const idx = [0, 1, 2, 0, 2, 5, 5, 2, 3, 5, 3, 4];
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

const PETAL_PALETTE = [0xffd05a, 0xffe4a0, 0xffb85a, 0xfff0cc, 0xf2a25a, 0xf0cf72, 0xffc86a, 0xe8b45a];

function makePetals() {
  const geo = makePetalGeometry();
  const mat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.72,
    metalness: 0.0,
    side: THREE.DoubleSide,
    color: 0xffffff,
    fog: true,
  });
  const mesh = new THREE.InstancedMesh(geo, mat, MAX_PETALS);
  mesh.name = 'ambient-petals';
  mesh.frustumCulled = false;
  mesh.castShadow = false;
  mesh.receiveShadow = false;
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  mesh.count = 0;
  const data = [];
  const c = new THREE.Color();
  for (let i = 0; i < MAX_PETALS; i++) {
    data.push({
      sx: hash2(i, 21, 4301),
      sy: hash2(i, 22, 4303),
      sz: hash2(i, 23, 4305),
      ph: hash2(i, 24, 4307) * TAU,
      speed: 0.4 + hash2(i, 25, 4309) * 0.7,
      size: 0.38 + hash2(i, 26, 4311) * 0.38,
      rx: (hash2(i, 27, 4313) - 0.5) * 3.4,
      ry: (hash2(i, 28, 4315) - 0.5) * 2.6,
      rz: (hash2(i, 29, 4317) - 0.5) * 3.0,
      color: PETAL_PALETTE[Math.floor(hash2(i, 30, 4319) * PETAL_PALETTE.length)],
    });
    c.setHex(data[i].color, THREE.SRGBColorSpace);
    mesh.setColorAt(i, c);
  }
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  return { mesh, data, count: MAX_PETALS };
}

// ---------------------------------------------------------------------------
// Butterflies (2 wing instances + 1 body per butterfly)
// ---------------------------------------------------------------------------
function makeButterflyWingGeometry() {
  // Wing extends +X, body axis along Z (forward = -Z). Slight cup in Y.
  const pts = [
    [0.02, 0.0, 0.0],
    [0.05, 0.01, 0.17],
    [0.22, 0.02, 0.25],
    [0.46, 0.06, 0.13],
    [0.35, 0.03, -0.07],
    [0.21, 0.0, -0.23],
    [0.05, 0.0, -0.13],
  ];
  const pos = [];
  const col = [];
  const idx = [];
  const bright = [0.74, 0.95, 1.0, 1.0, 0.94, 0.84, 0.72];
  for (let i = 0; i < pts.length; i++) {
    pos.push(pts[i][0], pts[i][1], pts[i][2]);
    col.push(bright[i], bright[i], bright[i]);
  }
  for (let i = 1; i < pts.length - 1; i++) idx.push(0, i, i + 1);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

function makeButterflies() {
  const wingGeo = makeButterflyWingGeometry();
  const wingMat = new THREE.MeshBasicMaterial({
    vertexColors: true,
    side: THREE.DoubleSide,
    color: 0xffffff,
    fog: true,
  });
  const wings = new THREE.InstancedMesh(wingGeo, wingMat, MAX_BF * 2);
  wings.name = 'ambient-butterfly-wings';
  wings.frustumCulled = false;
  wings.castShadow = false;
  wings.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  wings.count = 0;

  const bodyGeo = new THREE.CapsuleGeometry(0.03, 0.2, 2, 5);
  bodyGeo.rotateX(Math.PI / 2);
  const bodyMat = new THREE.MeshBasicMaterial({ color: 0x3a2c22, fog: true });
  const bodies = new THREE.InstancedMesh(bodyGeo, bodyMat, MAX_BF);
  bodies.name = 'ambient-butterfly-bodies';
  bodies.frustumCulled = false;
  bodies.castShadow = false;
  bodies.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  bodies.count = 0;

  const data = [];
  const c = new THREE.Color();
  for (let i = 0; i < MAX_BF; i++) {
    data.push({
      init: false, spawns: 0,
      homeX: 0, homeZ: 0, groundY: 0, alt: 1.5,
      r1: 2, r2: 2, ph: 0, flapRate: 20, size: 1, age: 2,
    });
    const colIdx = Math.floor(hash2(i, 77, 3303) * BUTTERFLY_COLORS.length);
    c.setHex(BUTTERFLY_COLORS[colIdx], THREE.SRGBColorSpace);
    wings.setColorAt(i * 2, c);
    wings.setColorAt(i * 2 + 1, c);
  }
  if (wings.instanceColor) wings.instanceColor.needsUpdate = true;

  const group = new THREE.Group();
  group.add(wings, bodies);
  return { group, wings, bodies, data, count: 0 };
}

// ---------------------------------------------------------------------------
// Birds (2 wing instances per bird)
// ---------------------------------------------------------------------------
function makeBirdWingGeometry() {
  // Swept gull wing extending +X, swept back toward +Z.
  const pts = [
    [0.0, 0.0, 0.0],
    [0.26, 0.0, 0.16],
    [0.68, 0.04, 0.34],
    [1.16, 0.1, 0.64],
    [0.92, 0.05, 0.5],
    [0.44, 0.01, 0.22],
    [0.06, 0.0, 0.08],
  ];
  const pos = [];
  const idx = [];
  for (const p of pts) pos.push(p[0], p[1], p[2]);
  for (let i = 1; i < pts.length - 1; i++) idx.push(0, i, i + 1);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

function makeBirds() {
  const geo = makeBirdWingGeometry();
  const mat = new THREE.MeshBasicMaterial({
    color: 0x241f1c,
    side: THREE.DoubleSide,
    fog: true,
  });
  const mesh = new THREE.InstancedMesh(geo, mat, MAX_BIRDS * 2);
  mesh.name = 'ambient-birds';
  mesh.frustumCulled = false;
  mesh.castShadow = false;
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  mesh.count = 0;
  const list = [];
  return { mesh, list, count: 0 };
}

// ---------------------------------------------------------------------------
// Boost wind streaks (line segments, GPU animated)
// ---------------------------------------------------------------------------
function makeStreaks() {
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(MAX_STREAKS * 2 * 3);
  const end = new Float32Array(MAX_STREAKS * 2);
  for (let i = 0; i < MAX_STREAKS; i++) {
    const ang = hash2(i, 41, 4401);
    const rad = hash2(i, 42, 4403);
    const phase = hash2(i, 43, 4405);
    for (let e = 0; e < 2; e++) {
      const o = (i * 2 + e) * 3;
      pos[o] = ang;
      pos[o + 1] = rad;
      pos[o + 2] = phase;
      end[i * 2 + e] = e;
    }
  }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('aEnd', new THREE.BufferAttribute(end, 1));
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6);
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uPlayer: { value: new THREE.Vector3() },
      uForward: { value: new THREE.Vector2(0, -1) },
      uRight: { value: new THREE.Vector2(1, 0) },
      uBoost: { value: 0 },
    },
    vertexShader: /* glsl */ `
      attribute float aEnd;
      uniform float uTime;
      uniform vec3 uPlayer;
      uniform vec2 uForward;
      uniform vec2 uRight;
      uniform float uBoost;
      varying float vAlpha;
      void main() {
        float ang = position.x * 6.28318;
        float rad = 1.6 + position.y * 5.8;
        float phase = fract(position.z + uTime * (0.72 + 0.55 * position.y));
        float along = mix(-30.0, 14.0, phase);
        float len = (1.3 + 3.0 * position.y) * (0.22 + 0.78 * uBoost);
        vec3 fwd = vec3(uForward.x, 0.0, uForward.y);
        vec3 rgt = vec3(uRight.x, 0.0, uRight.y);
        vec3 base = uPlayer + vec3(0.0, 1.4, 0.0);
        vec3 p = base
          + rgt * (cos(ang) * rad)
          + vec3(0.0, 1.0, 0.0) * (0.2 + 0.45 * sin(ang * 2.0) + position.y * 0.5)
          + fwd * (along + aEnd * len);
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        float edge = smoothstep(0.0, 0.1, phase) * (1.0 - smoothstep(0.8, 1.0, phase));
        vAlpha = uBoost * edge * (0.5 + 0.5 * position.y) * smoothstep(1.2, 3.2, -mv.z);
      }
    `,
    fragmentShader: /* glsl */ `
      precision highp float;
      varying float vAlpha;
      void main() {
        gl_FragColor = vec4(vec3(1.0, 0.95, 0.82) * vAlpha * 0.85, 1.0);
      }
    `,
    transparent: true,
    depthWrite: false,
    depthTest: true,
    blending: THREE.AdditiveBlending,
    fog: false,
  });
  const lines = new THREE.LineSegments(geo, mat);
  lines.frustumCulled = false;
  lines.renderOrder = 14;
  lines.name = 'ambient-boost-streaks';
  lines.visible = false;
  return { lines, geo, mat, count: 0 };
}

// ---------------------------------------------------------------------------
// Factory
// ---------------------------------------------------------------------------
export function createAmbient(scene) {
  const group = new THREE.Group();
  group.name = 'ambient';
  scene.add(group);

  const pollen = makePollen();
  const seeds = makeSeeds();
  const petals = makePetals();
  const butterflies = makeButterflies();
  const birds = makeBirds();
  const streaks = makeStreaks();
  const burstFx = makeBurstPoints(MAX_BURST);
  group.add(
    pollen.points, seeds.points, petals.mesh,
    butterflies.group, birds.mesh, streaks.lines, burstFx.points
  );

  // --- State ---
  let quality = 2;
  let qCounts = QUALITY_COUNTS;
  let bfCount = 32;
  let birdList = [];
  const bursts = [];
  let boostAmt = 0;
  let bfSpawnTick = 0;
  const tmpPlayer = new THREE.Vector3();
  let px = 0, py = 0, pz = 0;
  let havePlayer = false;
  let camPx = 900;

  function rebuildBirds() {
    const counts = FLOCK_COUNTS[quality];
    birdList = [];
    for (let f = 0; f < FLOCK_DEFS.length; f++) {
      for (let j = 0; j < counts[f] && birdList.length < MAX_BIRDS; j++) {
        birdList.push({ f, j });
      }
    }
    birds.count = birdList.length;
    birds.mesh.count = birdList.length * 2;
  }

  function applyQuality(q) {
    quality = clamp(q | 0, 0, 2);
    qCounts = {
      pollen: QUALITY_COUNTS.pollen[quality],
      seeds: QUALITY_COUNTS.seeds[quality],
      petals: QUALITY_COUNTS.petals[quality],
      butterflies: QUALITY_COUNTS.butterflies[quality],
      streaks: QUALITY_COUNTS.streaks[quality],
    };
    pollen.geo.setDrawRange(0, qCounts.pollen);
    seeds.geo.setDrawRange(0, qCounts.seeds);
    petals.mesh.count = 0; // set in update
    bfCount = qCounts.butterflies;
    butterflies.count = bfCount;
    butterflies.wings.count = bfCount * 2;
    butterflies.bodies.count = bfCount;
    streaks.geo.setDrawRange(0, qCounts.streaks * 2);
    streaks.count = qCounts.streaks;
    rebuildBirds();
  }

  // --- Butterfly helpers ---
  function respawnButterfly(i, pzNow, initial) {
    const b = butterflies.data[i];
    const h1 = hash2(i + b.spawns * 37, 5, 3301);
    const h2 = hash2(i + b.spawns * 53, 9, 3307);
    const h3 = hash2(i + b.spawns * 71, 13, 3313);
    const h4 = hash2(i + b.spawns * 89, 17, 3319);
    const ahead = initial ? 5 + h1 * 46 : 44 + h1 * 30;
    const zArg = pzNow - ahead;
    let best = null, bestScore = -1;
    for (let k = 0; k < 2; k++) {
      const side = ((i + b.spawns) % 2 === 0 ? 1 : -1) * (k === 0 ? 1 : -1);
      const lat = side * (4.8 + h2 * 11.5);
      const p = pathOffsetPoint(zArg + (k === 0 ? 0 : h4 * 6 - 3), lat);
      const score = sunflowerField(p.x, p.z) + h3 * 0.25;
      if (score > bestScore) {
        bestScore = score;
        best = p;
      }
    }
    b.homeX = best.x;
    b.homeZ = best.z;
    b.groundY = terrainHeight(best.x, best.z);
    b.alt = 1.3 + h3 * 1.15;
    b.r1 = 1.0 + h4 * 2.2;
    b.r2 = 1.0 + h1 * 2.2;
    b.ph = h2 * TAU;
    b.flapRate = 15 + h3 * 11;
    b.size = 0.92 + h4 * 0.38;
    b.age = initial ? 2 : 0;
    b.spawns++;
    b.init = true;
  }

  // --- burst(position) ---
  function burst(position) {
    if (!position) return;
    const x = position.x ?? 0, y = position.y ?? 0, z = position.z ?? 0;
    // Quick expanding flash.
    bursts.push({ x, y, z, vx: 0, vy: 0.38, vz: 0, life: 0.27, maxLife: 0.27, s0: 1.0, s1: 3.3, r: 1.55, g: 1.0, b: 0.38 });
    const n = 15;
    for (let i = 0; i < n; i++) {
      const h1 = Math.random(), h2 = Math.random(), h3 = Math.random();
      const ang = h1 * TAU;
      const up = 0.15 + h2 * 0.9;
      const spd = 1.5 + h3 * 4.2;
      const rad = Math.sqrt(Math.max(0.05, 1 - up * up * 0.55));
      bursts.push({
        x, y, z,
        vx: Math.cos(ang) * spd * rad,
        vy: up * spd + 0.95,
        vz: Math.sin(ang) * spd * rad,
        life: 0.48 + h2 * 0.42,
        maxLife: 0.9,
        s0: 0.32 + h3 * 0.24,
        s1: 0.1,
        r: 1.75 + h1 * 0.6,
        g: 1.12 + h2 * 0.45,
        b: 0.36 + h3 * 0.5,
      });
    }
    if (bursts.length > MAX_BURST - 24) {
      bursts.splice(0, bursts.length - (MAX_BURST - 24));
    }
  }

  // --- update ---
  function update(dt, elapsed, playerPos, camera, state) {
    if (!playerPos) return;
    dt = clamp(dt || 0, 0, 0.06);
    const t = elapsed || 0;
    px = playerPos.x; py = playerPos.y; pz = playerPos.z;
    havePlayer = true;

    const vh = (typeof window !== 'undefined' ? window.innerHeight || 900 : 900) *
      Math.min(typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1, 1.5);
    camPx = vh * 0.93;

    // ---- GPU layers: uniform updates ----
    pollen.mat.uniforms.uTime.value = t;
    pollen.mat.uniforms.uPlayer.value.set(px, py, pz);
    pollen.mat.uniforms.uPx.value = camPx;
    seeds.mat.uniforms.uTime.value = t;
    seeds.mat.uniforms.uPlayer.value.set(px, py, pz);
    seeds.mat.uniforms.uPx.value = camPx;

    // ---- Petals (wind-blown) ----
    {
      const count = qCounts.petals;
      const box = { x: 44, y: 10, z: 50 };
      const cx = px, cy = py + 3.6, cz = pz - 8;
      // Approximate camera spot (behind the rider) so petals gently shrink away
      // before drifting right across the lens.
      const yawNow = state && Number.isFinite(state.yaw) ? state.yaw : 0;
      const nearCamX = px + Math.sin(yawNow) * 8.0;
      const nearCamZ = pz + Math.cos(yawNow) * 8.0;
      for (let i = 0; i < count; i++) {
        const d = petals.data[i];
        const sp = d.speed;
        let x = d.sx * box.x + WIND_X * t * 0.55 * sp + Math.sin(t * 0.7 + d.ph) * 1.8;
        let z = d.sz * box.z + WIND_Z * t * 0.55 * sp + Math.cos(t * 0.53 + d.ph * 1.3) * 1.8;
        let y = d.sy * box.y + Math.sin(t * 0.9 + d.ph * 2.0) * 0.9;
        x = wrapAxis(x, cx, box.x);
        z = wrapAxis(z, cz, box.z);
        y = wrapAxis(y, cy, box.y);
        const dCam = Math.hypot(x - nearCamX, (y - (py + 2.2)) * 1.4, z - nearCamZ);
        const camFade = smoothstep(3.0, 6.0, dCam);
        const sc = d.size * camFade;
        _p.set(x, y, z);
        _q.setFromEuler(_euler.set(t * d.rx + d.ph, t * d.ry + d.ph * 1.7, t * d.rz + d.ph * 0.6));
        _s.set(sc, sc, sc);
        _m.compose(_p, _q, _s);
        petals.mesh.setMatrixAt(i, _m);
      }
      petals.mesh.count = count;
      petals.mesh.instanceMatrix.needsUpdate = true;
    }

    // ---- Butterflies ----
    {
      const Y = Y_AXIS;
      for (let i = 0; i < bfCount; i++) {
        const b = butterflies.data[i];
        if (!b.init) {
          respawnButterfly(i, pz, b.spawns === 0);
        }
        if (b.homeZ > pz + 42 || b.homeZ < pz - 90) {
          respawnButterfly(i, pz, false);
        }
        b.age += dt;
        const ph = b.ph;
        const wx = Math.sin(t * 0.52 + ph) * b.r1 + Math.sin(t * 0.21 + ph * 2.0) * b.r1 * 0.55;
        const wz = Math.cos(t * 0.44 + ph * 1.7) * b.r2 + Math.sin(t * 0.18 + ph) * b.r2 * 0.45;
        const x = b.homeX + wx;
        const z = b.homeZ + wz;
        const y = b.groundY + b.alt + Math.sin(t * 0.8 + ph * 2.3) * 0.32 + Math.sin(t * 1.9 + ph) * 0.07;
        const vx = Math.cos(t * 0.52 + ph) * b.r1 * 0.52 + Math.cos(t * 0.21 + ph * 2.0) * b.r1 * 0.55 * 0.21;
        const vz = -Math.sin(t * 0.44 + ph * 1.7) * b.r2 * 0.44 - Math.sin(t * 0.18 + ph) * b.r2 * 0.45 * 0.18;
        const vy = Math.cos(t * 0.8 + ph * 2.3) * 0.26;
        const yaw = Math.atan2(-vx, -vz);
        const pitch = clamp(Math.atan2(vy, Math.hypot(vx, vz) + 0.4) * 0.55, -0.35, 0.35);
        const roll = clamp(0.28 * Math.sin(t * 0.83 + ph * 1.9), -0.35, 0.35);
        const s = b.size * smoothstep(0.0, 0.9, b.age);
        const flap = 0.16 + 0.92 * (0.5 + 0.5 * Math.sin(t * b.flapRate + ph * 3.0));
        // Body orientation: yaw → pitch → roll.
        _q.setFromAxisAngle(Y, yaw);
        _q2.setFromAxisAngle(X_AXIS, pitch);
        _q.multiply(_q2);
        _q2.setFromAxisAngle(Z_AXIS, roll);
        _q.multiply(_q2);
        _p.set(x, y, z);
        // Right wing.
        _q2.setFromAxisAngle(Z_AXIS, flap);
        _q3.copy(_q).multiply(_q2);
        _s.set(s, s, s);
        _m.compose(_p, _q3, _s);
        butterflies.wings.setMatrixAt(i * 2, _m);
        // Left wing (mirrored).
        _q2.setFromAxisAngle(Z_AXIS, -flap);
        _q3.copy(_q).multiply(_q2);
        _s.set(-s, s, s);
        _m.compose(_p, _q3, _s);
        butterflies.wings.setMatrixAt(i * 2 + 1, _m);
        // Body.
        _s.set(s * 1.25, s * 1.25, s * 1.25);
        _m.compose(_p, _q, _s);
        butterflies.bodies.setMatrixAt(i, _m);
      }
      butterflies.wings.count = bfCount * 2;
      butterflies.bodies.count = bfCount;
      butterflies.wings.instanceMatrix.needsUpdate = true;
      butterflies.bodies.instanceMatrix.needsUpdate = true;
    }

    // ---- Birds ----
    {
      const Y = Y_AXIS;
      const n = birdList.length;
      for (let b = 0; b < n; b++) {
        const { f, j } = birdList[b];
        const def = FLOCK_DEFS[f];
        let x, y, z, yaw, pitch = 0, roll = 0;
        if (def.circle > 0) {
          // Lazy circling flock around the floating castle.
          const a = t * 0.17 + j * 0.86 + f * 1.3;
          const r = def.circle * (0.62 + (j % 3) * 0.26) + 2.2 * Math.sin(t * 0.21 + j);
          const cx = px + def.dx + Math.sin(t * 0.05 + 1.0) * 6;
          const cy = py + def.alt + 3.0 * Math.sin(t * 0.13 + f);
          const cz = pz - def.ahead + Math.cos(t * 0.04 + f) * 6;
          x = cx + Math.cos(a) * r;
          z = cz + Math.sin(a) * r * 0.72;
          y = cy + 2.4 * Math.sin(t * 0.5 + j * 1.1) + (j % 2) * 1.2;
          const vx = -Math.sin(a);
          const vz = Math.cos(a) * 0.72;
          yaw = Math.atan2(-vx, -vz);
          roll = 0.22;
        } else {
          const rank = Math.ceil(j / 2);
          const side = j === 0 ? 0 : (j % 2 === 1 ? 1 : -1);
          const jx = (hash2(f * 17 + j, 3, 4501) - 0.5) * 2.6;
          const jz = (hash2(f * 17 + j, 7, 4503) - 0.5) * 2.2;
          const spread = 1 + 0.1 * Math.sin(t * 0.27 + f * 1.7 + j * 0.3);
          const cx = px + def.dx + def.driftA * Math.sin(t * def.rate + f * 1.7);
          const cy = py + def.alt + 3.5 * Math.sin(t * def.rate * 1.4 + f * 2.1);
          const cz = pz - def.ahead - 0.25 * def.driftB * Math.sin(t * def.rate * 0.7 + f);
          x = cx + side * (rank * 4.4 + 1.4) * spread + jx;
          z = cz + rank * 3.7 * spread + jz;
          y = cy + rank * 0.42 + Math.sin(t * 1.1 + j * 1.9 + f) * 0.65;
          yaw = def.yaw + 0.1 * Math.sin(t * 0.21 + f + j * 0.22);
          pitch = 0.04 * Math.sin(t * 0.5 + j);
          roll = 0.12 * Math.sin(t * 0.33 + j * 0.7 + f);
        }
        const size = 1.5 + hash2(f * 13 + j, 11, 4511) * 0.55;
        const glide = 0.5 + 0.5 * Math.sin(t * 0.4 + f * 1.9 + j * 0.37);
        const amp = 0.24 + 0.66 * clamp(glide * 1.5 - 0.1, 0, 1);
        const rate = 5.0 + (j % 3) * 0.55 + (f === 3 ? 1.0 : 0);
        const flap = 0.05 + amp * (0.5 + 0.5 * Math.sin(t * rate + j * 1.7 + f * 2.3));
        _q.setFromAxisAngle(Y, yaw);
        _q2.setFromAxisAngle(X_AXIS, pitch);
        _q.multiply(_q2);
        _q2.setFromAxisAngle(Z_AXIS, roll);
        _q.multiply(_q2);
        _p.set(x, y, z);
        _q2.setFromAxisAngle(Z_AXIS, flap);
        _q3.copy(_q).multiply(_q2);
        _s.set(size, size, size);
        _m.compose(_p, _q3, _s);
        birds.mesh.setMatrixAt(b * 2, _m);
        _q2.setFromAxisAngle(Z_AXIS, -flap);
        _q3.copy(_q).multiply(_q2);
        _s.set(-size, size, size);
        _m.compose(_p, _q3, _s);
        birds.mesh.setMatrixAt(b * 2 + 1, _m);
      }
      birds.mesh.count = n * 2;
      birds.mesh.instanceMatrix.needsUpdate = true;
    }

    // ---- Boost streaks ----
    {
      const boosting = !!(state && (state.boosting || (state.boostVis !== undefined && state.boostVis > 0.7 && state.speed > 12)));
      const target = boosting ? 1 : 0;
      boostAmt += (target - boostAmt) * (1 - Math.exp(-6.0 * dt));
      const yaw = state && Number.isFinite(state.yaw) ? state.yaw : 0;
      // Forward is (-sin yaw, -cos yaw); right is (cos yaw, -sin yaw).
      streaks.mat.uniforms.uForward.value.set(-Math.sin(yaw), -Math.cos(yaw));
      streaks.mat.uniforms.uRight.value.set(Math.cos(yaw), -Math.sin(yaw));
      streaks.mat.uniforms.uPlayer.value.set(px, py, pz);
      streaks.mat.uniforms.uTime.value = t;
      streaks.mat.uniforms.uBoost.value = boostAmt;
      streaks.lines.visible = boostAmt > 0.015;
    }

    // ---- Burst particles ----
    {
      for (let i = bursts.length - 1; i >= 0; i--) {
        const b = bursts[i];
        b.life -= dt;
        if (b.life <= 0) {
          bursts.splice(i, 1);
          continue;
        }
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.z += b.vz * dt;
        b.vy -= 3.4 * dt;
        b.vx *= 1 - 1.1 * dt;
        b.vz *= 1 - 1.1 * dt;
      }
      const pos = burstFx.pos, col = burstFx.col, size = burstFx.size;
      const n = Math.min(bursts.length, MAX_BURST);
      for (let i = 0; i < n; i++) {
        const b = bursts[i];
        const a = clamp(b.life / b.maxLife, 0, 1);
        const fade = a * a * (3 - 2 * a) * 0.55 + a * 0.45;
        const o = i * 3;
        pos[o] = b.x; pos[o + 1] = b.y; pos[o + 2] = b.z;
        col[o] = b.r * fade; col[o + 1] = b.g * fade; col[o + 2] = b.b * fade;
        size[i] = b.s1 + (b.s0 - b.s1) * a;
      }
      burstFx.geo.setDrawRange(0, n);
      burstFx.geo.attributes.position.needsUpdate = true;
      burstFx.geo.attributes.aColor.needsUpdate = true;
      burstFx.geo.attributes.aSize.needsUpdate = true;
      burstFx.mat.uniforms.uPx.value = camPx;
    }
  }

  function setQuality(q) {
    applyQuality(q);
    // Reset butterfly ages so newly enabled ones fade in cleanly.
    for (let i = 0; i < MAX_BF; i++) {
      if (i >= bfCount) butterflies.data[i].init = false;
      else if (!butterflies.data[i].init && havePlayer) respawnButterfly(i, pz, true);
    }
  }

  function reset() {
    bursts.length = 0;
    boostAmt = 0;
    for (let i = 0; i < MAX_BF; i++) {
      butterflies.data[i].init = false;
      butterflies.data[i].spawns = 0;
    }
    havePlayer = false;
  }

  const _euler = new THREE.Euler();
  applyQuality(2);

  return { update, setQuality, burst, reset, group };
}
