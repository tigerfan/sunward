// SUNWARD — living world: sunflowers, grass, wildflowers, trees & bushes.
// Chunk-streamed instanced vegetation (7×7 chunks, trees to 9×9) around the
// rider.  Geometry is built procedurally at module init and shared across all
// instances; every species is wind-animated in the vertex shader (travelling
// gusts + flutter) and tinted per instance.  Far sunflower / grass / bush
// instances fade in smoothly over the last ~55 m so chunks never pop.
//
// export function createVegetation(scene) -> { update(playerPos, dt, elapsed), setQuality(q) }

import * as THREE from 'three';
import {
  terrainHeight,
  pathDistance,
  pathOffsetPoint,
  pathXDeriv,
  sunflowerField,
  grassDensity,
  treeMask,
  pathY,
  SUN_DIR,
} from '../core/world.js';
import { fbm2, hash2, smoothstep, clamp, TAU } from '../core/noise.js';
import { THEME } from '../core/theme.js';

export const VEG_CHUNK = 90;
const CHUNK_RADIUS = 3; // undergrowth (7×7)
const TREE_RADIUS = 4; // trees (9×9) — spawn beyond fog so canopies never pop

const QUALITY_CFG = {
  2: {
    grassMul: 1.0,
    sunMul: 1.0,
    wfMul: 1.0,
    bushMul: 1.0,
    treeMul: 1.0,
    hiLod: true,
    sunShadows: true,
    treeShadows: true,
  },
  1: {
    grassMul: 0.68,
    sunMul: 0.72,
    wfMul: 0.65,
    bushMul: 0.8,
    treeMul: 0.85,
    hiLod: true,
    sunShadows: true,
    treeShadows: true,
  },
  0: {
    grassMul: 0.36,
    sunMul: 0.44,
    wfMul: 0.3,
    bushMul: 0.6,
    treeMul: 0.65,
    hiLod: false,
    sunShadows: false,
    treeShadows: true,
  },
};

// ---------------------------------------------------------------------------
// Colour / math helpers
// ---------------------------------------------------------------------------
const LUT = new Float32Array(256);
for (let i = 0; i < 256; i++) {
  const c = i / 255;
  LUT[i] = c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}
const byte = (v) => (v < 0 ? 0 : v > 255 ? 255 : v | 0);
const mix3 = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const mul3 = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
const fract = (x) => x - Math.floor(x);

function mulberry32(a) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---------------------------------------------------------------------------
// Wind: shared uniforms + GLSL.  Wind blows from ahead-right toward the
// rider's left/back (THEME.windX/Z):  (-0.825, 0.565) in world XZ.
// ---------------------------------------------------------------------------
const WIND = {
  time: { value: 0 },
  dir: { value: new THREE.Vector2(THEME.windX, THEME.windZ).normalize() },
  strength: { value: 1.0 },
};

const WIND_DECL = /* glsl */ `
uniform float uTime;
uniform vec2 uWindDir;
uniform float uWindStrength;
vec3 swWind( vec3 base, float w, float amp, float spd ) {
  float along = base.x * uWindDir.x + base.z * uWindDir.y;
  float across = -base.x * uWindDir.y + base.z * uWindDir.x;
  float t = uTime * spd;
  float g1 = sin( along * 0.16 + across * 0.05 - t * 2.1 );
  float g2 = sin( along * 0.07 - across * 0.10 - t * 1.05 + 1.7 );
  float gust = smoothstep( 0.05, 0.95, 0.5 + 0.5 * sin( along * 0.034 - t * 0.52 + across * 0.022 ) );
  float flut = sin( t * 3.3 + base.x * 0.9 + base.z * 0.7 ) * 0.35 + sin( t * 5.1 + base.z * 1.6 + base.x * 0.4 ) * 0.2;
  float s = ( 0.48 * g1 + 0.32 * g2 + 0.22 * flut ) * ( 0.45 + 0.85 * gust );
  float disp = s * amp * uWindStrength * w;
  float lat = sin( t * 1.8 + along * 0.09 + across * 0.13 + 1.3 ) * 0.32 * amp * w;
  return vec3( uWindDir.x * disp - uWindDir.y * lat, 0.0, uWindDir.y * disp + uWindDir.x * lat );
}
`;

function makeWindChunk(opts) {
  const { heightExpr, weightExpr, amp = 0.2, speed = 1.0, rustle = 0.0, reveal = null } = opts;
  const revealCode = reveal
    ? `
  float wRnd = fract( sin( dot( wBase.xz, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 );
  float wReveal = ${reveal[0].toFixed(1)} + wRnd * ${reveal[1].toFixed(1)};
  float wCamD = distance( wBase, cameraPosition );
  transformed *= 1.0 - smoothstep( wReveal - ${reveal[2].toFixed(1)}, wReveal, wCamD );`
    : '';
  const rustleCode = rustle
    ? `
  wDisp.x += sin( uTime * 2.7 + position.x * 1.7 + position.y * 1.1 + position.z * 1.3 ) * ${rustle.toFixed(3)} * wW * wSy;
  wDisp.z += cos( uTime * 2.3 + position.x * 1.1 + position.y * 1.5 + position.z * 0.9 ) * ${rustle.toFixed(3)} * wW * wSy;`
    : '';
  return {
    inject: /* glsl */ `
#ifdef USE_INSTANCING
{
  vec3 wBase = instanceMatrix[3].xyz;
  vec3 wAx = instanceMatrix[0].xyz;
  vec3 wAz = instanceMatrix[2].xyz;
  float wSx = max( length( wAx ), 1e-4 );
  float wSy = max( length( instanceMatrix[1].xyz ), 1e-4 );
  float wSz = max( length( wAz ), 1e-4 );
  vec3 wLx = wAx / wSx;
  vec3 wLz = wAz / wSz;${revealCode}
  float wH = ${heightExpr};
  float wW = ${weightExpr};
  vec3 wDisp = swWind( wBase, wW, ${amp.toFixed(3)}, ${speed.toFixed(3)} );${rustleCode}
  wDisp *= mix( 1.0, wSy, 0.7 );
  transformed.x += dot( wDisp, wLx ) / wSx;
  transformed.z += dot( wDisp, wLz ) / wSz;
  transformed.y += wDisp.y / wSy;
}
#endif
`,
  };
}

function makeWindMaterial(key, windOpts, { roughness = 0.85, side = THREE.FrontSide, glow = 0.0 } = {}) {
  const chunk = makeWindChunk(windOpts);
  const glowU = { value: glow };
  const mat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    metalness: 0.0,
    roughness,
    side,
    dithering: true,
  });
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = WIND.time;
    shader.uniforms.uWindDir = WIND.dir;
    shader.uniforms.uWindStrength = WIND.strength;
    shader.uniforms.uGlow = glowU;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\n' + WIND_DECL)
      .replace('#include <begin_vertex>', '#include <begin_vertex>\n' + chunk.inject);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform float uGlow;')
      .replace(
        '#include <emissivemap_fragment>',
        '#include <emissivemap_fragment>\n\ttotalEmissiveRadiance += vColor.rgb * vColor.a * uGlow;'
      );
  };
  mat.customProgramCacheKey = () => 'sunward-veg-' + key;
  mat.userData.glowU = glowU;
  return mat;
}

function makeWindDepthMaterial(key, windOpts) {
  const chunk = makeWindChunk(windOpts);
  const mat = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = WIND.time;
    shader.uniforms.uWindDir = WIND.dir;
    shader.uniforms.uWindStrength = WIND.strength;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\n' + WIND_DECL)
      .replace('#include <begin_vertex>', '#include <begin_vertex>\n' + chunk.inject);
  };
  mat.customProgramCacheKey = () => 'sunward-vegd-' + key;
  return mat;
}

// ---------------------------------------------------------------------------
// Geometry builder: non-indexed triangles with smooth per-vertex normals and
// RGBA vertex colours (A = emissive glow weight, used for backlit petals/tips).
// Triangles are auto-oriented to agree with their vertex normals, so winding
// never has to be hand-managed.
// ---------------------------------------------------------------------------
class Builder {
  constructor() {
    this.pos = [];
    this.nrm = [];
    this.col = [];
    this.count = 0;
  }
  vert(x, y, z, nx, ny, nz, col, glow = 0) {
    const l = Math.hypot(nx, ny, nz) || 1;
    return {
      x,
      y,
      z,
      nx: nx / l,
      ny: ny / l,
      nz: nz / l,
      r: LUT[byte(col[0])],
      g: LUT[byte(col[1])],
      b: LUT[byte(col[2])],
      a: glow,
    };
  }
  tri(v0, v1, v2) {
    const ax = v1.x - v0.x;
    const ay = v1.y - v0.y;
    const az = v1.z - v0.z;
    const bx = v2.x - v0.x;
    const by = v2.y - v0.y;
    const bz = v2.z - v0.z;
    const gx = ay * bz - az * by;
    const gy = az * bx - ax * bz;
    const gz = ax * by - ay * bx;
    const rx = v0.nx + v1.nx + v2.nx;
    const ry = v0.ny + v1.ny + v2.ny;
    const rz = v0.nz + v1.nz + v2.nz;
    if (gx * rx + gy * ry + gz * rz < 0) {
      const t = v1;
      v1 = v2;
      v2 = t;
    }
    for (const v of [v0, v1, v2]) {
      this.pos.push(v.x, v.y, v.z);
      this.nrm.push(v.nx, v.ny, v.nz);
      this.col.push(v.r, v.g, v.b, v.a);
      this.count++;
    }
  }
  build() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.nrm, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 4));
    g.computeBoundingSphere();
    g.computeBoundingBox();
    return g;
  }
}

// Tapered tube along a parametric curve, radial normals, smooth vertex colours.
function addTube(b, curve, nSeg, sides, radiusFn, colorFn, glow = 0) {
  const pts = [];
  for (let i = 0; i <= nSeg; i++) pts.push(curve(i / nSeg));
  const rings = [];
  for (let i = 0; i <= nSeg; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[Math.min(nSeg, i + 1)];
    let tx = p1[0] - p0[0];
    let ty = p1[1] - p0[1];
    let tz = p1[2] - p0[2];
    const tl = Math.hypot(tx, ty, tz) || 1;
    tx /= tl;
    ty /= tl;
    tz /= tl;
    const up = Math.abs(ty) > 0.92 ? [1, 0, 0] : [0, 1, 0];
    let rx = ty * up[2] - tz * up[1];
    let ry = tz * up[0] - tx * up[2];
    let rz = tx * up[1] - ty * up[0];
    const rl = Math.hypot(rx, ry, rz) || 1;
    rx /= rl;
    ry /= rl;
    rz /= rl;
    const fx = ty * rz - tz * ry;
    const fy = tz * rx - tx * rz;
    const fz = tx * ry - ty * rx;
    const rad = radiusFn(i / nSeg);
    const ring = [];
    for (let j = 0; j < sides; j++) {
      const a = (j / sides) * TAU;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const nx = rx * ca + fx * sa;
      const ny = ry * ca + fy * sa;
      const nz = rz * ca + fz * sa;
      ring.push({
        p: [pts[i][0] + nx * rad, pts[i][1] + ny * rad, pts[i][2] + nz * rad],
        n: [nx, ny, nz],
        t: i / nSeg,
        a,
      });
    }
    rings.push(ring);
  }
  for (let i = 0; i < nSeg; i++) {
    for (let j = 0; j < sides; j++) {
      const j2 = (j + 1) % sides;
      const a00 = rings[i][j];
      const a01 = rings[i][j2];
      const a10 = rings[i + 1][j];
      const a11 = rings[i + 1][j2];
      const mk = (v) => b.vert(v.p[0], v.p[1], v.p[2], v.n[0], v.n[1], v.n[2], colorFn(v.t, v.a, v.n), glow);
      const v00 = mk(a00);
      const v01 = mk(a01);
      const v10 = mk(a10);
      const v11 = mk(a11);
      b.tri(v00, v01, v11);
      b.tri(v00, v11, v10);
    }
  }
}

// Lumpy foliage blob from a displaced icosahedron; radial smooth normals.
const ICO_POS = {
  1: new THREE.IcosahedronGeometry(1, 1).attributes.position.array,
  2: new THREE.IcosahedronGeometry(1, 2).attributes.position.array,
  3: new THREE.IcosahedronGeometry(1, 3).attributes.position.array,
};
function addBlob(b, ico, cx, cy, cz, r, sx, sy, sz, seed, colorFn) {
  const arr = ICO_POS[ico];
  for (let i = 0; i < arr.length; i += 9) {
    const vs = [];
    for (let k = 0; k < 3; k++) {
      let ux = arr[i + k * 3];
      let uy = arr[i + k * 3 + 1];
      let uz = arr[i + k * 3 + 2];
      const ul = Math.hypot(ux, uy, uz) || 1;
      ux /= ul;
      uy /= ul;
      uz /= ul;
      const disp =
        1 +
        0.17 * Math.sin(ux * 3.1 + seed * 1.7) * Math.cos(uz * 2.7 + seed * 0.9) +
        0.12 * Math.sin(uy * 3.9 + seed * 0.6 + 1.3) +
        0.08 * Math.sin((ux + uz) * 4.7 + seed * 2.1) +
        0.06 * Math.sin((ux - uz) * 6.1 + uy * 3.3 + seed * 3.3);
      const px = cx + ux * r * disp * sx;
      const py = cy + uy * r * disp * sy;
      const pz = cz + uz * r * disp * sz;
      const nx = ux / sx;
      const ny = uy / sy;
      const nz = uz / sz;
      const { col, glow } = colorFn(px, py, pz, nx, ny, nz, ux, uy, uz, seed);
      vs.push(b.vert(px, py, pz, nx, ny, nz, col, glow));
    }
    b.tri(vs[0], vs[1], vs[2]);
  }
}

// ---------------------------------------------------------------------------
// SUNFLOWER — hero species.  ~390 tris (hi) / ~148 tris (lo).
// Local frame: stem rises +Y from origin; head faces +Z, tilted ~26° up and
// canted ~9° right, so from the chase camera (behind the rider, looking −Z)
// the bright faces look back toward the viewer.
// ---------------------------------------------------------------------------
function buildSunflower(lod) {
  const hi = lod === 0;
  const mid = lod === 1;
  const far = lod === 2;
  const b = new Builder();
  const TILT = 0.46;
  const CANT = 0.15;
  const ct = Math.cos(TILT);
  const st = Math.sin(TILT);
  const cc = Math.cos(CANT);
  const sc = Math.sin(CANT);
  const HC = [0.055, 1.98, 0.10];

  // Head-local (face normal +Z) → world/local flower space.
  const xfP = (x, y, z) => {
    const y1 = y * ct + z * st;
    const z1 = -y * st + z * ct;
    return [x * cc + z1 * sc + HC[0], y1 + HC[1], -x * sc + z1 * cc + HC[2]];
  };
  const xfN = (nx, ny, nz) => {
    const y1 = ny * ct + nz * st;
    const z1 = -ny * st + nz * ct;
    return [nx * cc + z1 * sc, y1, -nx * sc + z1 * cc];
  };
  const headV = (x, y, z, n, col, glow) => {
    const p = xfP(x, y, z);
    const nn = xfN(n[0], n[1], n[2]);
    return b.vert(p[0], p[1], p[2], nn[0], nn[1], nn[2], col, glow);
  };

  // ---- far LOD: 23-triangle sun disc + stem quad (270 m+) ------------------
  if (far) {
    const stemC0 = [66, 104, 40];
    const stemC1 = [100, 146, 52];
    const nS = [0, 0.25, 0.97];
    const sbL = b.vert(-0.07, 0, 0, nS[0], nS[1], nS[2], stemC0, 0);
    const sbR = b.vert(0.07, 0, 0, nS[0], nS[1], nS[2], stemC0, 0);
    const stL = b.vert(0.02, 1.92, 0.07, nS[0], nS[1], nS[2], stemC1, 0);
    const stR = b.vert(0.12, 1.92, 0.07, nS[0], nS[1], nS[2], stemC1, 0);
    b.tri(sbL, sbR, stR);
    b.tri(sbL, stR, stL);

    const NT = 7;
    const tips = [];
    const rims = [];
    for (let k = 0; k < NT; k++) {
      const a = (k / NT) * TAU;
      tips.push(headV(Math.cos(a) * 0.42, Math.sin(a) * 0.42, 0.05, [Math.cos(a) * 0.1, Math.sin(a) * 0.1, 1], [252, 198, 52], 0.88));
      rims.push(headV(Math.cos(a) * 0.16, Math.sin(a) * 0.16, 0.016, [Math.cos(a) * 0.25, Math.sin(a) * 0.25, 1], [128, 82, 40], 0.1));
    }
    const ctr = headV(0, 0, 0.045, [0, 0, 1], [72, 44, 22], 0.04);
    for (let k = 0; k < NT; k++) {
      const k2 = (k + 1) % NT;
      b.tri(rims[k], rims[k2], tips[k]);
      b.tri(rims[k2], tips[k2], tips[k]);
      b.tri(ctr, rims[k], rims[k2]);
    }
    return b.build();
  }

  // ---- petals (2 layers, orange base → gold → pale yellow tips) -----------
  const PETAL = {
    outer: {
      n: hi ? 14 : 9,
      r0: 0.118,
      r1: 0.405,
      w: hi ? 0.12 : 0.135,
      z: 0.0,
      cup: 0.064,
      base: [216, 100, 16],
      mid: [253, 172, 22],
      tip: [255, 220, 76],
    },
    inner: {
      n: hi ? 10 : 6,
      r0: 0.104,
      r1: 0.332,
      w: hi ? 0.106 : 0.118,
      z: 0.04,
      cup: 0.078,
      base: [198, 86, 12],
      mid: [248, 156, 20],
      tip: [255, 206, 60],
    },
  };
  let pi = 0;
  for (const layerKey of ['outer', 'inner']) {
    const L = PETAL[layerKey];
    const off = layerKey === 'inner' ? Math.PI / L.n : 0;
    for (let k = 0; k < L.n; k++) {
      const j = pi++;
      const jl = fract(Math.sin(j * 12.9898 + 4.7) * 43758.5453);
      const jw = fract(Math.sin(j * 78.233 + 1.3) * 24634.6345);
      const jb = fract(Math.sin(j * 39.425 + 9.1) * 19341.123);
      const ang = off + (k / L.n) * TAU + (jl - 0.5) * 0.07;
      const r1 = L.r1 * (0.93 + 0.09 * jw);
      const hw = L.w * (0.88 + 0.24 * jb);
      const cup = L.cup * (0.82 + 0.4 * jl);
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const tx = -sa;
      const ty = ca;
      const bright = 0.94 + 0.12 * jb;
      const cBase = mul3(mix3(L.base, L.mid, 0.16), bright);
      const cMid = mul3(mix3(L.mid, L.tip, 0.22), bright);
      const cTip = mul3(L.tip, bright);
      const nrm = [ca * 0.14, sa * 0.14, 1.0];
      const P = (r, w, z) => [ca * r + tx * w, sa * r + ty * w, z];

      if (hi) {
        // 3-triangle cupped petal: base edge → wide mid edge → pointed tip
        const rMid = L.r0 + (r1 - L.r0) * 0.54;
        const z0 = L.z;
        const z1 = L.z + cup;
        const z2 = L.z + cup * 0.64;
        const v0L = headV(...P(L.r0, -hw * 0.3, z0), nrm, cBase, 0.42);
        const v0R = headV(...P(L.r0, hw * 0.3, z0), nrm, cBase, 0.42);
        const v1L = headV(...P(rMid, -hw, z1), [ca * 0.2, sa * 0.2, 1.0], cMid, 0.74);
        const v1R = headV(...P(rMid, hw, z1), [ca * 0.2, sa * 0.2, 1.0], cMid, 0.74);
        const vT = headV(...P(r1, 0, z2), [ca * 0.1, sa * 0.1, 1.0], cTip, 0.98);
        b.tri(v0L, v0R, v1R);
        b.tri(v0L, v1R, v1L);
        b.tri(v1L, v1R, vT);
      } else {
        // mid LOD: diamond petal (2 tris)
        const z0 = L.z;
        const z1 = L.z + cup;
        const rMid = L.r0 + (r1 - L.r0) * 0.58;
        const v0 = headV(...P(L.r0, 0, z0), nrm, cBase, 0.45);
        const vL = headV(...P(rMid, -hw, z1), nrm, cMid, 0.75);
        const vR = headV(...P(rMid, hw, z1), nrm, cMid, 0.75);
        const vT = headV(...P(r1, 0, z1 * 0.7), nrm, cTip, 0.95);
        b.tri(v0, vL, vT);
        b.tri(v0, vT, vR);
      }
    }
  }

  // ---- seeded centre dome ---------------------------------------------------
  const seg = hi ? 10 : 7;
  const rings = hi
    ? [
        { r: 0.15, z: 0.006, cA: [56, 34, 18], cB: [66, 41, 22] },
        { r: 0.108, z: 0.04, cA: [128, 80, 38], cB: [56, 33, 16] },
        { r: 0.058, z: 0.072, cA: [150, 98, 46], cB: [70, 42, 20] },
      ]
    : [
        { r: 0.15, z: 0.006, cA: [58, 35, 19], cB: [68, 42, 23] },
        { r: 0.084, z: 0.048, cA: [132, 84, 40], cB: [62, 36, 18] },
      ];
  const ringVerts = rings.map((rg, ri) => {
    const arr = [];
    for (let j = 0; j < seg; j++) {
      const a = (j / seg) * TAU;
      const x = Math.cos(a) * rg.r;
      const y = Math.sin(a) * rg.r;
      const alt = (j + ri) % 2 === 0;
      const col = alt ? rg.cA : rg.cB;
      arr.push(headV(x, y, rg.z, [x * 1.5, y * 1.5, 0.85], col, 0.02));
    }
    return arr;
  });
  for (let ri = 0; ri < rings.length - 1; ri++) {
    for (let j = 0; j < seg; j++) {
      const j2 = (j + 1) % seg;
      const a = ringVerts[ri][j];
      const b1 = ringVerts[ri][j2];
      const c = ringVerts[ri + 1][j];
      const d = ringVerts[ri + 1][j2];
      b.tri(a, b1, d);
      b.tri(a, d, c);
    }
  }
  {
    const last = ringVerts[rings.length - 1];
    const ctr = headV(0, 0, rings[rings.length - 1].z + 0.012, [0, 0, 1], [94, 58, 30], 0.02);
    for (let j = 0; j < seg; j++) b.tri(last[j], last[(j + 1) % seg], ctr);
  }
  // rim skirt & back of head (dark green calyx)
  {
    const rimOuter = ringVerts[0];
    const rimBack = [];
    for (let j = 0; j < seg; j++) {
      const a = (j / seg) * TAU;
      rimBack.push(headV(Math.cos(a) * 0.136, Math.sin(a) * 0.136, -0.04, [Math.cos(a) * 0.3, Math.sin(a) * 0.3, -0.95], [54, 90, 38], 0.0));
    }
    for (let j = 0; j < seg; j++) {
      const j2 = (j + 1) % seg;
      b.tri(rimOuter[j], rimOuter[j2], rimBack[j2]);
      b.tri(rimOuter[j], rimBack[j2], rimBack[j]);
    }
    const backC = headV(0, 0, -0.085, [0, 0, -1], [44, 74, 32], 0.0);
    for (let j = 0; j < seg; j++) b.tri(rimBack[j], rimBack[(j + 1) % seg], backC);
  }

  // ---- green bracts behind the petals ---------------------------------------
  {
    const nb = hi ? 8 : 5;
    for (let k = 0; k < nb; k++) {
      const a = (k / nb) * TAU + 0.22;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const tx = -sa;
      const ty = ca;
      const nrm = [ca * 0.3, sa * 0.3, 0.9];
      const P = (r, off, z) => [ca * r + tx * off, sa * r + ty * off, z];
      const base = headV(...P(0.118, 0, -0.02), nrm, [56, 100, 38], 0.03);
      const l = headV(...P(0.232, 0.08, -0.048), nrm, [84, 134, 44], 0.04);
      const tip = headV(...P(0.38, 0.012, -0.09), nrm, [116, 158, 56], 0.05);
      const r2 = headV(...P(0.232, -0.08, -0.048), nrm, [78, 126, 42], 0.04);
      b.tri(base, l, tip);
      b.tri(base, tip, r2);
    }
  }

  // ---- curved thick stem ----------------------------------------------------
  const stemP0 = [0, 0, 0];
  const stemP1 = [0.0, 1.05, -0.06];
  const stemP2 = [0.05, 1.9, 0.075];
  const stemCurve = (t) => {
    const mt = 1 - t;
    return [
      mt * mt * stemP0[0] + 2 * mt * t * stemP1[0] + t * t * stemP2[0],
      mt * mt * stemP0[1] + 2 * mt * t * stemP1[1] + t * t * stemP2[1],
      mt * mt * stemP0[2] + 2 * mt * t * stemP1[2] + t * t * stemP2[2],
    ];
  };
  addTube(
    b,
    stemCurve,
    hi ? 5 : 3,
    hi ? 5 : 4,
    (t) => 0.058 * (1 - t) + 0.034 * t + 0.008 * Math.sin(Math.PI * t),
    (t, a, n) => {
      const c = mix3([60, 102, 36], [106, 154, 56], t);
      const sunSide = n[0] * SUN_DIR.x + n[2] * SUN_DIR.z;
      const warm = clamp(sunSide * 0.55 + 0.35, 0, 1);
      return [c[0] + 22 * warm, c[1] + 20 * warm, c[2] + 6 * warm];
    },
    0.02
  );

  // ---- leaves ---------------------------------------------------------------
  const leafDefs = hi
    ? [
        { t: 0.3, ang: 2.5, len: 0.42, w: 0.19, droop: 0.13 },
        { t: 0.5, ang: -0.75, len: 0.47, w: 0.2, droop: 0.15 },
        { t: 0.69, ang: 1.05, len: 0.38, w: 0.17, droop: 0.11 },
      ]
    : [
        { t: 0.36, ang: 2.4, len: 0.44, w: 0.19, droop: 0.14 },
        { t: 0.62, ang: -0.7, len: 0.4, w: 0.18, droop: 0.12 },
      ];
  for (const lf of leafDefs) {
    const base = stemCurve(lf.t);
    const dx = Math.cos(lf.ang);
    const dz = Math.sin(lf.ang);
    const px = -dz;
    const pz = dx;
    const nrm = [dx * 0.22, 0.95, dz * 0.22];
    const baseC = [54, 100, 38];
    const midC = [90, 144, 46];
    const tipC = [134, 174, 60];
    const L = lf.len;
    const W = lf.w;
    if (hi) {
      // 4-triangle pointed leaf with a centre ridge
      const s0 = [base[0] + dx * 0.02, base[1] + 0.02, base[2] + dz * 0.02];
      const m = [base[0] + dx * L * 0.58, base[1] + 0.03, base[2] + dz * L * 0.58];
      const tip = [base[0] + dx * L, base[1] - lf.droop, base[2] + dz * L];
      const V = (p, off, lift, col, glow) => b.vert(p[0] + px * off, p[1] + lift, p[2] + pz * off, nrm[0], nrm[1], nrm[2], col, glow);
      const b0 = V(s0, 0, 0.006, baseC, 0.04);
      const mL = V(m, -W * 0.5, -0.01, midC, 0.08);
      const mM = V(m, 0, 0.03, mix3(midC, tipC, 0.4), 0.1);
      const mR = V(m, W * 0.5, -0.01, midC, 0.08);
      const tV = b.vert(tip[0], tip[1], tip[2], nrm[0], nrm[1], nrm[2], tipC, 0.14);
      b.tri(b0, mL, mM);
      b.tri(b0, mM, mR);
      b.tri(mL, tV, mM);
      b.tri(mM, tV, mR);
    } else {
      const m = [base[0] + dx * L * 0.55, base[1] + 0.02, base[2] + dz * L * 0.55];
      const tip = [base[0] + dx * L, base[1] - lf.droop, base[2] + dz * L];
      const V = (p, off, col, glow) => b.vert(p[0] + px * off, p[1], p[2] + pz * off, nrm[0], nrm[1], nrm[2], col, glow);
      const b0 = V(base, 0, baseC, 0.05);
      const mL = V(m, -W * 0.5, midC, 0.08);
      const mR = V(m, W * 0.5, midC, 0.08);
      const tV = b.vert(tip[0], tip[1], tip[2], nrm[0], nrm[1], nrm[2], tipC, 0.12);
      b.tri(b0, mL, tV);
      b.tri(b0, tV, mR);
    }
  }

  return b.build();
}

// ---------------------------------------------------------------------------
// GRASS — 5 curved blades per tuft (15 tris), golden-lime tips.
// ---------------------------------------------------------------------------
function buildGrassGeometry() {
  const b = new Builder();
  const rng = mulberry32(77123);
  const BLADES = 7;
  for (let k = 0; k < BLADES; k++) {
    const ang = (k / BLADES) * TAU + rng() * 1.15;
    const off = 0.015 + rng() * 0.15;
    const bx = Math.cos(ang) * off;
    const bz = Math.sin(ang) * off;
    const h = 0.28 + rng() * 0.36;
    const leanA = ang + (rng() - 0.5) * 2.4;
    const lean = 0.12 + rng() * 0.3;
    const w = 0.017 + rng() * 0.014;
    const dx = Math.cos(leanA);
    const dz = Math.sin(leanA);
    const px = -dz;
    const pz = dx;
    let nx = dx * 0.28 + (rng() - 0.5) * 0.16;
    let ny = 0.93;
    let nz = dz * 0.28 + (rng() - 0.5) * 0.16;
    const nl = Math.hypot(nx, ny, nz);
    nx /= nl;
    ny /= nl;
    nz /= nl;
    const golden = rng();
    const tipC = golden < 0.24 ? [180, 182, 82] : golden < 0.72 ? [152, 180, 70] : [128, 170, 62];
    const baseC = [64, 110, 42];
    const tipX = bx + dx * lean;
    const tipZ = bz + dz * lean;
    const V = (x, y, z, col, glow) => b.vert(x, y, z, nx, ny, nz, col, glow);
    const bL = V(bx - px * w, 0, bz - pz * w, baseC, 0);
    const bR = V(bx + px * w, 0, bz + pz * w, baseC, 0);
    const tL = V(tipX - px * w * 0.18, h, tipZ - pz * w * 0.18, tipC, 0.07);
    const tR = V(tipX + px * w * 0.18, h, tipZ + pz * w * 0.18, tipC, 0.07);
    b.tri(bL, bR, tR);
    b.tri(bL, tR, tL);
  }
  return b.build();
}

// ---------------------------------------------------------------------------
// WILDFLOWER — 6-petal star on a thin stem, 20 tris.  Instance colour tints it.
// ---------------------------------------------------------------------------
function buildWildflowerGeometry() {
  const b = new Builder();
  const n = new THREE.Vector3(0.08, 0.72, 0.69).normalize();
  const u = new THREE.Vector3().crossVectors(n, new THREE.Vector3(0, 1, 0)).normalize();
  const v = new THREE.Vector3().crossVectors(n, u).normalize();
  const C = new THREE.Vector3(0.02, 0.3, 0.03);
  const petalC = [250, 246, 232];
  const stemC = [92, 130, 58];
  const centerC = [248, 204, 84];
  const nn = [n.x, n.y, n.z];
  const at = (ang, r, extra = 0) => {
    const x = C.x + (u.x * Math.cos(ang) + v.x * Math.sin(ang)) * r + n.x * extra;
    const y = C.y + (u.y * Math.cos(ang) + v.y * Math.sin(ang)) * r + n.y * extra;
    const z = C.z + (u.z * Math.cos(ang) + v.z * Math.sin(ang)) * r + n.z * extra;
    return [x, y, z];
  };
  // stem (thin ribbon, faces camera-ish)
  {
    const nrm = [0.15, 0.35, 0.92];
    const x0 = 0.02;
    const p0 = b.vert(x0 - 0.01, 0, 0, nrm[0], nrm[1], nrm[2], stemC, 0.02);
    const p1 = b.vert(x0 + 0.01, 0, 0, nrm[0], nrm[1], nrm[2], stemC, 0.02);
    const p2 = b.vert(C.x + 0.007, C.y, C.z - 0.005, nrm[0], nrm[1], nrm[2], stemC, 0.03);
    const p3 = b.vert(C.x - 0.007, C.y, C.z - 0.005, nrm[0], nrm[1], nrm[2], stemC, 0.03);
    b.tri(p0, p1, p2);
    b.tri(p0, p2, p3);
  }
  // 7 rounded, overlapping petals
  const NP = 7;
  for (let k = 0; k < NP; k++) {
    const a = (k / NP) * TAU + 0.2;
    const ctr = b.vert(C.x + n.x * 0.008, C.y + n.y * 0.008, C.z + n.z * 0.008, nn[0], nn[1], nn[2], centerC, 0.1);
    const tipP = at(a, 0.062, 0.007);
    const lP = at(a - 0.56, 0.04, 0.005);
    const rP = at(a + 0.56, 0.04, 0.005);
    const vTip = b.vert(tipP[0], tipP[1], tipP[2], nn[0], nn[1], nn[2], petalC, 0.22);
    const vL = b.vert(lP[0], lP[1], lP[2], nn[0], nn[1], nn[2], petalC, 0.16);
    const vR = b.vert(rP[0], rP[1], rP[2], nn[0], nn[1], nn[2], petalC, 0.16);
    b.tri(ctr, vL, vTip);
    b.tri(ctr, vTip, vR);
  }
  // little centre dome
  for (let k = 0; k < 6; k++) {
    const a0 = (k / 6) * TAU;
    const a1 = ((k + 1) / 6) * TAU;
    const p0 = at(a0, 0.016, 0.014);
    const p1 = at(a1, 0.016, 0.014);
    const ctr = at(0, 0, 0.024);
    const v0 = b.vert(p0[0], p0[1], p0[2], nn[0], nn[1], nn[2], centerC, 0.12);
    const v1 = b.vert(p1[0], p1[1], p1[2], nn[0], nn[1], nn[2], centerC, 0.12);
    const vc = b.vert(ctr[0], ctr[1], ctr[2], nn[0], nn[1], nn[2], [236, 184, 62], 0.1);
    b.tri(v0, v1, vc);
  }
  return b.build();
}

// ---------------------------------------------------------------------------
// TREES — rounded broadleaf & tall poplar/cypress, plus low bushes.
// Vertex colours carry layered greens (deep → mid → lime → warm sun rim) and
// a touch of emissive glow on sunlit leaves so canopy shade stays lush.
// ---------------------------------------------------------------------------
const BROAD_PAL = {
  deep: [30, 78, 40],
  mid: [62, 126, 46],
  lime: [152, 196, 78],
  warm: [230, 206, 106],
  baseY: 4.1,
  topY: 10.6,
};
const POPLAR_PAL = {
  deep: [26, 72, 44],
  mid: [50, 112, 52],
  lime: [120, 168, 66],
  warm: [214, 198, 98],
  baseY: 2.4,
  topY: 15.6,
};
const BUSH_PAL = {
  deep: [32, 78, 40],
  mid: [64, 122, 46],
  lime: [130, 174, 64],
  warm: [206, 190, 92],
  baseY: 0.0,
  topY: 1.67,
};

function makeCanopyColor(pal) {
  return (px, py, pz, nx, ny, nz, ux, uy, uz, seed) => {
    const nl = Math.hypot(nx, ny, nz) || 1;
    nx /= nl;
    ny /= nl;
    nz /= nl;
    const localUp = clamp(uy * 0.5 + 0.5, 0, 1);
    const globalUp = clamp((py - pal.baseY) / (pal.topY - pal.baseY), 0, 1);
    const sunF = clamp(nx * SUN_DIR.x + ny * SUN_DIR.y + nz * SUN_DIR.z, 0, 1);
    // Dappled foliage: multi-frequency hash-like mottling over the surface.
    const m1 = Math.sin(px * 2.9 + py * 1.9 + seed * 3.1) * Math.cos(pz * 3.4 - px * 1.5 + seed * 1.7);
    const m2 = Math.sin(px * 6.3 + pz * 5.4 + py * 3.9 + seed * 5.3);
    const m3 = Math.sin(py * 8.1 - px * 5.2 + seed * 2.3) * Math.cos(pz * 6.8 + seed * 4.1);
    const mottle = 0.5 + 0.3 * m1 + 0.16 * m2 + 0.1 * m3;
    let t = 0.06 + 0.44 * localUp + 0.35 * globalUp + 0.38 * sunF + (fract(seed * 7.31) - 0.5) * 0.22 + (mottle - 0.5) * 0.44;
    t = clamp(t, 0, 1);
    let c;
    if (t < 0.54) c = mix3(pal.deep, pal.mid, t / 0.54);
    else c = mix3(pal.mid, pal.lime, (t - 0.54) / 0.46);
    const warmT = clamp(sunF * 1.15 + localUp * 0.45 - 0.78, 0, 1) * 0.6;
    c = mix3(c, pal.warm, warmT);
    const bv = (0.86 + 0.26 * fract(seed * 3.77 + 0.2)) * (0.8 + 0.42 * mottle);
    c = mul3(c, bv);
    const glow = 0.015 + 0.1 * localUp + 0.07 * globalUp + 0.05 * sunF;
    return { col: c, glow };
  };
}

function trunkColor(t, a, n, base = [108, 76, 46], top = [146, 106, 64], sunAmt = 46) {
  let c = mix3(base, top, t);
  const sunSide = clamp(n[0] * SUN_DIR.x + n[2] * SUN_DIR.z, -1, 1);
  const warm = clamp(sunSide * 0.55 + 0.32, 0, 1);
  c = [c[0] + sunAmt * warm, c[1] + sunAmt * 0.72 * warm, c[2] + sunAmt * 0.36 * warm];
  // darker toward the root
  const root = 1 - 0.22 * (1 - smoothstep(0.0, 0.16, t));
  return mul3(c, root);
}

const BROAD_BLOBS = [
  { x: 0.0, y: 7.4, z: 0.0, r: 2.55, sx: 1.12, sy: 0.88, sz: 1.08, seed: 1.0 },
  { x: -2.1, y: 6.4, z: 0.6, r: 1.95, sx: 1.05, sy: 0.9, sz: 1.05, seed: 2.0 },
  { x: 2.15, y: 6.2, z: -0.4, r: 2.05, sx: 1.02, sy: 0.92, sz: 1.0, seed: 3.0 },
  { x: 0.5, y: 6.0, z: 2.1, r: 1.85, sx: 1.1, sy: 0.92, sz: 1.0, seed: 4.0 },
  { x: -0.6, y: 6.2, z: -2.0, r: 1.9, sx: 1.08, sy: 0.9, sz: 1.02, seed: 5.0 },
  { x: 1.3, y: 8.3, z: 0.9, r: 1.7, sx: 1.06, sy: 0.95, sz: 1.02, seed: 6.0 },
  { x: -1.4, y: 8.2, z: -0.9, r: 1.65, sx: 1.08, sy: 0.92, sz: 1.0, seed: 7.0 },
  { x: 0.1, y: 9.0, z: -0.2, r: 1.55, sx: 1.05, sy: 0.95, sz: 1.05, seed: 8.0 },
  { x: -0.8, y: 5.8, z: 1.2, r: 1.7, sx: 1.05, sy: 0.86, sz: 1.0, seed: 9.0 },
];
const HERO_BROAD_BLOBS = [
  { x: 0.0, y: 7.7, z: 0.0, r: 2.1, sx: 1.14, sy: 0.88, sz: 1.08, seed: 1.0 },
  { x: -2.45, y: 6.3, z: 0.55, r: 1.56, sx: 1.06, sy: 0.9, sz: 1.05, seed: 2.0 },
  { x: 2.55, y: 6.2, z: -0.35, r: 1.66, sx: 1.02, sy: 0.92, sz: 1.0, seed: 3.0 },
  { x: 0.6, y: 6.0, z: 2.35, r: 1.52, sx: 1.1, sy: 0.92, sz: 1.0, seed: 4.0 },
  { x: -0.7, y: 6.15, z: -2.3, r: 1.55, sx: 1.08, sy: 0.9, sz: 1.02, seed: 5.0 },
  { x: 1.75, y: 8.65, z: 1.0, r: 1.42, sx: 1.06, sy: 0.94, sz: 1.02, seed: 6.0 },
  { x: -1.85, y: 8.55, z: -1.0, r: 1.36, sx: 1.08, sy: 0.92, sz: 1.0, seed: 7.0 },
  { x: 0.12, y: 9.55, z: -0.2, r: 1.36, sx: 1.05, sy: 0.95, sz: 1.05, seed: 8.0 },
  { x: -1.2, y: 5.75, z: 1.65, r: 1.38, sx: 1.05, sy: 0.86, sz: 1.0, seed: 9.0 },
  { x: 1.25, y: 5.8, z: -1.75, r: 1.34, sx: 1.06, sy: 0.86, sz: 1.0, seed: 10.0 },
  { x: -2.95, y: 7.55, z: -1.15, r: 1.28, sx: 1.05, sy: 0.92, sz: 1.02, seed: 11.0 },
  { x: 2.85, y: 7.6, z: 0.85, r: 1.26, sx: 1.06, sy: 0.92, sz: 1.0, seed: 12.0 },
  { x: 0.45, y: 8.85, z: 2.0, r: 1.16, sx: 1.06, sy: 0.94, sz: 1.02, seed: 13.0 },
  { x: -0.35, y: 8.95, z: -1.9, r: 1.16, sx: 1.04, sy: 0.94, sz: 1.02, seed: 14.0 },
  { x: -3.35, y: 6.55, z: 1.25, r: 1.12, sx: 1.04, sy: 0.9, sz: 1.0, seed: 15.0 },
  { x: 3.25, y: 6.6, z: -1.25, r: 1.12, sx: 1.04, sy: 0.9, sz: 1.0, seed: 16.0 },
  { x: 1.4, y: 9.35, z: -1.3, r: 1.05, sx: 1.05, sy: 0.94, sz: 1.02, seed: 17.0 },
];
const POPLAR_BLOBS = [
  { x: 0.0, y: 4.4, z: 0.0, r: 1.42, sx: 1.0, sy: 1.35, sz: 1.0, seed: 11.0 },
  { x: 0.18, y: 5.8, z: 0.1, r: 1.4, sx: 1.0, sy: 1.35, sz: 1.0, seed: 12.0 },
  { x: -0.16, y: 7.3, z: -0.08, r: 1.34, sx: 0.98, sy: 1.4, sz: 0.98, seed: 13.0 },
  { x: 0.12, y: 8.8, z: 0.07, r: 1.24, sx: 0.96, sy: 1.45, sz: 0.96, seed: 14.0 },
  { x: -0.1, y: 10.3, z: 0.0, r: 1.1, sx: 0.94, sy: 1.5, sz: 0.94, seed: 15.0 },
  { x: 0.08, y: 11.8, z: 0.02, r: 0.95, sx: 0.92, sy: 1.55, sz: 0.92, seed: 16.0 },
  { x: -0.05, y: 13.2, z: 0.0, r: 0.78, sx: 0.9, sy: 1.6, sz: 0.9, seed: 17.0 },
  { x: 0.02, y: 14.4, z: 0.0, r: 0.6, sx: 0.88, sy: 1.65, sz: 0.88, seed: 18.0 },
];
const BUSH_BLOBS = [
  { x: -0.46, y: 0.64, z: 0.12, r: 0.68, sx: 1.16, sy: 0.86, sz: 1.06, seed: 31.0 },
  { x: 0.48, y: 0.55, z: -0.14, r: 0.62, sx: 1.12, sy: 0.84, sz: 1.06, seed: 32.0 },
  { x: 0.02, y: 0.94, z: 0.16, r: 0.62, sx: 1.14, sy: 0.92, sz: 1.1, seed: 33.0 },
];

function buildBroadleaf(detail) {
  const ico = detail > 1 ? 2 : 1;
  const b = new Builder();
  const trunkCurve = (t) => [0.14 * Math.sin(t * 1.7), t * 4.9, 0.1 * Math.sin(t * 2.1 + 0.5)];
  addTube(
    b,
    trunkCurve,
    5,
    detail > 1 ? 7 : 5,
    (t) => 0.2 + 0.26 * (1 - t) + 0.26 * Math.pow(1 - t, 4),
    (t, a, n) => trunkColor(t, a, n),
    0.01
  );
  const branches = [
    [0.62, [-1.7, 5.9, 0.5], [-0.7, 5.1, 0.2]],
    [0.72, [1.8, 5.8, -0.2], [0.8, 5.0, -0.1]],
    [0.66, [0.5, 5.7, 1.9], [0.2, 5.0, 0.9]],
    [0.7, [-0.6, 5.8, -1.8], [-0.3, 5.1, -0.9]],
  ];
  for (const [t0, end, mid] of branches) {
    const start = trunkCurve(t0);
    addTube(
      b,
      (t) => {
        const mt = 1 - t;
        return [
          mt * mt * start[0] + 2 * mt * t * mid[0] + t * t * end[0],
          mt * mt * start[1] + 2 * mt * t * mid[1] + t * t * end[1],
          mt * mt * start[2] + 2 * mt * t * mid[2] + t * t * end[2],
        ];
      },
      3,
      detail > 1 ? 5 : 4,
      (t) => 0.17 * (1 - t) + 0.05,
      (t, a, n) => trunkColor(0.35 + t * 0.35, a, n, [100, 70, 42], [132, 96, 58], 40),
      0.01
    );
  }
  const colorFn = makeCanopyColor(BROAD_PAL);
  for (const bl of BROAD_BLOBS) addBlob(b, ico, bl.x, bl.y, bl.z, bl.r, bl.sx, bl.sy, bl.sz, bl.seed, colorFn);
  return b.build();
}

// Hero broadleaf: higher-detail, more numerous foliage clumps for landmark trees.
function buildHeroBroadleaf() {
  const ico = 3;
  const b = new Builder();
  const trunkCurve = (t) => [0.16 * Math.sin(t * 1.7), t * 5.2, 0.1 * Math.sin(t * 2.1 + 0.5)];
  addTube(
    b,
    trunkCurve,
    6,
    8,
    (t) => 0.22 + 0.3 * (1 - t) + 0.34 * Math.pow(1 - t, 4),
    (t, a, n) => trunkColor(t, a, n, [104, 72, 42], [150, 108, 64], 52),
    0.01
  );
  const branches = [
    [0.58, [-1.85, 5.95, 0.55], [-0.8, 5.1, 0.2]],
    [0.68, [1.95, 5.85, -0.25], [0.85, 5.0, -0.1]],
    [0.62, [0.55, 5.75, 2.05], [0.2, 5.0, 0.95]],
    [0.66, [-0.65, 5.85, -1.95], [-0.3, 5.1, -0.95]],
    [0.84, [0.6, 8.3, 1.1], [0.25, 7.2, 0.55]],
    [0.82, [-0.8, 8.2, -1.15], [-0.35, 7.1, -0.6]],
  ];
  for (const [t0, end, mid] of branches) {
    const start = trunkCurve(t0);
    addTube(
      b,
      (t) => {
        const mt = 1 - t;
        return [
          mt * mt * start[0] + 2 * mt * t * mid[0] + t * t * end[0],
          mt * mt * start[1] + 2 * mt * t * mid[1] + t * t * end[1],
          mt * mt * start[2] + 2 * mt * t * mid[2] + t * t * end[2],
        ];
      },
      4,
      6,
      (t) => 0.16 * (1 - t) + 0.045,
      (t, a, n) => trunkColor(0.35 + t * 0.35, a, n, [100, 70, 42], [134, 98, 58], 44),
      0.01
    );
  }
  const colorFn = makeCanopyColor(BROAD_PAL);
  for (const bl of HERO_BROAD_BLOBS) addBlob(b, ico, bl.x, bl.y, bl.z, bl.r, bl.sx, bl.sy, bl.sz, bl.seed, colorFn);
  return b.build();
}

function buildPoplar(detail) {
  const ico = detail > 1 ? 2 : 1;
  const b = new Builder();
  const trunkCurve = (t) => [0.08 * Math.sin(t * 1.9 + 0.4), t * 8.4, 0.06 * Math.sin(t * 2.3)];
  addTube(
    b,
    trunkCurve,
    5,
    detail > 1 ? 6 : 4,
    (t) => 0.16 + 0.2 * (1 - t) + 0.14 * Math.pow(1 - t, 4),
    (t, a, n) => trunkColor(t, a, n, [96, 72, 48], [128, 100, 66], 36),
    0.01
  );
  const colorFn = makeCanopyColor(POPLAR_PAL);
  for (const bl of POPLAR_BLOBS) addBlob(b, ico, bl.x, bl.y, bl.z, bl.r, bl.sx, bl.sy, bl.sz, bl.seed, colorFn);
  return b.build();
}

function buildBushGeometry() {
  const b = new Builder();
  const colorFn = makeCanopyColor(BUSH_PAL);
  for (const bl of BUSH_BLOBS) addBlob(b, 1, bl.x, bl.y, bl.z, bl.r, bl.sx, bl.sy, bl.sz, bl.seed, colorFn);
  return b.build();
}

// ---------------------------------------------------------------------------
// Placement helpers
// ---------------------------------------------------------------------------
const HERO_DEFS = [
  // Opening: a big lone broadleaf on the left hill + a poplar pair further along.
  { z: -58, lat: -23, type: 'broadleaf', scale: 1.95, seed: 11 },
  { z: -76, lat: -30, type: 'poplar', scale: 1.5, seed: 21 },
  { z: -81, lat: -34, type: 'poplar', scale: 1.28, seed: 22 },
  // Right hillside among the sunflowers.
  { z: -108, lat: 40, type: 'broadleaf', scale: 2.0, seed: 31 },
  // Left valley shoulder.
  { z: -162, lat: -40, type: 'broadleaf', scale: 1.9, seed: 41 },
  { z: -190, lat: 46, type: 'broadleaf', scale: 1.95, seed: 51 },
  { z: -224, lat: 45, type: 'broadleaf', scale: 1.95, seed: 61 },
  { z: -396, lat: 52, type: 'broadleaf', scale: 2.0, seed: 71 },
  { z: -428, lat: -56, type: 'broadleaf', scale: 2.05, seed: 81 },
  { z: -504, lat: 48, type: 'broadleaf', scale: 2.2, seed: 91 },
];
const HERO_TREES = HERO_DEFS.map((h, i) => {
  const p = pathOffsetPoint(h.z, h.lat);
  return { ...h, id: i, x: p.x, z: p.z, y: terrainHeight(p.x, p.z) };
});

const TMP = {
  pos: new THREE.Vector3(),
  quat: new THREE.Quaternion(),
  scl: new THREE.Vector3(),
  euler: new THREE.Euler(),
  mat: new THREE.Matrix4(),
};

function pushMatrix(mats, x, y, z, yaw, tilt, roll, sx, sy = sx, sz = sx) {
  TMP.euler.set(tilt, yaw, roll, 'YXZ');
  TMP.quat.setFromEuler(TMP.euler);
  TMP.pos.set(x, y, z);
  TMP.scl.set(sx, sy, sz);
  TMP.mat.compose(TMP.pos, TMP.quat, TMP.scl);
  const e = TMP.mat.elements;
  for (let i = 0; i < 16; i++) mats.push(e[i]);
}

function toData(mats, cols) {
  return { count: cols.length / 3, mats: new Float32Array(mats), cols: new Float32Array(cols) };
}

// --- SUNFLOWERS -------------------------------------------------------------
function genSunflowers(cx, cz, cfg) {
  const CH = VEG_CHUNK;
  const ox = cx * CH - CH * 0.5;
  const oz = cz * CH - CH * 0.5;
  const CELL = 1.86;
  const n = Math.round(CH / CELL);
  const mats = [];
  const cols = [];
  let fieldCount = 0;
  for (let j = 0; j < n; j++) {
    for (let i = 0; i < n; i++) {
      const keyA = cx * 977 + i;
      const keyB = cz * 977 + j;
      const hr = hash2(keyA, keyB, 911);
      const hx = hash2(keyA, keyB, 913);
      const hz = hash2(keyA, keyB, 917);
      const x = ox + (i + 0.07 + 0.86 * hx) * CELL;
      const z = oz + (j + 0.07 + 0.86 * hz) * CELL;
      const field = sunflowerField(x, z);
      if (field < 0.05) continue;
      const d = pathDistance(x, z);
      if (d < 4.75) continue;
      const clump = 0.5 + 0.5 * fbm2(x * 0.085 + 13.0, z * 0.085 - 7.0, 2, 601);
      const nearBoost = (1 - smoothstep(7.5, 16.0, d)) * 0.42 * smoothstep(4.6, 6.6, d);
      let p = smoothstep(0.05, 0.42, field) * (0.25 + 0.62 * clump) * 0.76 + nearBoost;
      const tm = treeMask(x, z);
      p *= 1 - 0.72 * smoothstep(0.38, 0.82, tm);
      // keep clear of hero tree trunks
      let nearHero = false;
      for (let h = 0; h < HERO_TREES.length; h++) {
        const ht = HERO_TREES[h];
        const ddx = x - ht.x;
        const ddz = z - ht.z;
        if (ddx * ddx + ddz * ddz < 16) {
          nearHero = true;
          break;
        }
      }
      if (nearHero) continue;
      if (hr > p * cfg.sunMul) continue;
      fieldCount++;

      const h1 = hash2(keyA, keyB, 919);
      const h2 = hash2(keyA, keyB, 923);
      const h3 = hash2(keyA, keyB, 929);
      const h4 = hash2(keyA, keyB, 931);
      const h5 = hash2(keyA, keyB, 937);
      const y = terrainHeight(x, z) - 0.05;
      const nearT = (1 - smoothstep(7.5, 16.0, d)) * smoothstep(4.6, 6.6, d);
      // 1.5–2.6 m tall, heads ~10–15% smaller than the first pass.
      const s = (0.66 + 0.46 * Math.pow(h1, 1.1)) * (1 + 0.09 * nearT);
      // Heads face the approaching rider: a gentle yaw bias follows the path
      // tangent (so flowers look at the chase camera on bends), plus ±~21°
      // random yaw and a few wider outliers.
      const pathBias = Math.atan(pathXDeriv(z)) * 0.88;
      const yaw = pathBias + (h2 - 0.5) * 0.74 + (h3 > 0.86 ? (h3 - 0.86) * 3.2 * (h4 > 0.5 ? 1 : -1) : 0);
      const tilt = (h4 - 0.5) * 0.16;
      const roll = (h5 - 0.5) * 0.15;
      pushMatrix(mats, x, y, z, yaw, tilt, roll, s, s * (0.94 + 0.12 * h3), s);

      // colour variant: most warm gold, some deep-orange, some lemon
      const v = hash2(keyA, keyB, 941);
      let r;
      let g;
      let b;
      if (v < 0.2) {
        r = 1.07 + 0.04 * h5;
        g = 0.86 + 0.05 * h4;
        b = 0.64 + 0.06 * h3;
      } else if (v < 0.38) {
        r = 0.97 + 0.04 * h5;
        g = 1.05 + 0.03 * h4;
        b = 0.9 + 0.05 * h3;
      } else {
        const k = 0.94 + 0.1 * h5;
        r = k;
        g = k * (0.98 + 0.04 * h4);
        b = k * (0.9 + 0.1 * h3);
      }
      cols.push(r, g, b);
    }
  }
  return { ...toData(mats, cols), fieldCount };
}

// --- GRASS ------------------------------------------------------------------
function genGrass(cx, cz, tier, cfg) {
  const CH = VEG_CHUNK;
  const ox = cx * CH - CH * 0.5;
  const oz = cz * CH - CH * 0.5;
  const rng = mulberry32((Math.imul(cx, 73856093) ^ Math.imul(cz, 19349663) ^ 0x51ed) >>> 0);
  const mats = [];
  const cols = [];
  const mult = cfg.grassMul;
  // Far ring (cheb 3) is rebuilt to tier 1 before it gets close enough to see.
  if (tier >= 2 || mult <= 0.01) return toData(mats, cols);

  function add(x, z, d, lush, scaleMul = 1) {
    if (d < 3.12) return;
    if (x < ox - 0.8 || x > ox + CH + 0.8 || z < oz - 0.8 || z > oz + CH + 0.8) return;
    const y = terrainHeight(x, z) - 0.02;
    const h1 = rng();
    const h2 = rng();
    const h3 = rng();
    const h4 = rng();
    const s = (0.72 + 0.4 * h1) * scaleMul;
    const sy = s * (0.88 + 0.4 * h2);
    const yaw = h3 * TAU;
    const tilt = (h4 - 0.5) * 0.24;
    const roll = (h1 - 0.5) * 0.22;
    pushMatrix(mats, x, y, z, yaw, tilt, roll, s, sy, s);
    const gold = clamp((h2 - 0.62) * 1.9 + (1 - lush) * 0.28, 0, 1);
    const k = 0.92 + 0.2 * h4;
    cols.push(k * (0.95 + 0.14 * gold), k * (1.0 + 0.02 * gold), k * (0.92 - 0.1 * gold));
  }

  // 1) base jittered grid across the whole chunk
  const cell = tier === 0 ? 1.12 : 1.58;
  const n = Math.ceil(CH / cell);
  for (let j = 0; j < n; j++) {
    for (let i = 0; i < n; i++) {
      const x = ox + (i + rng()) * cell;
      const z = oz + (j + rng()) * cell;
      const d = pathDistance(x, z);
      if (d < 3.12) continue;
      const gd = grassDensity(x, z, d);
      if (gd < 0.03) continue;
      const clump = 0.5 + 0.5 * fbm2(x * 0.09 + 7.0, z * 0.06 - 3.0, 2, 571);
      let p;
      if (tier === 0) p = gd * (0.42 + 0.44 * clump) * mult;
      else p = gd * (0.3 + 0.38 * clump) * 0.7 * mult;
      if (rng() > p) continue;
      add(x, z, d, gd);
    }
  }

  // 2) lush path-side fringe: thick grass right up to the ribbon's feathered edge
  {
    const rowStep = tier === 0 ? 0.62 : 0.95;
    const offs = tier === 0
      ? [3.2, 3.36, 3.54, 3.76, 4.02, 4.34, 4.72, 5.2, 5.8, 6.6, 7.6]
      : [3.3, 3.68, 4.15, 4.8, 5.6, 6.7, 8.0];
    const acc = tier === 0 ? 0.66 : 0.5;
    const rows = Math.floor(CH / rowStep);
    for (let r = 0; r < rows; r++) {
      const zz = oz + (r + rng()) * rowStep;
      for (const side of [-1, 1]) {
        for (const off of offs) {
          const d0 = off + (rng() - 0.5) * 0.32;
          if (d0 < 3.12) continue;
          if (rng() > acc * mult) continue;
          const zj = zz + (rng() - 0.5) * 0.4;
          const p = pathOffsetPoint(zj, d0 * side);
          if (p.x < ox || p.x > ox + CH) continue;
          const dd = pathDistance(p.x, p.z);
          if (dd < 3.12) continue;
          add(p.x, p.z, dd, 0.95, 0.9 + 0.2 * rng());
        }
      }
    }
  }

  // 3) near-path meadow belt (tier 0): denser carpet where the chase camera roams
  if (tier === 0) {
    const rows = Math.floor(CH / 0.95);
    for (let r = 0; r < rows; r++) {
      const zz = oz + (r + rng()) * 0.95;
      for (const side of [-1, 1]) {
        for (const off of [6.6, 7.5, 8.5, 9.7, 11.0, 12.6]) {
          if (rng() > 0.58 * mult) continue;
          const d0 = off + (rng() - 0.5) * 0.8;
          const p = pathOffsetPoint(zz + (rng() - 0.5) * 0.9, d0 * side);
          if (p.x < ox || p.x > ox + CH) continue;
          const dd = pathDistance(p.x, p.z);
          if (dd < 3.12) continue;
          add(p.x, p.z, dd, 0.92, 0.92 + 0.2 * rng());
        }
      }
    }
  }
  return toData(mats, cols);
}

// --- WILDFLOWERS ------------------------------------------------------------
const WF_COLORS = [
  [1.0, 0.95, 0.82], // cream white
  [1.0, 0.83, 0.28], // butter yellow
  [0.68, 0.52, 1.0], // violet
  [1.0, 0.28, 0.16], // poppy red
];

function pickSpecies(x, z) {
  // colour drifts in patches: white 30%, yellow 32%, violet 20%, poppy 18%
  const h = hash2(Math.floor(x / 7.3), Math.floor(z / 7.3), 733);
  return h < 0.3 ? 0 : h < 0.62 ? 1 : h < 0.82 ? 2 : 3;
}

function genWildflowers(cx, cz, tier, cfg) {
  const CH = VEG_CHUNK;
  const ox = cx * CH - CH * 0.5;
  const oz = cz * CH - CH * 0.5;
  const rng = mulberry32((Math.imul(cx, 83492791) ^ Math.imul(cz, 2938471) ^ 0x77aa) >>> 0);
  const mats = [];
  const cols = [];
  const mult = cfg.wfMul;
  const tierMul = tier === 0 ? 1.0 : tier === 1 ? 0.48 : 0.0;
  if (tierMul <= 0) return toData(mats, cols);

  function add(x, z, d, species) {
    const y = terrainHeight(x, z) - 0.015;
    const h1 = rng();
    const h2 = rng();
    const s = 0.62 + 0.46 * h1;
    const yaw = h2 * TAU;
    const tilt = (rng() - 0.5) * 0.28;
    pushMatrix(mats, x, y, z, yaw, tilt, (rng() - 0.5) * 0.24, s);
    const c = WF_COLORS[species];
    const k = 0.9 + 0.18 * rng();
    cols.push(c[0] * k, c[1] * k, c[2] * k);
  }

  // meadows grid, species chosen in patches so colour drifts in drifts
  const cell = 2.15;
  const n = Math.ceil(CH / cell);
  for (let j = 0; j < n; j++) {
    for (let i = 0; i < n; i++) {
      const x = ox + (i + rng()) * cell;
      const z = oz + (j + rng()) * cell;
      const d = pathDistance(x, z);
      if (d < 3.9) continue;
      const gd = grassDensity(x, z, d);
      if (gd < 0.05) continue;
      const clump = 0.5 + 0.5 * fbm2(x * 0.075 + 14.0, z * 0.075 - 6.0, 2, 587);
      const p = gd * (0.06 + 0.16 * clump) * mult * tierMul;
      if (rng() > p) continue;
      const sp = pickSpecies(x, z);
      add(x, z, d, sp);
    }
  }
  // path-side drifts
  if (tier === 0) {
    const rows = Math.floor(CH / 1.5);
    for (let r = 0; r < rows; r++) {
      const zz = oz + (r + rng()) * 1.5;
      for (const side of [-1, 1]) {
        for (const off of [3.8, 4.7, 5.9, 7.6]) {
          if (rng() > 0.36 * mult) continue;
          const d0 = off + (rng() - 0.5) * 0.6;
          if (d0 < 3.7) continue;
          const p = pathOffsetPoint(zz + (rng() - 0.5) * 0.8, d0 * side);
          if (p.x < ox || p.x > ox + CH) continue;
          const dd = pathDistance(p.x, p.z);
          if (dd < 3.7) continue;
          add(p.x, p.z, dd, pickSpecies(p.x, p.z));
        }
      }
    }
  }
  return toData(mats, cols);
}

// --- BUSHES -----------------------------------------------------------------
function genBushes(cx, cz, cfg) {
  const CH = VEG_CHUNK;
  const ox = cx * CH - CH * 0.5;
  const oz = cz * CH - CH * 0.5;
  const rng = mulberry32((Math.imul(cx, 19349663) ^ Math.imul(cz, 83492791) ^ 0x33cc) >>> 0);
  const mats = [];
  const cols = [];
  const CELL = 9.6;
  const n = Math.ceil(CH / CELL);
  for (let j = 0; j < n; j++) {
    for (let i = 0; i < n; i++) {
      const x = ox + (i + 0.12 + 0.76 * rng()) * CELL;
      const z = oz + (j + 0.12 + 0.76 * rng()) * CELL;
      const d = pathDistance(x, z);
      if (d < 5.2) continue;
      const tm = treeMask(x, z);
      const clump = 0.5 + 0.5 * fbm2(x * 0.075 + 41.0, z * 0.075 - 23.0, 2, 617);
      const nearPath = (1 - smoothstep(6.0, 15.0, d)) * smoothstep(5.0, 6.6, d);
      const p = (0.04 + 0.3 * nearPath + 0.34 * smoothstep(0.3, 0.82, tm) + 0.12 * clump) * 0.7 * cfg.bushMul;
      if (rng() > p) continue;
      const y = terrainHeight(x, z) - 0.08;
      const s = 0.62 + 0.9 * Math.pow(rng(), 1.2);
      const yaw = rng() * TAU;
      pushMatrix(mats, x, y, z, yaw, (rng() - 0.5) * 0.1, (rng() - 0.5) * 0.1, s, s * (0.82 + 0.3 * rng()), s);
      // tint: mostly lush; some golden-olive
      const gold = rng();
      if (gold < 0.22) {
        cols.push(1.08 + 0.08 * rng(), 0.98 + 0.04 * rng(), 0.7 + 0.06 * rng());
      } else {
        const k = 0.88 + 0.22 * rng();
        cols.push(k, k * (0.96 + 0.08 * rng()), k * (0.84 + 0.12 * rng()));
      }
    }
  }
  return toData(mats, cols);
}

// --- TREES ------------------------------------------------------------------
function genTrees(cx, cz, cfg) {
  const CH = VEG_CHUNK;
  const ox = cx * CH - CH * 0.5;
  const oz = cz * CH - CH * 0.5;
  const rng = mulberry32((Math.imul(cx, 2938471) ^ Math.imul(cz, 73856093) ^ 0x9a5e) >>> 0);
  const broad = { mats: [], cols: [] };
  const poplar = { mats: [], cols: [] };
  const hero = { mats: [], cols: [] };

  function addTree(x, z, type, scale, seedRnd, isHero = false) {
    const y = terrainHeight(x, z) - 0.12 * scale;
    const yaw = seedRnd * TAU;
    const tilt = (fract(seedRnd * 7.13) - 0.5) * 0.09;
    const roll = (fract(seedRnd * 3.71) - 0.5) * 0.09;
    const sy = scale * (0.94 + 0.13 * fract(seedRnd * 5.3));
    const target = type === 'poplar' ? poplar : isHero ? hero : broad;
    pushMatrix(target.mats, x, y, z, yaw, tilt, roll, scale, sy, scale);
    const r = fract(seedRnd * 11.7);
    const g = fract(seedRnd * 17.3);
    const b = fract(seedRnd * 23.9);
    if (type === 'poplar') {
      target.cols.push(0.86 + 0.14 * r, 0.93 + 0.1 * g, 0.88 + 0.15 * b);
    } else if (isHero) {
      target.cols.push(0.98 + 0.06 * r, 0.99 + 0.05 * g, 0.9 + 0.08 * b);
    } else if (r > 0.86) {
      // occasional golden-green tree
      target.cols.push(1.1 + 0.08 * g, 0.99 + 0.06 * b, 0.74 + 0.08 * r);
    } else {
      target.cols.push(0.88 + 0.2 * r, 0.93 + 0.14 * g, 0.82 + 0.2 * b);
    }
  }

  // Hero / landmark trees that live inside this chunk.
  for (const ht of HERO_TREES) {
    const hcx = Math.floor((ht.x + CH * 0.5) / CH);
    const hcz = Math.floor((ht.z + CH * 0.5) / CH);
    if (hcx === cx && hcz === cz) {
      addTree(ht.x, ht.z, ht.type, ht.scale, fract(Math.sin(ht.seed * 12.345) * 43758.5453), true);
    }
  }

  // Regular trees on jittered grid, grove-biased by treeMask.
  const CELL = 15.0;
  const n = Math.ceil(CH / CELL);
  for (let j = 0; j < n; j++) {
    for (let i = 0; i < n; i++) {
      const x = ox + (i + 0.16 + 0.68 * rng()) * CELL;
      const z = oz + (j + 0.16 + 0.68 * rng()) * CELL;
      const d = pathDistance(x, z);
      if (d < 11.5) continue;
      let heroClose = false;
      for (const ht of HERO_TREES) {
        const dx = x - ht.x;
        const dz = z - ht.z;
        if (dx * dx + dz * dz < 64) {
          heroClose = true;
          break;
        }
      }
      if (heroClose) continue;
      const tm = treeMask(x, z);
      const sf = sunflowerField(x, z);
      const clump = 0.5 + 0.5 * fbm2(x * 0.032 + 31.0, z * 0.032 - 17.0, 2, 647);
      let p = smoothstep(0.18, 0.6, tm) * (0.36 + 0.52 * clump) * 0.66;
      p *= 1 - 0.45 * smoothstep(0.55, 0.95, sf);
      p *= cfg.treeMul;
      if (rng() > p) continue;
      const typeNoise = fbm2(x * 0.027 + 21.0, z * 0.027 - 9.0, 2, 653);
      const isPoplar = typeNoise > 0.08 ? rng() < 0.78 : rng() < 0.12;
      const scale = isPoplar ? 0.78 + 0.52 * rng() : 0.74 + 0.62 * Math.pow(rng(), 1.1);
      addTree(x, z, isPoplar ? 'poplar' : 'broadleaf', scale, rng());
    }
  }
  return {
    broad: toData(broad.mats, broad.cols),
    poplar: toData(poplar.mats, poplar.cols),
    hero: toData(hero.mats, hero.cols),
  };
}

// ---------------------------------------------------------------------------
// Factory
// ---------------------------------------------------------------------------
export function createVegetation(scene) {
  const group = new THREE.Group();
  group.name = 'vegetation';
  scene.add(group);

  // --- shared geometries ---------------------------------------------------
  const sunGeoHi = buildSunflower(0);
  const sunGeoMid = buildSunflower(1);
  const sunGeoFar = buildSunflower(2);
  const grassGeo = buildGrassGeometry();
  const wildGeo = buildWildflowerGeometry();
  const broadGeoHi = buildBroadleaf(2);
  const broadGeoLo = buildBroadleaf(1);
  const broadGeoHero = buildHeroBroadleaf();
  const poplarGeoHi = buildPoplar(2);
  const poplarGeoLo = buildPoplar(1);
  const bushGeo = buildBushGeometry();

  // --- wind parameters per species -----------------------------------------
  const WIND_SUN = {
    heightExpr: 'clamp( ( position.y - 0.12 ) / 1.9, 0.0, 1.0 )',
    weightExpr: 'wH * wH * ( 0.55 + 0.45 * wH )',
    amp: 0.17,
    speed: 1.0,
    rustle: 0.0,
    reveal: [268.0, 10.0, 55.0],
  };
  const WIND_GRASS = {
    heightExpr: 'clamp( position.y / 0.7, 0.0, 1.0 )',
    weightExpr: 'wH * wH * 0.6 + wH * 0.4',
    amp: 0.105,
    speed: 1.35,
    rustle: 0.0,
    reveal: [264.0, 9.0, 42.0],
  };
  const WIND_WILD = {
    heightExpr: 'clamp( position.y / 0.45, 0.0, 1.0 )',
    weightExpr: 'wH * wH',
    amp: 0.075,
    speed: 1.3,
    rustle: 0.0,
    reveal: null,
  };
  const WIND_BUSH = {
    heightExpr: 'clamp( position.y / 1.6, 0.0, 1.0 )',
    weightExpr: 'wH * 0.65 + wH * wH * 0.35',
    amp: 0.06,
    speed: 0.9,
    rustle: 0.025,
    reveal: [268.0, 10.0, 55.0],
  };
  const WIND_BROAD = {
    heightExpr: 'clamp( ( position.y - 2.0 ) / 7.6, 0.0, 1.0 )',
    weightExpr: 'wH * wH * ( 0.5 + 0.5 * wH )',
    amp: 0.34,
    speed: 0.72,
    rustle: 0.055,
    reveal: [350.0, 20.0, 26.0],
  };
  const WIND_POPLAR = {
    heightExpr: 'clamp( ( position.y - 2.4 ) / 12.6, 0.0, 1.0 )',
    weightExpr: 'wH * wH * ( 0.45 + 0.55 * wH )',
    amp: 0.42,
    speed: 0.68,
    rustle: 0.05,
    reveal: [350.0, 20.0, 26.0],
  };

  // --- materials ------------------------------------------------------------
  const sunMat = makeWindMaterial('sun', WIND_SUN, { roughness: 0.72, side: THREE.DoubleSide, glow: 0.46 });
  const sunDepthHi = makeWindDepthMaterial('sun', WIND_SUN);
  const grassMat = makeWindMaterial('grass', WIND_GRASS, { roughness: 0.88, side: THREE.DoubleSide, glow: 0.62 });
  const wildMat = makeWindMaterial('wild', WIND_WILD, { roughness: 0.82, side: THREE.DoubleSide, glow: 0.32 });
  const bushMat = makeWindMaterial('bush', WIND_BUSH, { roughness: 0.9, side: THREE.FrontSide, glow: 0.8 });
  const bushDepth = makeWindDepthMaterial('bush', WIND_BUSH);
  const broadMat = makeWindMaterial('broad', WIND_BROAD, { roughness: 0.9, side: THREE.FrontSide, glow: 0.95 });
  const broadDepth = makeWindDepthMaterial('broad', WIND_BROAD);
  const heroDepth = makeWindDepthMaterial('hero', WIND_BROAD);
  const poplarMat = makeWindMaterial('poplar', WIND_POPLAR, { roughness: 0.9, side: THREE.FrontSide, glow: 0.95 });
  const poplarDepth = makeWindDepthMaterial('poplar', WIND_POPLAR);

  // --- quality / streaming state -------------------------------------------
  let cfg = QUALITY_CFG[2];
  let qCurrent = 2;
  const chunks = new Map(); // key -> record
  let tasks = [];
  let pcx = 1e9;
  let pcz = 1e9;
  const lastPlayer = new THREE.Vector3(11.8, 10.9, 0);
  let firstUpdate = true;
  let frameNo = 0;
  let genMs = 0;
  let genCount = 0;

  const tmpSphereCenter = new THREE.Vector3();

  function chunkKey(cx, cz) {
    return cx + ',' + cz;
  }

  function getChunk(cx, cz) {
    const key = chunkKey(cx, cz);
    let rec = chunks.get(key);
    if (!rec) {
      rec = {
        key,
        cx,
        cz,
        underTier: -1,
        bushBuilt: false,
        treeLod: -1,
        sun: null,
        grass: null,
        wild: null,
        bush: null,
        broad: null,
        poplar: null,
        hero: null,
        sunData: null,
        treeData: null,
        counts: { sun: 0, grass: 0, wild: 0, bush: 0, broad: 0, poplar: 0, hero: 0 },
        tris: 0,
      };
      chunks.set(key, rec);
    }
    return rec;
  }

  function disposeMesh(rec, prop) {
    const m = rec[prop];
    if (!m) return;
    group.remove(m);
    m.dispose();
    rec[prop] = null;
    if (m.customDepthMaterial) m.customDepthMaterial = null;
  }

  function clearRecordMeshes(rec) {
    for (const p of ['sun', 'grass', 'wild', 'bush', 'broad', 'poplar', 'hero']) disposeMesh(rec, p);
    rec.underTier = -1;
    rec.bushBuilt = false;
    rec.treeLod = -1;
    rec.counts = { sun: 0, grass: 0, wild: 0, bush: 0, broad: 0, poplar: 0, hero: 0 };
    rec.tris = 0;
  }

  function removeRecord(rec) {
    clearRecordMeshes(rec);
    chunks.delete(rec.key);
  }

  function makeInstanced(rec, geo, mat, data, yOff, heightPad, castShadow, depthMat) {
    if (!data || data.count === 0) return null;
    const mesh = new THREE.InstancedMesh(geo, mat, data.count);
    mesh.instanceMatrix.array.set(data.mats);
    mesh.instanceMatrix.needsUpdate = true;
    mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(data.cols), 3);
    mesh.instanceColor.needsUpdate = true;
    mesh.frustumCulled = true;
    mesh.matrixAutoUpdate = false;
    mesh.castShadow = castShadow;
    mesh.receiveShadow = true;
    // Tight world-space bounding sphere from instance origins (culls far chunks
    // out of the shadow pass and the main frustum accurately).
    let minX = 1e9;
    let maxX = -1e9;
    let minZ = 1e9;
    let maxZ = -1e9;
    const a = data.mats;
    for (let i = 0; i < data.count; i++) {
      const px = a[i * 16 + 12];
      const pz = a[i * 16 + 14];
      if (px < minX) minX = px;
      if (px > maxX) maxX = px;
      if (pz < minZ) minZ = pz;
      if (pz > maxZ) maxZ = pz;
    }
    const hx = (maxX - minX) * 0.5;
    const hz = (maxZ - minZ) * 0.5;
    const baseY = pathY(rec.cz * VEG_CHUNK) + yOff;
    tmpSphereCenter.set((minX + maxX) * 0.5, baseY, (minZ + maxZ) * 0.5);
    mesh.boundingSphere = new THREE.Sphere(tmpSphereCenter.clone(), Math.hypot(hx, hz, heightPad) + 1.0);
    if (depthMat) mesh.customDepthMaterial = depthMat;
    return mesh;
  }

  // --- chunk build steps -----------------------------------------------------
  function applySun(rec, tier) {
    if (rec.sun) disposeMesh(rec, 'sun');
    const data = rec.sunData || (rec.sunData = genSunflowers(rec.cx, rec.cz, cfg));
    const geo = tier === 0 ? (cfg.hiLod ? sunGeoHi : sunGeoMid) : tier === 1 ? sunGeoMid : sunGeoFar;
    const cheb = Math.max(Math.abs(rec.cx - pcx), Math.abs(rec.cz - pcz));
    const shadow = cfg.sunShadows && cheb <= 1;
    rec.sun = makeInstanced(rec, geo, sunMat, data, 7, 4.0, shadow, shadow ? sunDepthHi : null);
    if (rec.sun) {
      rec.sun.name = 'sunflowers';
      rec.sun.receiveShadow = tier <= 1;
      group.add(rec.sun);
      rec.counts.sun = data.count;
    } else {
      rec.counts.sun = 0;
    }
  }

  function buildUnder(rec, tier) {
    // tier 0 = near hi, 1 = mid lo, 2 = far sparse lo
    if (rec.sun) disposeMesh(rec, 'sun');
    if (rec.grass) disposeMesh(rec, 'grass');
    if (rec.wild) disposeMesh(rec, 'wild');

    const t0 = performance.now();
    applySun(rec, tier);

    const grassData = genGrass(rec.cx, rec.cz, tier, cfg);
    rec.grass = makeInstanced(rec, grassGeo, grassMat, grassData, 4, 2.0, false, null);
    if (rec.grass) {
      rec.grass.name = 'grass';
      rec.grass.receiveShadow = tier <= 1;
      group.add(rec.grass);
    }
    rec.counts.grass = grassData.count;

    if (tier <= 1) {
      const wildData = genWildflowers(rec.cx, rec.cz, tier, cfg);
      rec.wild = makeInstanced(rec, wildGeo, wildMat, wildData, 3, 1.2, false, null);
      if (rec.wild) {
        rec.wild.name = 'wildflowers';
        rec.wild.receiveShadow = tier === 0;
        group.add(rec.wild);
      }
      rec.counts.wild = wildData.count;
    } else {
      rec.counts.wild = 0;
    }

    rec.underTier = tier;
    rec.tris = 0;
    genMs += performance.now() - t0;
    genCount++;
  }

  function buildBush(rec) {
    if (rec.bush) disposeMesh(rec, 'bush');
    const t0 = performance.now();
    const data = genBushes(rec.cx, rec.cz, cfg);
    // Bushes are built once per chunk when it spawns far away; the tight
    // bounding sphere keeps them out of the shadow pass until they're close.
    rec.bush = makeInstanced(rec, bushGeo, bushMat, data, 4, 3.0, true, bushDepth);
    if (rec.bush) {
      rec.bush.name = 'bushes';
      group.add(rec.bush);
    }
    rec.counts.bush = data.count;
    rec.bushBuilt = true;
    genMs += performance.now() - t0;
    genCount++;
  }

  function buildTrees(rec, lod) {
    if (rec.broad) disposeMesh(rec, 'broad');
    if (rec.poplar) disposeMesh(rec, 'poplar');
    if (rec.hero) disposeMesh(rec, 'hero');
    const t0 = performance.now();
    if (!rec.treeData) rec.treeData = genTrees(rec.cx, rec.cz, cfg);
    const data = rec.treeData;
    const hi = lod === 0 && cfg.hiLod;
    const bGeo = hi ? broadGeoHi : broadGeoLo;
    const pGeo = hi ? poplarGeoHi : poplarGeoLo;
    const cheb = Math.max(Math.abs(rec.cx - pcx), Math.abs(rec.cz - pcz));
    const shadow = cfg.treeShadows && cheb <= 2;
    rec.broad = makeInstanced(rec, bGeo, broadMat, data.broad, 13, 14.0, shadow, shadow ? broadDepth : null);
    if (rec.broad) {
      rec.broad.name = 'broadleaf';
      group.add(rec.broad);
    }
    rec.poplar = makeInstanced(rec, pGeo, poplarMat, data.poplar, 16, 17.0, shadow, shadow ? poplarDepth : null);
    if (rec.poplar) {
      rec.poplar.name = 'poplar';
      group.add(rec.poplar);
    }
    rec.hero = makeInstanced(rec, hi ? broadGeoHero : lod === 0 ? broadGeoHi : broadGeoLo, broadMat, data.hero, 16, 24.0, shadow, hi ? heroDepth : broadDepth);
    if (rec.hero) {
      rec.hero.name = 'hero-trees';
      group.add(rec.hero);
    }
    rec.counts.broad = data.broad.count;
    rec.counts.poplar = data.poplar.count;
    rec.counts.hero = data.hero.count;
    rec.treeLod = lod;
    genMs += performance.now() - t0;
    genCount++;
  }

  // --- planning / streaming ---------------------------------------------------
  function planTasks(px, pz) {
    const cx0 = Math.round(px / VEG_CHUNK);
    const cz0 = Math.round(pz / VEG_CHUNK);
    const same = cx0 === pcx && cz0 === pcz;
    if (!same) {
      pcx = cx0;
      pcz = cz0;
      // Remove far chunks; strip undergrowth from the outer tree ring.
      for (const rec of [...chunks.values()]) {
        const cheb = Math.max(Math.abs(rec.cx - cx0), Math.abs(rec.cz - cz0));
        if (cheb > TREE_RADIUS) {
          removeRecord(rec);
        } else if (cheb > CHUNK_RADIUS) {
          if (rec.sun) disposeMesh(rec, 'sun');
          if (rec.grass) disposeMesh(rec, 'grass');
          if (rec.wild) disposeMesh(rec, 'wild');
          if (rec.bush) disposeMesh(rec, 'bush');
          rec.underTier = -1;
          rec.bushBuilt = false;
          rec.counts.sun = 0;
          rec.counts.grass = 0;
          rec.counts.wild = 0;
          rec.counts.bush = 0;
        }
      }
      tasks = [];
      for (let dz = -TREE_RADIUS; dz <= TREE_RADIUS; dz++) {
        for (let dx = -TREE_RADIUS; dx <= TREE_RADIUS; dx++) {
          const cx = cx0 + dx;
          const cz = cz0 + dz;
          const cheb = Math.max(Math.abs(dx), Math.abs(dz));
          const rec = getChunk(cx, cz);
          const dist2 = dx * dx + dz * dz;
          const underTarget = cheb <= 1 ? 0 : cheb === 2 ? 1 : cheb === 3 ? 2 : -1;
          if (underTarget >= 0 && (rec.underTier < 0 || rec.underTier > underTarget)) {
            tasks.push({ kind: 'under', rec, tier: underTarget, cheb, dist2 });
          }
          if (cheb <= CHUNK_RADIUS && !rec.bushBuilt) {
            tasks.push({ kind: 'bush', rec, cheb, dist2: dist2 + 0.2 });
          }
          const treeTarget = cheb <= 1 ? 0 : 1;
          if (rec.treeLod < 0 || rec.treeLod > treeTarget) {
            tasks.push({ kind: 'trees', rec, tier: treeTarget, cheb, dist2: dist2 + 0.1 });
          }
          // best (closest) chunk ref is the record itself
        }
      }
      // Sort: nearest ring first, undergrowth before trees/bushes at equal ring.
      tasks.sort((a, b) => a.cheb - b.cheb || a.dist2 - b.dist2 || (a.kind === 'under' ? -1 : 0) - (b.kind === 'under' ? -1 : 0));
    }
  }

  function runTask(t) {
    const rec = t.rec;
    if (t.kind === 'under') {
      // Re-validate target tier against current player chunk.
      const cheb = Math.max(Math.abs(rec.cx - pcx), Math.abs(rec.cz - pcz));
      const want = cheb <= 1 ? 0 : cheb === 2 ? 1 : cheb === 3 ? 2 : -1;
      if (want < 0 || rec.underTier === want || (rec.underTier >= 0 && rec.underTier < want)) return;
      buildUnder(rec, want);
    } else if (t.kind === 'bush') {
      const cheb = Math.max(Math.abs(rec.cx - pcx), Math.abs(rec.cz - pcz));
      if (cheb > CHUNK_RADIUS || rec.bushBuilt) return;
      buildBush(rec);
    } else if (t.kind === 'trees') {
      const cheb = Math.max(Math.abs(rec.cx - pcx), Math.abs(rec.cz - pcz));
      if (cheb > TREE_RADIUS) return;
      const want = cheb <= 1 ? 0 : 1;
      if (rec.treeLod >= 0 && rec.treeLod <= want) return;
      buildTrees(rec, want);
    }
  }

  function processTasks(budgetMs, maxTasks) {
    if (!tasks.length) return;
    const t0 = performance.now();
    let n = 0;
    while (tasks.length && n < maxTasks) {
      const t = tasks.shift();
      runTask(t);
      n++;
      if (performance.now() - t0 >= budgetMs) break;
    }
  }

  function clearAll() {
    for (const rec of [...chunks.values()]) removeRecord(rec);
    chunks.clear();
    tasks = [];
    pcx = 1e9;
    pcz = 1e9;
    firstUpdate = true;
  }

  // --- public API -------------------------------------------------------------
  function update(playerPos, dt, elapsed) {
    if (playerPos) lastPlayer.set(playerPos.x, playerPos.y ?? 0, playerPos.z);
    if (typeof elapsed === 'number') WIND.time.value = elapsed;
    else WIND.time.value += dt || 0.016;

    planTasks(lastPlayer.x, lastPlayer.z);

    if (firstUpdate) {
      firstUpdate = false;
      // Build the near ring (cheb ≤ 1) synchronously so the first frame is full.
      const rest = [];
      for (const t of tasks) {
        if (t.cheb <= 1) runTask(t);
        else rest.push(t);
      }
      tasks = rest;
      processTasks(6.0, 4);
    } else {
      const budget = frameNo < 40 ? 7.0 : 4.0;
      processTasks(budget, 4);
    }
    frameNo++;
  }

  function setQuality(q) {
    const next = QUALITY_CFG[q] || QUALITY_CFG[2];
    if (q === qCurrent) return;
    qCurrent = q;
    cfg = next;
    clearAll();
    // Rebuild the near ring immediately, the rest streams in.
    update(lastPlayer, 0);
  }

  function debug() {
    let sun = 0;
    let grass = 0;
    let wild = 0;
    let bush = 0;
    let broad = 0;
    let poplar = 0;
    let hero = 0;
    let trisSun = 0;
    let trisGrass = 0;
    let trisWild = 0;
    let trisBush = 0;
    let trisTrees = 0;
    let underChunks = 0;
    let treeChunks = 0;
    const trisOf = (m) => m.geometry.attributes.position.count / 3;
    const trisGeo = (g) => g.attributes.position.count / 3;
    for (const rec of chunks.values()) {
      sun += rec.counts.sun;
      grass += rec.counts.grass;
      wild += rec.counts.wild;
      bush += rec.counts.bush;
      broad += rec.counts.broad;
      poplar += rec.counts.poplar;
      hero += rec.counts.hero || 0;
      if (rec.underTier >= 0) underChunks++;
      if (rec.treeLod >= 0) treeChunks++;
      if (rec.sun) trisSun += rec.counts.sun * trisOf(rec.sun);
      if (rec.grass) trisGrass += rec.counts.grass * trisOf(rec.grass);
      if (rec.wild) trisWild += rec.counts.wild * trisOf(rec.wild);
      if (rec.bush) trisBush += rec.counts.bush * trisOf(rec.bush);
      if (rec.broad) trisTrees += rec.counts.broad * trisOf(rec.broad);
      if (rec.poplar) trisTrees += rec.counts.poplar * trisOf(rec.poplar);
      if (rec.hero) trisTrees += (rec.counts.hero || 0) * trisOf(rec.hero);
    }
    const r0 = (v) => Math.round(v);
    return {
      chunks: chunks.size,
      underChunks,
      treeChunks,
      pending: tasks.length,
      sun,
      grass,
      wild,
      bush,
      broad,
      poplar,
      hero,
      tris: r0(trisSun + trisGrass + trisWild + trisBush + trisTrees),
      trisBy: { sun: r0(trisSun), grass: r0(trisGrass), wild: r0(trisWild), bush: r0(trisBush), trees: r0(trisTrees) },
      geo: {
        sunHi: trisGeo(sunGeoHi),
        sunMid: trisGeo(sunGeoMid),
        sunFar: trisGeo(sunGeoFar),
        grass: trisGeo(grassGeo),
        wild: trisGeo(wildGeo),
        broadHi: trisGeo(broadGeoHi),
        broadLo: trisGeo(broadGeoLo),
        hero: trisGeo(broadGeoHero),
        poplarHi: trisGeo(poplarGeoHi),
        poplarLo: trisGeo(poplarGeoLo),
        bush: trisGeo(bushGeo),
      },
      genMs: +genMs.toFixed(0),
      genCount,
    };
  }

  return {
    update,
    setQuality,
    debug,
    group,
    materials: { sunMat, grassMat, wildMat, bushMat, broadMat, poplarMat },
    wind: WIND,
  };
}
