// SUNWARD — layered distant mountain ridge rings.
//
// Three procedurally sculpted ridge layers encircle the camera at ~1.1 km,
// ~1.7 km and ~2.4 km. Each is a polar heightfield ring (real 3D relief, so
// sun-facing flanks and shadowed flanks read naturally) with baked painterly
// vertex colours: deep blue-violet bodies, forested blue-green foothills,
// rose-gold sunlit rims around the sun azimuth, soft warm snow, and a warm
// haze base that melts into the terrain fog colour (0xf3d8a9).
//
// `createMountains(scene)` -> { update(cameraPos, elapsed), setQuality(q) }
// Unlit (baked light) and fog-free, so it stays crisp and painterly at any
// distance behind the fogged playable terrain and below the cloud layer.

import * as THREE from 'three';
import { SUN_DIR } from '../core/world.js';
import { clamp, lerp, smoothstep, fbm2, ridged2, wrapAngle, TAU } from '../core/noise.js';

const SUN_AZ = Math.atan2(SUN_DIR.x, -SUN_DIR.z); // azimuth right of forward (-Z)
const SUN_XZ = new THREE.Vector2(SUN_DIR.x, SUN_DIR.z).normalize();

// Linear-space colour palette (tone-mapped later by the lead's post pipeline).
const FOG_LINEAR = new THREE.Color(0xf3d8a9); // exact match to scene fog colour

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Layer definitions. Radii in metres; heights are metres above the ring base.
const LAYERS = [
  {
    name: 'far',
    rInner: 2380,
    rOuter: 2880,
    baseY: -95,
    peakH: 560,
    segs: 240,
    rows: 8,
    seed: 4207,
    peaks: 21,
    detailAmp: 0.055,
    haze: 0.48,
    atmo: [0.40, 0.50, 0.69],
    bodyDark: [0.070, 0.105, 0.225],
    bodyMid: [0.125, 0.170, 0.32],
    bodyLit: [0.25, 0.29, 0.42],
    forest: [0.065, 0.10, 0.18],
    rimWarm: [0.60, 0.46, 0.31],
    rimRose: [0.42, 0.27, 0.27],
    snowShadow: [0.33, 0.41, 0.60],
    snowLit: [0.69, 0.73, 0.83],
    rimStrength: 0.32,
    snowStart: 0.84,
    snowEnd: 0.99,
  },
  {
    name: 'mid',
    rInner: 1700,
    rOuter: 2180,
    baseY: -95,
    peakH: 470,
    segs: 280,
    rows: 9,
    seed: 9131,
    peaks: 19,
    detailAmp: 0.075,
    haze: 0.30,
    atmo: [0.31, 0.41, 0.61],
    bodyDark: [0.032, 0.055, 0.13],
    bodyMid: [0.065, 0.10, 0.21],
    bodyLit: [0.18, 0.22, 0.33],
    forest: [0.028, 0.055, 0.10],
    rimWarm: [0.55, 0.39, 0.26],
    rimRose: [0.33, 0.19, 0.20],
    snowShadow: [0.23, 0.29, 0.48],
    snowLit: [0.67, 0.69, 0.81],
    rimStrength: 0.38,
    snowStart: 0.88,
    snowEnd: 0.995,
  },
  {
    name: 'near',
    rInner: 1040,
    rOuter: 1480,
    baseY: -95,
    peakH: 390,
    segs: 320,
    rows: 10,
    seed: 17777,
    peaks: 17,
    detailAmp: 0.095,
    haze: 0.12,
    atmo: [0.21, 0.30, 0.47],
    bodyDark: [0.018, 0.032, 0.072],
    bodyMid: [0.036, 0.060, 0.12],
    bodyLit: [0.14, 0.18, 0.25],
    forest: [0.017, 0.036, 0.056],
    rimWarm: [0.55, 0.36, 0.22],
    rimRose: [0.27, 0.14, 0.15],
    snowShadow: [0.15, 0.20, 0.36],
    snowLit: [0.66, 0.66, 0.78],
    rimStrength: 0.46,
    snowStart: 0.91,
    snowEnd: 0.995,
  },
];

const MOUNTAIN_VERT = /* glsl */ `
attribute vec3 aColor;
attribute vec2 aData; // x: height 0..1, y: rim glow
varying vec3 vColor;
varying vec2 vData;
varying vec3 vWorld;
void main() {
  vColor = aColor;
  vData = aData;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const MOUNTAIN_FRAG = /* glsl */ `
precision highp float;
varying vec3 vColor;
varying vec2 vData;
varying vec3 vWorld;

uniform float uTime;
uniform float uDetail;

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float vnoise2(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(mix(hash12(i), hash12(i + vec2(1.0, 0.0)), u.x), mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), u.x), u.y);
}

void main() {
  vec3 col = vColor;
  // Painterly brushy tonal variation (forest / rock mottling) far away.
  vec2 p = vec2(vWorld.x, vWorld.z) * 0.0085 + vWorld.y * 0.021;
  float n1 = vnoise2(p);
  float n2 = vnoise2(p * 2.7 + vec2(11.3, 5.1));
  float tex = (n1 * 0.65 + n2 * 0.35) - 0.5;
  col *= 1.0 + tex * 0.26 * uDetail;

  // Soft sun-rim bloom near the sun azimuth.
  col += vec3(0.42, 0.20, 0.07) * vData.y * (0.75 + 0.25 * n1);

  // Gentle vertical glow lift so the peaks catch the low sun.
  col += vec3(0.10, 0.07, 0.045) * smoothstep(0.55, 1.0, vData.x) * vData.y;

  // Dither against banding in the hazy gradients.
  col += (hash12(gl_FragCoord.xy * 0.71 + 3.0) - 0.5) * 0.004;
  gl_FragColor = vec4(max(col, vec3(0.0)), 1.0);
}
`;

function buildLayerGeometry(layer) {
  const rng = mulberry32(layer.seed);
  const peaks = [];
  const count = layer.peaks;
  for (let i = 0; i < count; i++) {
    // Jittered azimuth, alternating big massifs and smaller shoulders.
    const theta = ((i + 0.15 + rng() * 0.7) / count) * TAU;
    const big = i % 3 === 0 ? 0.82 + rng() * 0.34 : 0.36 + rng() * 0.42;
    const width = 0.052 + rng() * 0.07 + big * 0.045;
    const skew = 0.68 + rng() * 0.62;
    peaks.push({ theta, amp: big, width, skew });
  }

  // Low-frequency range envelope: some sectors tall and dramatic, some low cols.
  const envPh1 = rng() * TAU;
  const envPh2 = rng() * TAU;
  const envPh3 = rng() * TAU;
  function envelope(theta) {
    const e =
      0.56 +
      0.24 * Math.sin(theta * 2.0 + envPh1) +
      0.15 * Math.sin(theta * 3.0 + envPh2 + 1.1) +
      0.08 * Math.sin(theta * 5.0 + envPh3 + 2.3);
    return clamp(e, 0.26, 1.0);
  }

  function ridge01(theta) {
    let m = 0;
    for (let i = 0; i < peaks.length; i++) {
      const p = peaks[i];
      let d = wrapAngle(theta - p.theta);
      d = d < 0 ? d * p.skew : d / p.skew;
      const g = Math.exp(-Math.pow(Math.abs(d) / p.width, 1.75));
      const v = p.amp * g;
      if (v > m) m = v;
    }
    const env = envelope(theta);
    // Broad continuous massif + prominent peaks.
    let h = env * (0.34 + 0.68 * m);
    // Rugged ridgelets (kept smooth so silhouettes never look like a sawtooth).
    const rid = ridged2(theta * 7.5, 2.3, 3, layer.seed + 13);
    const broad = fbm2(theta * 3.4 + 1.7, 4.1, 3, layer.seed + 29) * 0.5 + 0.5;
    h *= 0.82 + 0.18 * rid;
    h += layer.detailAmp * (broad - 0.5) * smoothstep(0.12, 0.5, h);
    h += layer.detailAmp * 0.35 * (rid - 0.55) * smoothstep(0.2, 0.8, h);
    return clamp(h, 0.06, 1.15);
  }

  const segs = layer.segs;
  const rows = layer.rows;
  // Non-uniform radial rows: denser near the crest where the silhouette lives.
  const uRows = [];
  for (let j = 0; j < rows; j++) {
    uRows.push(j / (rows - 1));
  }

  const nVerts = (segs + 1) * rows;
  const positions = new Float32Array(nVerts * 3);
  const uvs = new Float32Array(nVerts * 2);
  const heights = new Float32Array(segs + 1);
  const crestUs = new Float32Array(segs + 1);
  const radMul = new Float32Array(segs + 1);

  for (let i = 0; i <= segs; i++) {
    const theta = (i / segs) * TAU;
    heights[i] = ridge01(theta);
    const lowN = fbm2(theta * 3.1 + 4.7, 7.9, 2, layer.seed + 61) * 0.5 + 0.5;
    crestUs[i] = clamp(0.46 + 0.14 * lowN + 0.14 * heights[i], 0.36, 0.84);
    radMul[i] = 0.965 + 0.07 * lowN;
  }

  // Position grid.
  for (let i = 0; i <= segs; i++) {
    const theta = (i / segs) * TAU;
    const sinT = Math.sin(theta);
    const cosT = Math.cos(theta);
    const H = heights[i];
    const crestU = crestUs[i];
    const rm = radMul[i];
    for (let j = 0; j < rows; j++) {
      const u = uRows[j];
      let prof;
      if (u <= crestU) {
        prof = Math.pow(smoothstep(0, crestU, u), 1.18);
      } else {
        prof = 1.0 - 0.36 * smoothstep(crestU, 1.0, u);
      }
      // Gullies / spurs: radial variation of height (keeps faces from looking
      // like a smooth extruded wall).
      const spur = fbm2(theta * 11.0 + 3.0, u * 3.2 + 1.0, 2, layer.seed + 97) * 0.5 + 0.5;
      const spurAmt = 0.13 * Math.sin(Math.PI * clamp(prof, 0, 1)) * (0.35 + 0.65 * spur);
      const y = layer.baseY + H * layer.peakH * prof * (1.0 - spurAmt);
      const r = lerp(layer.rInner, layer.rOuter, u) * rm;
      const idx = (i * rows + j) * 3;
      positions[idx] = sinT * r;
      positions[idx + 1] = y;
      positions[idx + 2] = -cosT * r;
      const uvidx = (i * rows + j) * 2;
      uvs[uvidx] = i / segs;
      uvs[uvidx + 1] = u;
    }
  }

  // Indices.
  const indices = [];
  for (let i = 0; i < segs; i++) {
    for (let j = 0; j < rows - 1; j++) {
      const a = i * rows + j;
      const b = (i + 1) * rows + j;
      const c = i * rows + j + 1;
      const d = (i + 1) * rows + j + 1;
      indices.push(a, c, b, b, c, d);
    }
  }

  // Normals for baked sun lighting.
  const normals = new Float32Array(nVerts * 3);
  const P = (i, j) => {
    const ii = Math.min(segs, Math.max(0, i));
    const jj = Math.min(rows - 1, Math.max(0, j));
    const idx = (ii * rows + jj) * 3;
    return [positions[idx], positions[idx + 1], positions[idx + 2]];
  };
  const sunV = [SUN_DIR.x, SUN_DIR.y, SUN_DIR.z];
  for (let i = 0; i <= segs; i++) {
    for (let j = 0; j < rows; j++) {
      const pm = P(i - 1, j);
      const pp = P(i + 1, j);
      const pj0 = P(i, j - 1);
      const pj1 = P(i, j + 1);
      // Tangents along theta and radial direction.
      const tth = [pp[0] - pm[0], pp[1] - pm[1], pp[2] - pm[2]];
      const tru = [pj1[0] - pj0[0], pj1[1] - pj0[1], pj1[2] - pj0[2]];
      // cross(tth, tru) points up + toward the ring centre (camera side).
      let nx = tth[1] * tru[2] - tth[2] * tru[1];
      let ny = tth[2] * tru[0] - tth[0] * tru[2];
      let nz = tth[0] * tru[1] - tth[1] * tru[0];
      const len = Math.hypot(nx, ny, nz) || 1;
      nx /= len;
      ny /= len;
      nz /= len;
      if (ny < 0) {
        nx = -nx;
        ny = -ny;
        nz = -nz;
      }
      const idx = (i * rows + j) * 3;
      normals[idx] = nx;
      normals[idx + 1] = ny;
      normals[idx + 2] = nz;
    }
  }

  // Vertex colours.
  const colors = new Float32Array(nVerts * 3);
  const data = new Float32Array(nVerts * 2);
  const fog = [FOG_LINEAR.r, FOG_LINEAR.g, FOG_LINEAR.b];
  const atmo = layer.atmo;
  const bodyDark = layer.bodyDark;
  const bodyMid = layer.bodyMid;
  const bodyLit = layer.bodyLit;
  const forest = layer.forest;
  const rimWarm = layer.rimWarm;
  const rimRose = layer.rimRose;
  const snowShadow = layer.snowShadow;
  const snowLit = layer.snowLit;
  const peakY = layer.baseY + layer.peakH;
  const tmp = [0, 0, 0];

  for (let i = 0; i <= segs; i++) {
    const theta = (i / segs) * TAU;
    const sinT = Math.sin(theta);
    const cosT = Math.cos(theta);
    const azDelta = wrapAngle(theta - SUN_AZ);
    const sunAz = Math.max(0, Math.cos(azDelta));
    const sunAzWide = Math.pow(sunAz, 1.6);
    const sunAzTight = Math.pow(sunAz, 5.0);
    const radX = sinT;
    const radZ = -cosT;
    // Horizontal direction toward the sun relative to the ridge's tangent.
    const sideSun = radX * SUN_XZ.x + radZ * SUN_XZ.y; // +1 facing camera on sun side

    for (let j = 0; j < rows; j++) {
      const vi = i * rows + j;
      const idx = vi * 3;
      const y = positions[idx + 1];
      const nx = normals[idx];
      const ny = normals[idx + 1];
      const nz = normals[idx + 2];
      const t = clamp((y - layer.baseY) / layer.peakH, 0, 1);

      // Sun-facing factor: direct normal + art-directed sun-azimuth rim.
      const ndl = Math.max(0, nx * sunV[0] + ny * sunV[1] + nz * sunV[2]);
      const flank = Math.max(0, nx * SUN_XZ.x + nz * SUN_XZ.y);
      const lit = clamp(ndl * 0.9 + flank * 0.55 + ny * 0.12, 0, 1);

      // Base body gradient: dark blue-violet in shadow, rose-tinted on lit flanks.
      const tBody = smoothstep(0.15, 0.95, t);
      tmp[0] = lerp(bodyDark[0], bodyMid[0], tBody);
      tmp[1] = lerp(bodyDark[1], bodyMid[1], tBody);
      tmp[2] = lerp(bodyDark[2], bodyMid[2], tBody);
      // Forested lower slopes.
      const forestAmt = (1 - smoothstep(0.12, 0.5, t)) * (0.68 + 0.32 * (1 - sunAz));
      tmp[0] = lerp(tmp[0], forest[0], forestAmt * 0.72);
      tmp[1] = lerp(tmp[1], forest[1], forestAmt * 0.72);
      tmp[2] = lerp(tmp[2], forest[2], forestAmt * 0.72);
      // Lit rock / warm flank.
      const litAmt = lit * (0.45 + 0.55 * sunAzWide) * smoothstep(0.1, 0.55, t);
      tmp[0] = lerp(tmp[0], bodyLit[0] * 1.25, litAmt * 0.7);
      tmp[1] = lerp(tmp[1], bodyLit[1] * 1.18, litAmt * 0.7);
      tmp[2] = lerp(tmp[2], bodyLit[2] * 1.12, litAmt * 0.7);

      // Warm rose-gold rim near the sun azimuth, strongest on high peaks.
      const rim = Math.pow(sunAz, 4.2) * (0.28 + 0.72 * smoothstep(0.36, 0.96, t));
      const rimCol = rimWarm;
      const rimMix = clamp(rim * layer.rimStrength * (0.22 + 0.78 * (0.30 + flank * 0.85 + ndl * 0.5)), 0, 0.66);
      tmp[0] = lerp(tmp[0], rimCol[0], rimMix);
      tmp[1] = lerp(tmp[1], rimCol[1], rimMix);
      tmp[2] = lerp(tmp[2], rimCol[2], rimMix);
      // Rose tint on the wide sunward sky side.
      tmp[0] += rimRose[0] * sunAzWide * 0.045 * smoothstep(0.25, 0.9, t);
      tmp[1] += rimRose[1] * sunAzWide * 0.045 * smoothstep(0.25, 0.9, t);
      tmp[2] += rimRose[2] * sunAzWide * 0.045 * smoothstep(0.25, 0.9, t);

      // Patchy snow on the high peaks (warm on lit faces, lavender in shadow).
      const snowNoise = fbm2(theta * 16.0 + 5.0, y * 0.018 + 2.0, 2, layer.seed + 131) * 0.5 + 0.5;
      let snow = smoothstep(layer.snowStart, layer.snowEnd, t + (snowNoise - 0.5) * 0.22);
      snow *= 0.22 + 0.48 * snowNoise;
      const snowLitAmt = clamp(0.10 + 0.90 * (lit * 1.0 + sunAzTight * 0.40), 0, 1);
      tmp[0] = lerp(tmp[0], lerp(snowShadow[0], snowLit[0], snowLitAmt), snow);
      tmp[1] = lerp(tmp[1], lerp(snowShadow[1], snowLit[1], snowLitAmt), snow);
      tmp[2] = lerp(tmp[2], lerp(snowShadow[2], snowLit[2], snowLitAmt), snow);

      // Atmospheric perspective: far layers wash toward cool lavender haze,
      // more at the base; keep the peaks saturated blue-violet.
      const hazeAmt = clamp(layer.haze * (0.62 + 0.55 * (1 - t)) + (1 - smoothstep(0.0, 0.36, t)) * 0.36, 0, 0.86);
      tmp[0] = lerp(tmp[0], atmo[0], hazeAmt);
      tmp[1] = lerp(tmp[1], atmo[1], hazeAmt);
      tmp[2] = lerp(tmp[2], atmo[2], hazeAmt);

      // Exact fog-coloured foot so it dissolves into the fogged terrain.
      const foot = 1 - smoothstep(0.0, 0.16, t);
      tmp[0] = lerp(tmp[0], fog[0], foot);
      tmp[1] = lerp(tmp[1], fog[1], foot);
      tmp[2] = lerp(tmp[2], fog[2], foot);

      colors[idx] = tmp[0];
      colors[idx + 1] = tmp[1];
      colors[idx + 2] = tmp[2];

      data[vi * 2] = t;
      data[vi * 2 + 1] = clamp(rim * 0.7 + lit * 0.3 + sunAzTight * 0.35, 0, 1.4) * layer.rimStrength;
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
  geo.setAttribute('aData', new THREE.BufferAttribute(data, 2));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  // Provide normals too (useful for lead debugging / normals-based effects).
  geo.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  geo.setIndex(indices);
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 150, 0), layer.rOuter + 700);
  return geo;
}

export function createMountains(scene) {
  const group = new THREE.Group();
  group.name = 'Mountains';
  const materials = [];
  const meshes = [];
  let quality = 2;

  const shared = {
    uTime: { value: 0 },
    uDetail: { value: 1.0 },
  };

  for (const layer of LAYERS) {
    const geo = buildLayerGeometry(layer);
    const mat = new THREE.ShaderMaterial({
      uniforms: { uTime: shared.uTime, uDetail: shared.uDetail },
      vertexShader: MOUNTAIN_VERT,
      fragmentShader: MOUNTAIN_FRAG,
      side: THREE.FrontSide,
      depthWrite: true,
      depthTest: true,
      fog: false,
      toneMapped: false,
    });
    mat.name = `Mountain_${layer.name}`;
    const mesh = new THREE.Mesh(geo, mat);
    mesh.name = `MountainLayer_${layer.name}`;
    mesh.frustumCulled = false;
    mesh.renderOrder = -900;
    mesh.matrixAutoUpdate = true;
    group.add(mesh);
    meshes.push(mesh);
    materials.push(mat);
  }

  scene.add(group);

  function update(cameraPos, elapsed) {
    if (!cameraPos) return;
    group.position.x = cameraPos.x;
    group.position.z = cameraPos.z;
    // Keep the ridge anchored in world Y so the horizon stays stable while the
    // rider climbs gentle hills (camera y varies only a few metres).
    group.position.y = 0;
    if (typeof elapsed === 'number') shared.uTime.value = elapsed;
  }

  function setQuality(q) {
    quality = Math.max(0, Math.min(2, Math.round(q ?? 2)));
    shared.uDetail.value = quality === 0 ? 0.55 : quality === 1 ? 0.85 : 1.0;
    // On low quality, let the far layer carry less fragment work by dropping its
    // noise detail; geometry itself is cheap (~17k tris total).
    for (let i = 0; i < meshes.length; i++) {
      meshes[i].visible = true;
    }
    group.visible = true;
  }

  return {
    group,
    update,
    setQuality,
    get quality() {
      return quality;
    },
    layers: meshes,
    dispose() {
      scene.remove(group);
      for (const m of meshes) m.geometry.dispose();
      for (const m of materials) m.dispose();
    },
  };
}

export default createMountains;
