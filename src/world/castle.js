// SUNWARD — the floating castle island (hero showpiece).
//
// A Laputa / Ghibli-flavoured sky island: sculpted rock base with layered
// ochre/terracotta/umber strata and a jagged underside, hanging roots & vines,
// a lush grassy crown with gardens and small trees, an ivory castle with
// cylindrical towers, crenellated battlements, warm glowing arched windows,
// cobalt/teal conical roofs with gold finials, crimson sun banners that wave,
// a great luminous tree growing from the courtyard, a waterfall spilling off
// the sunlit right edge into mist, orbiting rocks, soft cloud puffs hugging
// the base and a flock of white birds circling.
//
// Everything is procedural, merged into a handful of meshes (instancing where
// sensible), fog-free with its own painterly atmospheric tint, and lit by the
// global sun / hemisphere / fill lights. Target: < 60k tris, ~20 draw calls.
//
// `createFloatingCastle(scene)` ->
//   { group, update(dt, elapsed, playerPos, playerYaw), setQuality(q), getFocusPoint(out) }
//
// Layout constants live in CFG (exported as CASTLE_CONFIG + setLayout()).

import * as THREE from 'three';
import { SUN_DIR, pathFrame, pathOffsetPoint, pathY } from '../core/world.js';
import { clamp, lerp, smoothstep, wrapAngle, damp, fbm2 } from '../core/noise.js';

// ---------------------------------------------------------------------------
// Layout — tweak these freely; everything else is relative.
// ---------------------------------------------------------------------------
export const CASTLE_CONFIG = {
  ahead: 330, // metres ahead of the rider along the path
  lateral: 65, // + = rider's right of the path (projects right of centre)
  anchorY: 61, // anchor height above pathY at the castle's z
  yawOffset: 0.0, // extra yaw (rad) for presentation
  followLambda: 3.2, // damping for x/z follow
  heightLambda: 2.2, // damping for y follow
  yawLambda: 2.8, // damping for facing
  bobAmp: 1.35,
  bobSpeed: 0.34,
  facePlayer: true,
};

// Local-space composition (origin = anchor; +Y up; +Z faces viewer).
const DIM = {
  topY: 10.0, // crown grass level
  rimY: 8.4,
  bottomY: -42.0,
  rx: 56.5,
  rz: 47,
  spireTop: 53.2, // local y of the tallest finial (→ anchor + 53 ≈ pathY + 114)
  treeTop: 41.0,
};

// Linear-space palette (tone-mapped by the lead's post pipeline).
const P = {
  rockSand: [0.50, 0.335, 0.155],
  rockOchre: [0.41, 0.235, 0.095],
  rockTerra: [0.33, 0.155, 0.062],
  rockUmber: [0.16, 0.082, 0.042],
  rockDeep: [0.055, 0.042, 0.046],
  rockPale: [0.62, 0.445, 0.23],
  rockMoss: [0.085, 0.175, 0.045],
  rockViolet: [0.085, 0.068, 0.11],

  stoneLight: [0.88, 0.78, 0.58],
  stoneMid: [0.72, 0.63, 0.46],
  stoneWarm: [0.83, 0.65, 0.42],
  stoneShade: [0.50, 0.43, 0.33],
  stoneRose: [0.66, 0.47, 0.37],

  roofCobalt: [0.026, 0.065, 0.25],
  roofMid: [0.038, 0.145, 0.42],
  roofTeal: [0.045, 0.255, 0.40],
  roofTip: [0.085, 0.30, 0.58],
  roofIndigo: [0.045, 0.055, 0.26],

  gold: [0.95, 0.68, 0.21],
  goldDeep: [0.62, 0.38, 0.09],

  wood: [0.215, 0.135, 0.072],
  woodDark: [0.115, 0.08, 0.05],
  rootGreen: [0.10, 0.13, 0.055],

  grassLush: [0.155, 0.365, 0.068],
  grassGold: [0.44, 0.40, 0.09],
  grassDeep: [0.065, 0.165, 0.038],

  canopyDeep: [0.085, 0.20, 0.04],
  canopyMid: [0.25, 0.41, 0.085],
  canopyBright: [0.52, 0.60, 0.13],
  canopyGold: [0.88, 0.70, 0.17],

  flowerYellow: [0.95, 0.72, 0.12],
  flowerOrange: [0.95, 0.42, 0.10],
  flowerWhite: [0.95, 0.9, 0.78],
  flowerPink: [0.9, 0.42, 0.52],
  flowerViolet: [0.52, 0.38, 0.82],
};

// Fog-like painterly atmospheric tint applied after lighting on every castle
// material (the castle is outside the scene fog, but shouldn't be flat).
const ATMO_COLOR = new THREE.Color(0.58, 0.54, 0.62);
let ATMO_AMOUNT = 0.025;

// ---------------------------------------------------------------------------
// Small math / colour helpers
// ---------------------------------------------------------------------------
const lerp3 = (a, b, t) => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];
const scale3 = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
const add3 = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const hash1 = (n) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};
const TAU = Math.PI * 2;
const DEG = Math.PI / 180;

function atmo(mat, amount = ATMO_AMOUNT) {
  mat.fog = false;
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uAtmoColor = { value: ATMO_COLOR };
    shader.uniforms.uAtmoAmt = { value: amount };
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        '#include <common>\nuniform vec3 uAtmoColor;\nuniform float uAtmoAmt;'
      )
      .replace(
        '#include <opaque_fragment>',
        '#include <opaque_fragment>\n\tgl_FragColor.rgb = mix( gl_FragColor.rgb, uAtmoColor, uAtmoAmt );'
      );
  };
  mat.customProgramCacheKey = () => 'castle_atmo_' + amount.toFixed(3);
  return mat;
}

// ---------------------------------------------------------------------------
// Geometry merge helper
// ---------------------------------------------------------------------------
class Builder {
  constructor() {
    this.pos = [];
    this.nor = [];
    this.col = [];
    this.uv = [];
    this.idx = [];
    this.hasUv = false;
    this.hasNor = false;
  }

  add(geo, matrix, colorFn, uvr) {
    const pos = geo.attributes.position;
    const nor = geo.attributes.normal;
    const uv = geo.attributes.uv;
    const base = this.pos.length / 3;
    const v = new THREE.Vector3();
    const n = new THREE.Vector3();
    const nmat = matrix ? new THREE.Matrix3().getNormalMatrix(matrix) : null;
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      if (matrix) v.applyMatrix4(matrix);
      let c;
      if (typeof colorFn === 'function') c = colorFn(v.x, v.y, v.z, i);
      else c = colorFn || [1, 1, 1];
      this.pos.push(v.x, v.y, v.z);
      this.col.push(c[0], c[1], c[2]);
      if (nor) {
        n.fromBufferAttribute(nor, i);
        if (nmat) n.applyMatrix3(nmat).normalize();
        this.nor.push(n.x, n.y, n.z);
        this.hasNor = true;
      } else {
        this.nor.push(0, 1, 0);
      }
      if (uv) {
        this.uv.push(uv.getX(i), uv.getY(i));
        this.hasUv = true;
      } else {
        this.uv.push(0, 0);
      }
    }
    if (geo.index) {
      const ix = geo.index;
      for (let i = 0; i < ix.count; i++) this.idx.push(base + ix.getX(i));
    } else {
      for (let i = 0; i < pos.count; i++) this.idx.push(base + i);
    }
    return base;
  }

  build({ recomputeNormals = false } = {}) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 3));
    if (this.hasNor && !recomputeNormals) {
      g.setAttribute('normal', new THREE.Float32BufferAttribute(this.nor, 3));
    }
    if (this.hasUv) g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    g.setIndex(
      this.idx.length > 65535
        ? new THREE.Uint32BufferAttribute(this.idx, 1)
        : new THREE.Uint16BufferAttribute(this.idx, 1)
    );
    if (!this.hasNor || recomputeNormals) g.computeVertexNormals();
    g.computeBoundingSphere();
    return g;
  }

  get vertexCount() {
    return this.pos.length / 3;
  }
  get triCount() {
    return this.idx.length / 3;
  }
}

const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _p = new THREE.Vector3();
const _s = new THREE.Vector3();

function M(x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
  _e.set(rx, ry, rz, 'YXZ');
  _q.setFromEuler(_e);
  _p.set(x, y, z);
  _s.set(sx, sy, sz);
  return new THREE.Matrix4().compose(_p, _q, _s);
}

// ---------------------------------------------------------------------------
// Primitive helpers
// ---------------------------------------------------------------------------
function addCyl(b, x, z, yBase, rBot, rTop, h, segs, colorFn, ry = 0) {
  const g = new THREE.CylinderGeometry(rTop, rBot, h, segs, 1, false);
  b.add(g, M(x, yBase + h / 2, z, ry), colorFn);
  g.dispose();
}

function addBox(b, x, y, z, w, h, d, colorFn, ry = 0, rx = 0, rz = 0) {
  const g = new THREE.BoxGeometry(w, h, d);
  b.add(g, M(x, y + h / 2, z, ry, rx, rz), colorFn);
  g.dispose();
}

function addSphere(b, x, y, z, r, colorFn, wSeg = 10, hSeg = 8, sy = 1) {
  const g = new THREE.SphereGeometry(r, wSeg, hSeg);
  b.add(g, M(x, y, z, 0, 0, 0, 1, sy, 1), colorFn);
  g.dispose();
}

function addIco(b, x, y, z, r, colorFn, detail = 1, ry = 0, sx = 1, sy = 1, sz = 1) {
  const g = new THREE.IcosahedronGeometry(r, detail);
  b.add(g, M(x, y, z, ry, 0, 0, sx, sy, sz), colorFn);
  g.dispose();
}

function addCone(b, x, z, yBase, r, h, segs, colorFn, ry = 0) {
  const g = new THREE.ConeGeometry(r, h, segs, 1, false);
  b.add(g, M(x, yBase + h / 2, z, ry), colorFn);
  g.dispose();
}

// Tapered cable / root segment between two points.
function addTube(b, p0, p1, r0, r1, segs, colorFn) {
  const a = new THREE.Vector3(...p0);
  const c = new THREE.Vector3(...p1);
  const dir = c.clone().sub(a);
  const len = dir.length();
  if (len < 1e-4) return;
  const g = new THREE.CylinderGeometry(r1, r0, len, segs, 1, false);
  const mid = a.clone().add(c).multiplyScalar(0.5);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  const mat = new THREE.Matrix4().compose(mid, q, new THREE.Vector3(1, 1, 1));
  b.add(g, mat, colorFn);
  g.dispose();
}

// Curved hanging strand (root / vine) made of tapered segments.
function addStrand(b, x, y, z, length, sway, r0, r1, colorFn, segs = 4, sideSegs = 5) {
  let px = x;
  let py = y;
  let pz = z;
  let pr = r0;
  for (let i = 0; i < segs; i++) {
    const t = (i + 1) / segs;
    const nx = x + (sway * t + (hash1(x * 3.1 + i * 7.7 + z) - 0.5) * 1.5) * t;
    const nz = z + ((hash1(z * 4.3 + i * 5.1 + x) - 0.5) * 2.2) * t;
    const ny = y - length * t;
    const nr = lerp(r0, r1, t);
    addTube(b, [px, py, pz], [nx, ny, nz], pr, nr, sideSegs, colorFn);
    px = nx;
    py = ny;
    pz = nz;
    pr = nr;
  }
}

// ---------------------------------------------------------------------------
// Materials
// ---------------------------------------------------------------------------
function buildMaterials() {
  const rockMat = atmo(
    new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.94,
      metalness: 0.0,
      flatShading: true,
      emissive: new THREE.Color(0.035, 0.02, 0.01),
      emissiveIntensity: 0.6,
    }),
    0.025
  );
  const grassMat = atmo(
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.96, metalness: 0.0 }),
    0.025
  );
  const stoneMat = atmo(
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.84, metalness: 0.02 }),
    0.028
  );
  const roofMat = atmo(
    new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.4,
      metalness: 0.28,
      side: THREE.DoubleSide,
    }),
    0.03
  );
  const goldMat = atmo(
    new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.27,
      metalness: 0.9,
      emissive: new THREE.Color(0.22, 0.13, 0.03),
      emissiveIntensity: 0.8,
    }),
    0.025
  );
  const woodMat = atmo(
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.93, metalness: 0.0 }),
    0.025
  );
  const canopyMat = atmo(
    new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.9,
      metalness: 0.0,
      emissive: new THREE.Color(0.16, 0.13, 0.025),
      emissiveIntensity: 0.85,
    }),
    0.02
  );
  const flowerMat = atmo(
    new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.7,
      metalness: 0.0,
      emissive: new THREE.Color(0.22, 0.16, 0.05),
      emissiveIntensity: 0.7,
    }),
    0.02
  );
  const windowMat = new THREE.MeshBasicMaterial({
    vertexColors: true,
    fog: false,
    toneMapped: false,
    side: THREE.DoubleSide,
  });
  const bannerMat = atmo(
    new THREE.MeshStandardMaterial({
      map: makeBannerTexture(),
      side: THREE.DoubleSide,
      roughness: 0.82,
      metalness: 0.04,
      alphaTest: 0.45,
      emissive: new THREE.Color(0.16, 0.025, 0.018),
      emissiveIntensity: 1.0,
    }),
    0.02
  );
  const waterMat = atmo(
    new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.12,
      metalness: 0.35,
      emissive: new THREE.Color(0.015, 0.06, 0.08),
      emissiveIntensity: 0.8,
    }),
    0.02
  );
  const orbitRockMat = atmo(
    new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.95,
      metalness: 0.0,
      flatShading: true,
    }),
    0.025
  );
  return { rockMat, grassMat, stoneMat, roofMat, goldMat, woodMat, canopyMat, flowerMat, windowMat, bannerMat, waterMat, orbitRockMat };
}

// Crimson banner / pennant atlas (left half = hanging banner, right half = pennant).
function makeBannerTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const g = c.getContext('2d');
  g.clearRect(0, 0, 256, 256);

  const crimson = '#b31c15';
  const crimsonDark = '#7c100d';
  const crimsonLight = '#d5341f';
  const gold = '#f4c452';
  const goldDark = '#c48a22';

  function drawSun(cx, cy, r) {
    g.fillStyle = gold;
    g.beginPath();
    g.arc(cx, cy, r * 0.46, 0, TAU);
    g.fill();
    g.strokeStyle = goldDark;
    g.lineWidth = 1.6;
    g.beginPath();
    g.arc(cx, cy, r * 0.3, 0, TAU);
    g.stroke();
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * TAU;
      g.strokeStyle = i % 2 ? gold : '#ffe08a';
      g.lineWidth = i % 2 ? 2.4 : 3.2;
      g.beginPath();
      g.moveTo(cx + Math.cos(a) * r * 0.58, cy + Math.sin(a) * r * 0.58);
      g.lineTo(cx + Math.cos(a) * r * (i % 2 ? 0.88 : 1.02), cy + Math.sin(a) * r * (i % 2 ? 0.88 : 1.02));
      g.stroke();
    }
  }

  // --- hanging banner (x 4..124) ---
  {
    const x0 = 6;
    const x1 = 122;
    const w = x1 - x0;
    const top = 6;
    const bottom = 248;
    const notch = 26;
    g.save();
    g.beginPath();
    g.moveTo(x0, top);
    g.lineTo(x1, top);
    g.lineTo(x1, bottom - notch * 0.35);
    g.lineTo((x0 + x1) / 2, bottom - notch);
    g.lineTo(x0, bottom - notch * 0.35);
    g.closePath();
    g.clip();
    const grd = g.createLinearGradient(x0, 0, x1, 0);
    grd.addColorStop(0, crimsonDark);
    grd.addColorStop(0.22, crimson);
    grd.addColorStop(0.55, crimsonLight);
    grd.addColorStop(0.82, crimson);
    grd.addColorStop(1, crimsonDark);
    g.fillStyle = grd;
    g.fillRect(x0, top, w, bottom);
    // vertical folds
    for (let i = 0; i < 4; i++) {
      const fx = x0 + w * (0.18 + i * 0.21);
      const fg = g.createLinearGradient(fx - 7, 0, fx + 7, 0);
      fg.addColorStop(0, 'rgba(60,6,5,0)');
      fg.addColorStop(0.5, 'rgba(60,6,5,0.32)');
      fg.addColorStop(1, 'rgba(60,6,5,0)');
      g.fillStyle = fg;
      g.fillRect(fx - 7, top, 14, bottom);
    }
    // gold border
    g.strokeStyle = gold;
    g.lineWidth = 5;
    g.strokeRect(x0 + 5, top + 6, w - 10, bottom - top - 16);
    g.strokeStyle = goldDark;
    g.lineWidth = 1.6;
    g.strokeRect(x0 + 10, top + 11, w - 20, bottom - top - 26);
    drawSun((x0 + x1) / 2, 78, 36);
    // chevrons near the bottom
    g.strokeStyle = gold;
    g.lineWidth = 4;
    for (let k = 0; k < 2; k++) {
      const yy = 186 + k * 17;
      g.beginPath();
      g.moveTo(x0 + 18, yy);
      g.lineTo((x0 + x1) / 2, yy + 16);
      g.lineTo(x1 - 18, yy);
      g.stroke();
    }
    g.restore();
  }

  // --- long pennant / streamer (x 132..250) ---
  {
    const x0 = 136;
    const x1 = 246;
    const top = 6;
    const bottom = 250;
    g.save();
    g.beginPath();
    g.moveTo(x0, top);
    g.lineTo(x1, top);
    g.lineTo((x0 + x1) / 2 + 14, bottom);
    g.closePath();
    g.clip();
    const grd = g.createLinearGradient(x0, 0, x1, 0);
    grd.addColorStop(0, crimsonDark);
    grd.addColorStop(0.4, crimsonLight);
    grd.addColorStop(0.75, crimson);
    grd.addColorStop(1, crimsonDark);
    g.fillStyle = grd;
    g.fillRect(x0, top, x1 - x0, bottom);
    g.strokeStyle = gold;
    g.lineWidth = 5;
    g.beginPath();
    g.moveTo(x0 + 6, top + 4);
    g.lineTo(x1 - 6, top + 4);
    g.stroke();
    drawSun((x0 + x1) / 2 - 2, 46, 24);
    g.restore();
  }

  // Soft alpha edge feathering for the cloth silhouette.
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

// ---------------------------------------------------------------------------
// Island rock (polar sculpted mesh) + hanging crags
// ---------------------------------------------------------------------------
function rimPoint(theta) {
  const s = Math.sin(theta);
  const c = Math.cos(theta);
  const wob =
    1 +
    0.10 * Math.sin(theta * 3 + 0.7) +
    0.055 * Math.sin(theta * 5 + 2.1) +
    0.032 * Math.sin(theta * 8 + 4.2);
  return { x: DIM.rx * s * wob, z: DIM.rz * c * wob, wob };
}

function rockStrata(x, y, z) {
  const n1 = Math.sin(y * 0.62 + Math.sin(x * 0.11) * 1.7 + Math.sin(z * 0.13) * 1.4) * 0.5 + 0.5;
  const n2 = Math.sin(y * 1.85 + x * 0.075 + z * 0.06 + 1.3) * 0.5 + 0.5;
  const n3 = fbm2(x * 0.08 + 3.1, z * 0.08 + y * 0.11 + 7.2, 2, 91) * 0.5 + 0.5;

  let col;
  if (y >= 4.5) col = lerp3(P.rockMoss, P.rockSand, smoothstep(4.5, 8.5, y));
  else if (y >= -7) col = lerp3(P.rockOchre, P.rockSand, smoothstep(-7, 4.5, y) * 0.75 + n3 * 0.25);
  else if (y >= -17) col = lerp3(P.rockTerra, P.rockOchre, smoothstep(-17, -7, y) * 0.8 + n3 * 0.2);
  else if (y >= -29) col = lerp3(P.rockUmber, P.rockTerra, smoothstep(-29, -17, y) * 0.75 + n3 * 0.25);
  else col = lerp3(P.rockDeep, P.rockUmber, smoothstep(-40, -29, y) * 0.7 + n3 * 0.3);

  // Sedimentary bands: pale cream + dark seams.
  const band = smoothstep(0.52, 0.78, n1) * (y > -24 ? 0.72 : 0.3);
  col = lerp3(col, P.rockPale, band * 0.62);
  const seam = smoothstep(0.56, 0.84, n2);
  col = lerp3(col, scale3(col, 0.48), seam * 0.5);
  // Cool violet shift deep down.
  col = lerp3(col, P.rockViolet, smoothstep(-22, -42, y) * 0.42);
  // Mossy ledges on the upper cliffs.
  const moss = smoothstep(0.52, 0.82, n3) * smoothstep(-4, 6, y) * 0.9;
  col = lerp3(col, P.rockMoss, moss);
  const shade = 0.86 + 0.28 * n3;
  return [col[0] * shade, col[1] * shade, col[2] * shade];
}

function buildIsland(rock, wood, canopy) {
  const segs = 68;
  const rings = 22;
  const positions = [];
  const colors = [];
  const indices = [];

  const bottomDepth = (theta) =>
    38.5 + 4.5 * Math.sin(theta * 2.0 + 0.4) + 3.2 * Math.sin(theta * 3.0 + 2.6) + 2.0 * Math.sin(theta * 5.0 + 1.2);
  const cragLobe = (theta) => 0.5 + 0.5 * Math.sin(theta * 3.0 + 1.1) * Math.sin(theta * 2.0 - 0.5);

  for (let j = 0; j <= rings; j++) {
    // v: 0 = top centre → 1 = bottom pole.
    let v = j / rings;
    // More rows in the cliff / underside, fewer across the flat top.
    v = Math.pow(v, 0.82);
    for (let i = 0; i <= segs; i++) {
      const theta = (i / segs) * TAU;
      const rim = rimPoint(theta);
      let rScale;
      let y;
      if (v <= 0.16) {
        // Crown top cap (mostly hidden under the grass mesh).
        const t = v / 0.16;
        rScale = Math.pow(t, 0.72);
        y = 9.6 - 1.25 * t * t;
      } else if (v <= 0.5) {
        // Upper cliff.
        const t = (v - 0.16) / 0.34;
        rScale = 1.0 - 0.10 * t;
        y = 8.35 - 20.0 * t;
      } else if (v <= 0.72) {
        // Inward-curving underside.
        const t = (v - 0.5) / 0.22;
        rScale = 0.90 - 0.24 * t;
        y = -11.65 - 14.0 * t;
      } else {
        // Jagged hanging roots of the island.
        const t = (v - 0.72) / 0.28;
        rScale = 0.66 * Math.pow(1 - t, 0.78);
        const crag = cragLobe(theta);
        y = -25.65 - (bottomDepth(theta) - 25.65) * Math.pow(t, 1.12) - 13.0 * crag * smoothstep(0.05, 0.72, t) * (1 - t * 0.3);
      }

      // Organic radial crags: prominent on cliff and underside, gentle at top.
      const cliffAmt = smoothstep(0.14, 0.3, v) * (1 - smoothstep(0.9, 1.0, v));
      const cragNoise = fbm2(theta * 2.6 + 4.1, v * 7.2 + 1.7, 2, 17) * 0.5 + 0.5;
      const ledges = Math.sin(v * 27.0 + theta * 4.0) * 0.5 + 0.5;
      rScale *= 1 + cliffAmt * (0.17 * (cragNoise - 0.5) + 0.06 * (ledges - 0.5));
      if (v > 0.72) rScale *= 1 + 0.26 * (cragNoise - 0.5);

      const rr = rim.wob;
      const x = rim.x * rScale + (v > 0.16 ? (cragNoise - 0.5) * 4.2 * cliffAmt * Math.sin(theta) : 0);
      const z = rim.z * rScale + (v > 0.16 ? (cragNoise - 0.5) * 4.2 * cliffAmt * Math.cos(theta) : 0);
      // Keep rr factored for readability (rim wobble already in rim.x/z).
      void rr;
      positions.push(x, y, z);
      const c = rockStrata(x, y, z);
      colors.push(c[0], c[1], c[2]);
    }
  }
  for (let j = 0; j < rings; j++) {
    for (let i = 0; i < segs; i++) {
      const a = j * (segs + 1) + i;
      const b = a + 1;
      const c = a + segs + 1;
      const d = c + 1;
      indices.push(a, b, c, b, d, c);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  rock.add(geo, null, (x, y, z) => [0, 0, 0]);
  // Builder.add pushed default white colours; overwrite with the strata data.
  const start = rock.pos.length / 3 - positions.length / 3;
  for (let i = 0; i < colors.length; i++) rock.col[start * 3 + i] = colors[i];
  geo.dispose();

  // Hanging crag chunks under the island (extra jagged silhouette).
  const crags = [
    [-17, -31, 8, 8.5, 13, 7.5, 0.6],
    [14, -28, -11, 6.5, 11, 6, 1.8],
    [2, -38, 6, 5, 10, 5, 2.7],
    [-6, -34, -15, 4.4, 8.5, 4.2, 0.2],
    [28, -22, 6, 4.0, 7.0, 4.0, 3.1],
    [-30, -24, -4, 3.8, 7.5, 3.6, 1.1],
  ];
  for (const [x, y, z, sx, sy, sz, ph] of crags) {
    const g = new THREE.IcosahedronGeometry(1, 1);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const px = pos.getX(i);
      const py = pos.getY(i);
      const pz = pos.getZ(i);
      const d = 0.72 + 0.55 * (fbm2(px * 2.1 + ph, pz * 2.3 + py * 1.7, 2, 53) * 0.5 + 0.5);
      pos.setXYZ(i, px * d, py * d * 0.88, pz * d);
    }
    g.computeVertexNormals();
    rock.add(
      g,
      M(x, y, z, ph, 0.15, 0.1, sx * 0.62, sy * 0.6, sz * 0.62),
      (vx, vy, vz) => rockStrata(vx * 0.6, vy + y * 0.35 - 8, vz * 0.6)
    );
    g.dispose();
  }

  // Hanging roots / vines from the underside.
  const rootSpots = [
    [-24, -22, 10, 22, 3.5, 1.0],
    [-11, -27, 14, 26, -2.5, 0.9],
    [6, -29, 18, 20, 2.0, 0.85],
    [19, -25, 12, 17, 3.0, 0.75],
    [-34, -18, -2, 18, -2.0, 0.8],
    [32, -19, -3, 16, 2.5, 0.7],
    [0, -35, -6, 24, 1.5, 0.95],
    [-19, -30, -9, 21, -3.0, 0.85],
    [11, -33, -12, 18, 2.2, 0.7],
    [24, -28, -16, 14, 1.5, 0.6],
    [-28, -27, 16, 13, -2.0, 0.6],
    [15, -34, 6, 15, -1.5, 0.65],
    [-8, -39, 2, 16, 1.2, 0.7],
    [3, -41, -3, 12, -1.4, 0.55],
  ];
  for (const [x, y, z, len, sway, r] of rootSpots) {
    const dark = [P.woodDark[0] * (0.8 + 0.3 * hash1(x)), P.woodDark[1] * (0.9 + 0.2 * hash1(z)), P.woodDark[2]];
    addStrand(wood, x, y, z, len, sway, r * 0.85, 0.07, (vx, vy) => lerp3(dark, P.rootGreen, smoothstep(y, y - len, vy) * 0.45), 5, 5);
    // Small leafy tuft at the strand end.
    if (len > 14) {
      const ex = x + sway;
      const ez = z;
      addIco(canopy, ex, y - len + 0.6, ez, 0.75 + hash1(x + z) * 0.7, (vx, vy) => lerp3(P.canopyDeep, P.canopyMid, 0.5 + 0.5 * hash1(vx * 3 + vy)), 0, 0, 1.2, 0.85, 1.2);
    }
  }

  // Vines trailing over the grassy rim.
  for (let i = 0; i < 12; i++) {
    const theta = 0.4 + i * 0.52 + (hash1(i * 9.1) - 0.5) * 0.22;
    const rim = rimPoint(theta);
    const x = rim.x * 0.985;
    const z = rim.z * 0.985;
    const len = 5 + hash1(i * 3.7) * 9;
    const col = (vx, vy) => lerp3(P.rootGreen, P.canopyMid, smoothstep(9, 2, vy) * 0.55);
    addStrand(canopy, x, 9.2, z, len, (hash1(i * 5.3) - 0.5) * 1.6, 0.34, 0.07, col, 4, 4);
  }
}

// ---------------------------------------------------------------------------
// Grassy crown, courtyard, gardens
// ---------------------------------------------------------------------------
const TREE_SPOTS = [
  // x, z, scale, hue
  [-33, 12, 1.0, 0.2],
  [-37, -2, 0.86, 0.45],
  [31, 17, 0.92, 0.35],
  [36, 2, 1.02, 0.15],
  [24, -18, 0.88, 0.5],
  [-24, -22, 0.84, 0.3],
  [-9, 23, 0.78, 0.62],
  [16, 25, 0.72, 0.4],
  [-45, 9, 0.72, 0.52],
  [44, 11, 0.68, 0.3],
];
const GARDEN_SPOTS = [
  [-27, 22, 7], [-35, 14, 6], [27, 24, 6], [20, 28, 6], [-19, 27, 7], [-38, 2, 5],
  [6, 13, 5], [21, 11, 5], [17, 23, 5],
];
function buildCrown(grass, stone, canopy, flower, wood) {
  // --- grassy crown: irregular ellipse, gently domed, overhanging the rim ---
  const ringR = 13;
  const segs = 72;
  const positions = [];
  const colors = [];
  const indices = [];
  for (let j = 0; j <= ringR; j++) {
    const v = j / ringR; // 0 centre → 1 edge
    for (let i = 0; i <= segs; i++) {
      const theta = (i / segs) * TAU;
      const s = Math.sin(theta);
      const c = Math.cos(theta);
      const wob = 1 + 0.06 * Math.sin(theta * 3 + 1.4) + 0.04 * Math.sin(theta * 5 + 0.2) + 0.025 * Math.sin(theta * 9 + 2.2);
      // Edge overhangs the rock rim slightly (rx-2.5) and droops over it.
      const edgeRx = (DIM.rx - 2.0) * wob;
      const edgeRz = (DIM.rz - 2.0) * wob;
      const x = edgeRx * s * Math.pow(v, 0.86);
      const z = edgeRz * c * Math.pow(v, 0.86);
      const bump = fbm2(x * 0.09 + 3.0, z * 0.09 - 2.0, 2, 71) * 0.55;
      let y = DIM.topY + 0.9 * (1 - v * v) + bump * smoothstep(0.1, 0.7, v);
      // Droop at the very edge to hug the rock rim.
      y -= 2.6 * smoothstep(0.82, 1.0, v);
      positions.push(x, y, z);

      const gN = fbm2(x * 0.07 - 4.0, z * 0.07 + 9.0, 2, 33) * 0.5 + 0.5;
      const gN2 = fbm2(x * 0.2 + 8.0, z * 0.2 - 3.0, 2, 57) * 0.5 + 0.5;
      let col = lerp3(P.grassDeep, P.grassLush, smoothstep(0.2, 0.8, gN));
      col = lerp3(col, P.grassGold, smoothstep(0.42, 0.86, gN2) * 0.55);
      // Trodden earth ring around the keep/courtyard.
      const dc = Math.hypot(x - 0.5, (z + 4) * 1.1);
      const trod = 1 - smoothstep(10, 17, dc);
      col = lerp3(col, [0.40, 0.33, 0.18], trod * 0.42);
      const edge = smoothstep(0.84, 1.0, v);
      col = lerp3(col, lerp3(P.grassLush, P.grassDeep, 0.3), edge * 0.38);
      colors.push(col[0], col[1], col[2]);
    }
  }
  for (let j = 0; j < ringR; j++) {
    for (let i = 0; i < segs; i++) {
      const a = j * (segs + 1) + i;
      const b = a + 1;
      const c = a + segs + 1;
      const d = c + 1;
      indices.push(a, b, c, b, d, c);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  // Add to builder then override colour data (Builder copies geometry attributes).
  const start = grass.vertexCount;
  grass.add(geo, null, (x, y, z) => [0, 0, 0]);
  for (let i = 0; i < colors.length; i++) grass.col[start * 3 + i] = colors[i];
  geo.dispose();

  // Lush grass fringe / moss skirt spilling over the rim of the cliff.
  {
    const fSegs = 68;
    const rows = 4;
    const fpos = [];
    const fcol = [];
    const fidx = [];
    for (let r = 0; r <= rows; r++) {
      const t = r / rows; // 0 at crown edge → 1 hanging down the cliff
      for (let i = 0; i <= fSegs; i++) {
        const theta = (i / fSegs) * TAU;
        const p = rimPoint(theta);
        const wob2 = 1 + 0.025 * Math.sin(theta * 11 + 1.3) * t;
        const scale = 1.008 + 0.05 * Math.sin(Math.PI * Math.min(1, t * 1.3)) - 0.035 * t;
        const x = p.x * scale * wob2;
        const z = p.z * scale * wob2;
        const n = fbm2(theta * 4.5 + 2.0, t * 3.0 + 1.0, 2, 61) * 0.5 + 0.5;
        const y = 8.8 - 4.4 * Math.pow(t, 1.35) - 1.1 * n * t;
        fpos.push(x, y, z);
        const gn = fbm2(x * 0.16 + 1.0, z * 0.16 + 5.0, 2, 19) * 0.5 + 0.5;
        let c = lerp3(P.grassDeep, P.grassLush, smoothstep(0.1, 0.75, gn) * (1 - t * 0.3) * 0.85 + 0.15);
        c = lerp3(c, P.rockMoss, smoothstep(0.6, 0.98, t) * 0.45 + n * 0.12);
        c = lerp3(c, P.grassGold, smoothstep(0.62, 0.9, n) * (1 - t) * 0.35);
        fcol.push(c[0], c[1], c[2]);
      }
    }
    for (let r = 0; r < rows; r++) {
      for (let i = 0; i < fSegs; i++) {
        const a = r * (fSegs + 1) + i;
        const b = a + 1;
        const c = a + fSegs + 1;
        const d = c + 1;
        fidx.push(a, b, c, b, d, c);
      }
    }
    const fg = new THREE.BufferGeometry();
    fg.setAttribute('position', new THREE.Float32BufferAttribute(fpos, 3));
    fg.setAttribute('color', new THREE.Float32BufferAttribute(fcol, 3));
    fg.setIndex(fidx);
    fg.computeVertexNormals();
    const fstart = grass.vertexCount;
    grass.add(fg, null, (x, y, z) => [0, 0, 0]);
    for (let i = 0; i < fcol.length; i++) grass.col[fstart * 3 + i] = fcol[i];
    fg.dispose();
  }

  // --- paved courtyard terrace in front of the keep ---
  {
    const cg = new THREE.CylinderGeometry(1, 1, 0.5, 28, 1, false);
    const stonePave = (x, y, z) => {
      const n = fbm2(x * 0.35 + 2.0, z * 0.35 - 5.0, 2, 87) * 0.5 + 0.5;
      const c = lerp3([0.52, 0.46, 0.35], [0.68, 0.6, 0.45], n);
      return c;
    };
    stone.add(cg, M(2.8, 10.25, 5.2, 0, 0, 0, 18.0, 1, 13.8), stonePave);
    cg.dispose();
    // steps down to the gardens at the front
    for (let k = 0; k < 4; k++) {
      addBox(stone, 0.8, 9.15 + k * 0.3, 18.3 + k * 0.62, 12.5 - k * 1.3, 0.42, 1.3, (x, y, z) => lerp3([0.6, 0.53, 0.4], [0.74, 0.66, 0.5], hash1(x * 3 + z)));
    }
    // low curved garden walls flanking the steps
    for (const side of [-1, 1]) {
      for (let k = 0; k < 3; k++) {
        const x = 0.8 + side * (8.2 + k * 2.2);
        const z = 20.2 - k * 1.4;
        addBox(stone, x, 9.7, z, 2.5, 1.0 + k * 0.15, 0.8, (vx, vy, vz) => lerp3([0.58, 0.5, 0.38], [0.72, 0.64, 0.48], hash1(vx * 2 + vz)), 0.35 * side);
      }
    }
  }

  // --- garden flower clusters ---
  for (const [gx, gz, gr] of GARDEN_SPOTS) {
    const count = Math.round(gr * 2.6);
    for (let i = 0; i < count; i++) {
      const a = hash1(gx * 3.1 + i * 7.3) * TAU;
      const r = Math.sqrt(hash1(gz * 2.7 + i * 5.9)) * gr;
      const x = clamp(gx + Math.cos(a) * r, -46, 46);
      const z = clamp(gz + Math.sin(a) * r * 0.85, -28, 30);
      // Keep off the main terrace / great tree / gatehouse.
      if (Math.hypot(x - 2.8, z - 5.2) < 18.5) continue;
      if (Math.hypot(x - 14.2, z - 6.2) < 4.0) continue;
      if (Math.abs(x - 0.8) < 6.5 && Math.abs(z - 18.8) < 4.5) continue;
      const y = 10.2 + 0.9 * (1 - Math.min(1, (x * x) / (52 * 52) + (z * z) / (44 * 44))) - 0.2;
      const palette = [P.flowerYellow, P.flowerWhite, P.flowerOrange, P.flowerPink, P.flowerViolet];
      const col = palette[Math.floor(hash1(i * 3.7 + gx) * palette.length) % palette.length];
      const rr = 0.32 + hash1(i * 1.9 + gz) * 0.34;
      addIco(flower, x, y + rr * 0.6, z, rr, () => col, 0, hash1(i) * 3, 1.15, 0.8, 1.15);
      // tiny green bush under some
      if (i % 3 === 0) addIco(canopy, x, y - 0.2, z, rr * 2.1, () => lerp3(P.canopyDeep, P.canopyMid, 0.6), 0, 0, 1.2, 0.55, 1.2);
    }
  }

  // --- small garden trees ---
  for (const [tx, tz, sc, hue] of TREE_SPOTS) {
    addTree(canopy, wood, tx, tz, sc, hue);
  }
}

function addTree(canopy, wood, x, z, scale = 1, hue = 0.3) {
  const baseY = DIM.topY + 0.15;
  const h = 5.4 * scale;
  const lean = (hash1(x * 2.3 + z) - 0.5) * 0.7;
  addTube(wood, [x, baseY - 0.6, z], [x + lean * 0.5, baseY + h, z + 0.2], 0.52 * scale, 0.26 * scale, 6, (vx, vy) => lerp3(P.woodDark, P.wood, smoothstep(baseY, baseY + h, vy)));
  const cy = baseY + h + 1.6 * scale;
  const blobs = [
    [0, 0, 0, 3.3],
    [1.9, -0.7, 0.8, 2.5],
    [-1.9, -0.5, 0.6, 2.5],
    [0.4, 1.5, -0.5, 2.3],
    [-0.5, -0.3, 1.9, 2.1],
    [0.3, -0.2, -1.9, 2.1],
  ];
  for (let i = 0; i < blobs.length; i++) {
    const [bx, by, bz, br] = blobs[i];
    const r = br * scale;
    const bxw = x + lean * 0.6 + bx * scale;
    const bxx = bxw;
    const byy = cy + by * scale;
    const bzz = z + bz * scale;
    addIco(
      canopy,
      bxx,
      byy,
      bzz,
      r,
      (vx, vy, vz) => {
        const t = clamp((vy - (byy - r)) / (2 * r), 0, 1);
        const n = hash1(vx * 1.7 + vy * 2.3 + vz * 0.9);
        let c = lerp3(P.canopyDeep, P.canopyMid, smoothstep(0.08, 0.62, t + (n - 0.5) * 0.35));
        c = lerp3(c, P.canopyBright, smoothstep(0.45, 0.95, t + (n - 0.5) * 0.25) * 0.8);
        if (hue > 0.4) c = lerp3(c, P.canopyGold, smoothstep(0.55, 0.95, t + (n - 0.5) * 0.3) * 0.5);
        return c;
      },
      1,
      hash1(i * 3.3 + x) * 3,
      1.08,
      0.88,
      1.08
    );
  }
}

// ---------------------------------------------------------------------------
// The great luminous tree
// ---------------------------------------------------------------------------
function buildGreatTree(canopy, wood, flower, window, x = 14.2, z = 6.2) {
  const baseY = DIM.topY + 0.1;
  const topY = 26.0;
  // Gnarled trunk: overlapping tapered segments leaning slightly toward the keep.
  const spine = [
    [x - 0.5, baseY - 1.2, z + 0.4],
    [x - 0.2, baseY + 4.5, z + 0.1],
    [x + 0.3, baseY + 9.5, z - 0.2],
    [x - 0.1, baseY + 13.5, z + 0.2],
    [x - 0.8, topY, z - 0.1],
  ];
  const radii = [2.7, 2.2, 1.8, 1.4, 0.85];
  for (let i = 0; i < spine.length - 1; i++) {
    addTube(wood, spine[i], spine[i + 1], radii[i], radii[i + 1], 9, (vx, vy, vz) => {
      const n = hash1(vx * 2.1 + vy * 1.3 + vz * 1.7);
      return lerp3(P.woodDark, [0.31, 0.19, 0.085], 0.35 + 0.55 * n);
    });
  }
  // Root buttresses spreading across the garden.
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * TAU + 0.35;
    const len = 5.8 + hash1(i * 3.1) * 3.4;
    const p1 = [x + Math.cos(a) * len, baseY - 0.2, z + Math.sin(a) * len * 0.85];
    addTube(
      wood,
      [x + Math.cos(a) * 1.0, baseY + 2.3, z + Math.sin(a) * 1.0],
      [p1[0], baseY - 0.7, p1[2]],
      1.2,
      0.32,
      7,
      (vx, vy) => lerp3([0.25, 0.155, 0.075], P.woodDark, smoothstep(baseY + 1, baseY - 0.8, vy))
    );
  }
  // Main boughs reaching out to the canopy.
  const boughs = [
    [-6.0, 29.5, -1.5],
    [-1.5, 32.5, 4.0],
    [6.0, 30.0, 1.0],
    [2.5, 33.5, -5.5],
    [1.0, 28.5, 7.0],
    [-7.5, 27.0, 3.0],
    [7.5, 27.5, 5.0],
  ];
  for (const [bx, by, bz] of boughs) {
    addTube(wood, [x - 0.4, topY - 2.2, z], [x + bx * 0.88, by - 0.6, z + bz * 0.88], 0.86, 0.28, 7, (vx, vy) => lerp3(P.woodDark, [0.28, 0.175, 0.08], 0.45));
  }
  // Lush luminous canopy: big overlapping billows, warm gold on top.
  // (dx, y, dz, r) relative to the trunk base.
  const blobs = [
    [0.0, 32.0, 0.0, 7.6],
    [-6.2, 29.6, -0.8, 5.6],
    [5.8, 30.4, 0.8, 5.8],
    [-1.6, 35.0, -2.6, 5.6],
    [3.0, 33.6, 4.2, 5.5],
    [-8.8, 27.2, 2.0, 4.6],
    [9.2, 27.4, -1.0, 4.6],
    [4.6, 26.4, 6.2, 4.8],
    [-3.6, 26.2, 5.6, 4.4],
    [0.6, 36.6, 1.6, 4.4],
    [2.6, 30.4, -5.2, 4.4],
    [-7.6, 31.6, -3.2, 3.8],
    [8.6, 32.2, 3.2, 3.8],
    [-1.6, 28.6, -5.6, 4.0],
    [-10.2, 29.4, -1.0, 3.4],
    [10.6, 29.6, 1.6, 3.2],
  ];
  for (let i = 0; i < blobs.length; i++) {
    const [dx, by0, dz, r0] = blobs[i];
    const by = by0 - 0.8;
    const r = r0 * 0.9;
    const bx = x + dx * 0.9;
    const bz = z + dz * 0.9;
    addIco(
      canopy,
      bx,
      by,
      bz,
      r,
      (vx, vy, vz) => {
        const t = clamp((vy - (by - r)) / (2 * r), 0, 1);
        const n = hash1(vx * 1.3 + vy * 2.7 + vz * 1.1);
        let c = lerp3(P.canopyDeep, P.canopyMid, smoothstep(0.05, 0.5, t + (n - 0.5) * 0.35));
        c = lerp3(c, P.canopyBright, smoothstep(0.35, 0.86, t + (n - 0.5) * 0.3) * 0.9);
        c = lerp3(c, P.canopyGold, smoothstep(0.66, 1.0, t + (n - 0.5) * 0.3) * 0.72);
        return c;
      },
      1,
      hash1(i * 2.7 + 1.3) * TAU,
      1.08,
      0.86,
      1.08
    );
  }
  // Golden lantern-blossoms glowing among the leaves.
  for (let i = 0; i < 18; i++) {
    const a = hash1(i * 4.1 + 2.2) * TAU;
    const rr = 2.2 + hash1(i * 7.3 + 5.5) * 10.8;
    const bx = x + Math.cos(a) * rr * 1.12;
    const bz = z + Math.sin(a) * rr * 0.92;
    const by = 26.5 + hash1(i * 2.9 + 9.1) * 10.0;
    const rad = 0.44 + hash1(i * 6.7) * 0.52;
    addSphere(window, bx, by, bz, rad, () => [2.3, 1.4, 0.46], 8, 6);
  }
  void flower;
}

// ---------------------------------------------------------------------------
// Castle architecture
// ---------------------------------------------------------------------------
function stoneColor(base = 0.5, warm = 0.2) {
  return (x, y, z) => {
    const n = fbm2(x * 0.17 + 2.0, y * 0.33 + z * 0.15, 2, 41) * 0.5 + 0.5;
    const band = Math.sin(y * 1.15 + 0.7 + Math.sin(x * 0.2) * 0.8) * 0.5 + 0.5;
    let c = lerp3(P.stoneMid, P.stoneLight, 0.35 + 0.55 * n + 0.2 * band);
    c = lerp3(c, P.stoneWarm, warm * (0.35 + 0.65 * band));
    // Weathering: darker streaks near the base.
    c = lerp3(c, P.stoneShade, smoothstep(12, 10, y) * 0.35);
    const grime = smoothstep(0.68, 0.88, fbm2(x * 0.4 + 7.0, y * 0.5 + z * 0.3, 2, 73) * 0.5 + 0.5);
    c = lerp3(c, P.stoneShade, grime * 0.22 * base);
    return c;
  };
}

function roofColor(stops, r, h) {
  return (x, y, z) => {
    const t = clamp((y - 0) / Math.max(h, 0.01), 0, 1);
    const n = fbm2(x * 0.33 + 5.0, z * 0.33 + y * 0.22, 2, 23) * 0.5 + 0.5;
    let c = lerp3(stops[0], stops[1], smoothstep(0.02, 0.42, t));
    c = lerp3(c, stops[2], smoothstep(0.42, 0.88, t));
    // subtle tile sheen variation
    c = scale3(c, 0.86 + 0.3 * n);
    return c;
  };
}

function addArchWindow(window, x, y, z, w, h, ry = 0, bright = 1.0) {
  // Rounded-top window, fan geometry facing +Z, origin bottom-centre.
  const r = w / 2;
  const straight = Math.max(0.01, h - r);
  const rim = [];
  rim.push([-r, 0]);
  rim.push([r, 0]);
  for (let i = 0; i <= 6; i++) {
    const a = (i / 6) * Math.PI;
    rim.push([Math.cos(a) * r, straight + Math.sin(a) * r]);
  }
  const cy = straight * 0.52;
  const base = window.vertexCount;
  const push = (px, py, c) => {
    window.pos.push(px, py, 0);
    window.nor.push(0, 0, 1);
    window.col.push(c[0] * bright, c[1] * bright, c[2] * bright);
    window.uv.push(0, 0);
  };
  const core = [2.7, 1.55, 0.52];
  const edge = [1.25, 0.46, 0.10];
  const mat = M(x, y, z, ry);
  const v = new THREE.Vector3();
  const pushT = (px, py, c) => {
    v.set(px, py, 0).applyMatrix4(mat);
    push(v.x, v.y, c);
  };
  pushT(0, cy, core);
  for (let i = 0; i < rim.length; i++) {
    const p = rim[i];
    const t = clamp(Math.abs(p[0]) / r, 0, 1);
    pushT(p[0], p[1], lerp3(core, edge, Math.pow(t, 1.4) * 0.8 + 0.2 * (p[1] < 1 ? 0.4 : 0)));
  }
  for (let i = 0; i < rim.length - 1; i++) {
    window.idx.push(base, base + 1 + i, base + 2 + i);
  }
  // Close bottom triangle fan edge (centre is at cy; bottom corners included in rim).
  window.idx.push(base, base + 1 + rim.length - 1, base + 1);
  window.hasNor = true;
}

function addCrenels(b, cx, cz, yBase, radius, count, colorFn, mw = 1.25, mh = 1.45, md = 0.72, phase = 0) {
  for (let i = 0; i < count; i++) {
    const a = phase + (i / count) * TAU;
    const x = cx + Math.sin(a) * radius;
    const z = cz + Math.cos(a) * radius;
    addBox(b, x, yBase, z, mw, mh, md, colorFn, a);
  }
}

function addRoof(roof, gold, x, z, yBase, r, h, segs, stops, finialH = 2.6) {
  // Bell-cast conical spire with flared eave.
  const pts = [
    new THREE.Vector2(r * 1.16, 0.0),
    new THREE.Vector2(r * 1.02, h * 0.055),
    new THREE.Vector2(r * 0.80, h * 0.24),
    new THREE.Vector2(r * 0.58, h * 0.46),
    new THREE.Vector2(r * 0.38, h * 0.68),
    new THREE.Vector2(r * 0.19, h * 0.87),
    new THREE.Vector2(r * 0.045, h * 0.985),
    new THREE.Vector2(0.0, h),
  ];
  const g = new THREE.LatheGeometry(pts, segs);
  roof.add(g, M(x, yBase, z), roofColor(stops, r, h));
  g.dispose();
  // Gold eave ring.
  const ring = new THREE.TorusGeometry(r * 1.12, Math.max(0.13, r * 0.045), 6, Math.max(12, segs));
  gold.add(ring, M(x, yBase + 0.16, z, 0, Math.PI / 2, 0), (vx, vy, vz) => lerp3(P.goldDeep, P.gold, 0.45 + 0.55 * hash1(vx * 2.1 + vy * 3.3)));
  ring.dispose();
  // Finial: ball + spike + tiny crescent/ring.
  const topY = yBase + h;
  addSphere(gold, x, topY + 0.22, z, Math.max(0.32, r * 0.13), (vx, vy, vz) => lerp3(P.gold, [1.55, 1.2, 0.55], 0.4 + 0.4 * smoothstep(topY, topY + 1, vy)), 10, 8);
  addCone(gold, x, z, topY + 0.3, Math.max(0.14, r * 0.055), finialH, 7, (vx, vy) => lerp3(P.gold, [1.5, 1.15, 0.5], 0.5));
  const rr = new THREE.TorusGeometry(Math.max(0.24, r * 0.1), Math.max(0.045, r * 0.022), 5, 12);
  gold.add(rr, M(x, topY + finialH * 0.62, z, 0, 0.3, 0.1), () => lerp3(P.gold, [1.6, 1.25, 0.58], 0.6));
  rr.dispose();
}

function addTower(stone, roof, gold, window, x, z, r, stoneH, roofH, opts = {}) {
  const baseY = opts.baseY ?? DIM.topY;
  const segs = opts.segs ?? 20;
  const stops = opts.roofStops || [P.roofCobalt, P.roofMid, P.roofTip];
  const finialH = opts.finialH ?? 2.6;
  const col = stoneColor(opts.weather ?? 0.5, opts.warm ?? 0.22);

  // Foundation plinth (slightly wider, tapering into the grass).
  addCyl(stone, x, z, baseY - 1.4, r * 1.28, r * 1.06, 3.2, segs, col);
  // Shaft (gentle taper).
  addCyl(stone, x, z, baseY + 1.6, r * 1.04, r * 0.9, stoneH - 1.6, segs, col);
  // Stone bands (decorative string courses).
  const bandCount = Math.max(2, Math.round(stoneH / 7.5));
  for (let i = 1; i <= bandCount; i++) {
    const by = baseY + (stoneH * i) / (bandCount + 0.35);
    const br = r * (1.04 - 0.14 * (by - baseY) / stoneH) + 0.22;
    const bg = new THREE.CylinderGeometry(br, br, 0.62, segs, 1, false);
    stone.add(bg, M(x, by, z), (vx, vy, vz) => lerp3(P.stoneWarm, P.stoneRose, 0.25 + 0.35 * hash1(vx * 2 + vz * 3)));
    bg.dispose();
  }

  // Parapet + crenellations.
  const topR = r * 0.9;
  const topY = baseY + stoneH;
  const par = new THREE.CylinderGeometry(topR + 0.72, topR + 0.38, 1.7, segs, 1, true);
  stone.add(par, M(x, topY + 0.3, z), col);
  par.dispose();
  const crenCount = Math.max(8, Math.round((TAU * (topR + 0.5)) / 2.25));
  addCrenels(stone, x, z, topY + 1.15, topR + 0.6, crenCount, col, 1.15, 1.35, 0.68, opts.crenPhase || 0);

  // Conical roof, slightly inset inside the parapet.
  addRoof(roof, gold, x, z, topY + 0.7, topR * 0.98, roofH, opts.roofSegs ?? 18, stops, finialH);

  // Windows: rows of glowing arched windows around the front and sides.
  const rows = opts.windowRows ?? Math.max(1, Math.round(stoneH / 7));
  const wCount = opts.windowCount ?? Math.max(3, Math.round(r * 1.2));
  for (let row = 0; row < rows; row++) {
    let wy = baseY + 4.8 + ((stoneH - 8.2) * row) / Math.max(1, rows - 1 || 1);
    if (stoneH < 12 && rows === 1) wy = baseY + stoneH * 0.56;
    const rr = lerp(r * 1.04, r * 0.9, (wy - baseY) / stoneH) + 0.1;
    const phase = (opts.windowPhase ?? 0) + row * 0.16;
    for (let k = 0; k < wCount; k++) {
      const spread = opts.windowSpread ?? 2.0;
      const a = phase + (k / Math.max(1, wCount - 1) - 0.5) * spread;
      if (Math.abs(a) > 2.7) continue;
      // Skip windows on the sun-facing right side occasionally (variation).
      const wx = x + Math.sin(a) * rr;
      const wz = z + Math.cos(a) * rr;
      addArchWindow(window, wx, wy, wz, opts.winW ?? 1.85, opts.winH ?? 3.8, a, opts.winBright ?? 1.0);
    }
  }
}

function addWall(stone, x1, z1, x2, z2, baseY, h, thick, opts = {}) {
  const dx = x2 - x1;
  const dz = z2 - z1;
  const len = Math.hypot(dx, dz);
  if (len < 0.5) return;
  const ry = Math.atan2(dx, dz); // local +Z along wall → box depth along wall
  const cx = (x1 + x2) / 2;
  const cz = (z1 + z2) / 2;
  const col = stoneColor(opts.weather ?? 0.42, opts.warm ?? 0.24);
  addBox(stone, cx, baseY, cz, thick, h, len, col, ry);
  // Wall walk + crenellations.
  addBox(stone, cx, baseY + h, cz, thick + 0.5, 0.55, len, (vx, vy, vz) => lerp3(P.stoneMid, P.stoneWarm, 0.45), ry);
  const n = Math.max(2, Math.round(len / 2.35));
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n - 0.5;
    const px = cx + Math.sin(ry) * len * t;
    const pz = cz + Math.cos(ry) * len * t;
    // Two rows: outer (+thickness) and inner? one outer row is enough.
    addBox(stone, px + Math.sin(ry) * 0, baseY + h + 0.55, pz + Math.cos(ry) * 0, thick + 0.32, 1.15, 1.1, col, ry);
  }
  // Small warm windows along the outer face of the wall (facing away from the
  // island centre, where the viewer actually sees them).
  const wn = Math.max(1, Math.floor(len / 6.5));
  const ol = Math.hypot(cx, cz) || 1;
  const ox = cx / ol;
  const oz = cz / ol;
  const ryW = Math.atan2(ox, oz);
  for (let i = 0; i < wn; i++) {
    if (opts.windows === false) break;
    const t = (i + 0.5) / wn - 0.5;
    const px = cx + Math.sin(ry) * len * t + ox * (thick * 0.5 + 0.05);
    const pz = cz + Math.cos(ry) * len * t + oz * (thick * 0.5 + 0.05);
    addArchWindow(opts.window, px, baseY + h * 0.52, pz, 0.95, 1.9, ryW, 0.9);
  }
}

function buildCastle(stone, roof, gold, window, wood, flower) {
  const bY = DIM.topY;
  const KX = 0.2;
  const KZ = -8.6;

  // ---------------- Main keep (dominant central spire) ----------------
  {
    const kx = KX;
    const kz = KZ;
    const col = stoneColor(0.62, 0.2);
    // Wide battered base tier.
    addCyl(stone, kx, kz, bY - 1.8, 10.2, 8.8, 8.8, 26, col);
    const pl = new THREE.CylinderGeometry(9.3, 9.9, 1.3, 26, 1, false);
    stone.add(pl, M(kx, bY + 0.55, kz), (vx, vy, vz) => lerp3(P.stoneWarm, P.stoneRose, 0.4));
    pl.dispose();
    // Main shaft.
    addCyl(stone, kx, kz, bY + 6.9, 7.7, 6.9, 13.4, 26, col);
    // Tier ring with corbels.
    const ring1 = new THREE.CylinderGeometry(7.95, 7.2, 1.6, 26, 1, false);
    stone.add(ring1, M(kx, bY + 20.4, kz), (vx, vy, vz) => lerp3(P.stoneLight, P.stoneWarm, 0.5));
    ring1.dispose();
    // Upper tier.
    addCyl(stone, kx, kz, bY + 21.0, 6.4, 5.8, 8.0, 26, col);
    // Parapet + crenellations.
    const kTop = bY + 28.9;
    const par = new THREE.CylinderGeometry(6.9, 6.45, 1.9, 26, 1, true);
    stone.add(par, M(kx, kTop + 0.4, kz), col);
    par.dispose();
    addCrenels(stone, kx, kz, kTop + 1.25, 6.76, 20, col, 1.35, 1.55, 0.74, 0.08);

    // Balcony ring at the tier junction.
    const balc = new THREE.CylinderGeometry(8.15, 7.7, 0.6, 26, 1, false);
    stone.add(balc, M(kx, bY + 20.0, kz), (vx, vy, vz) => lerp3(P.stoneWarm, P.stoneLight, 0.5));
    balc.dispose();
    addCrenels(stone, kx, kz, bY + 20.3, 8.0, 17, (vx, vy, vz) => lerp3(P.stoneWarm, P.stoneRose, 0.3), 0.98, 0.98, 0.56, 0.2);

    // Grand spire roof (top ≈ 53.2 local → anchor + 53.2 ≈ pathY + 114).
    const roofBaseY = kTop + 0.8;
    const roofH = 10.0;
    addRoof(roof, gold, kx, kz, roofBaseY, 5.15, roofH, 26, [P.roofCobalt, P.roofMid, P.roofTip], 3.3);
    for (const [fy, fr] of [[0.30, 0.86], [0.55, 0.58], [0.76, 0.34]]) {
      const tg = new THREE.TorusGeometry(fr, 0.14, 6, 16);
      gold.add(tg, M(kx, roofBaseY + roofH * fy, kz, 0, Math.PI / 2, 0), () => lerp3(P.gold, [1.6, 1.25, 0.55], 0.6));
      tg.dispose();
    }

    // Glowing windows on the keep front and flanks.
    for (const [wy, wr, n, spread, ww, wh] of [
      [bY + 5.3, 9.0, 5, 2.05, 2.0, 4.3],
      [bY + 11.6, 7.62, 5, 2.0, 2.0, 4.3],
      [bY + 24.9, 6.28, 3, 1.45, 1.8, 3.9],
    ]) {
      for (let k = 0; k < n; k++) {
        const a = (k / (n - 1) - 0.5) * spread;
        addArchWindow(window, kx + Math.sin(a) * wr, wy, kz + Math.cos(a) * wr, ww, wh, a, 1.18);
      }
    }
    // Grand rose window above the entrance.
    {
      const wy = bY + 17.8;
      const wz = kz + 7.18;
      const rg = new THREE.CircleGeometry(2.45, 22);
      window.add(rg, M(kx, wy, wz + 0.08, 0), (vx, vy, vz) => {
        const d = Math.hypot(vx - kx, vy - wy) / 2.45;
        return lerp3([2.9, 1.85, 0.66], [1.35, 0.5, 0.12], d * d);
      });
      rg.dispose();
      const gr = new THREE.TorusGeometry(2.58, 0.23, 7, 26);
      gold.add(gr, M(kx, wy, wz + 0.2), () => P.gold);
      gr.dispose();
      const gr2 = new THREE.TorusGeometry(1.05, 0.13, 6, 18);
      gold.add(gr2, M(kx, wy, wz + 0.22), () => P.goldDeep);
      gr2.dispose();
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * TAU;
        addBox(gold, kx + Math.cos(a) * 1.25, wy + Math.sin(a) * 1.25 - 0.55, wz + 0.2, 0.17, 1.1, 0.17, () => P.gold, 0, 0, a);
      }
      addSphere(gold, kx, wy, wz + 0.27, 0.46, () => P.gold, 8, 6);
      // Flanking lancet windows.
      for (const s of [-1, 1]) {
        const a = s * 1.05;
        addArchWindow(window, kx + Math.sin(a) * 7.28, bY + 16.4, kz + Math.cos(a) * 7.28, 1.6, 3.5, a, 1.0);
      }
    }

    // Arched great door + steps at the keep's foot (facing the courtyard).
    {
      const dz = kz + 9.12;
      addArchWindow(window, kx, bY + 1.4, dz, 3.3, 5.7, 0, 0.72);
      for (const s of [-1, 1]) {
        addBox(stone, kx + s * 2.05, bY + 0.8, dz - 0.14, 0.85, 5.9, 1.0, stoneColor(0.5, 0.25));
      }
      addBox(stone, kx, bY + 6.5, dz - 0.12, 5.1, 0.9, 1.05, stoneColor(0.5, 0.25));
      for (let k = 0; k < 4; k++) {
        addBox(stone, kx, bY + 0.15 - k * 0.2, dz + 1.1 + k * 0.72, 5.8 + k * 0.75, 0.34, 1.15, (vx, vy, vz) => lerp3(P.stoneMid, P.stoneWarm, 0.45 + 0.2 * hash1(vx * 2 + vz)));
      }
    }
  }

  // ---------------- Clustered towers of varied heights ----------------
  // Front-left tower.
  addTower(stone, roof, gold, window, -19.5, 1.2, 4.4, 17.5, 9.6, {
    baseY: bY, warm: 0.26, windowRows: 3, windowCount: 4, windowPhase: 0.05,
    roofStops: [P.roofCobalt, P.roofMid, P.roofTip], finialH: 3.0,
  });
  // Front-right tower (broad, sunlit flank).
  addTower(stone, roof, gold, window, 20.8, -2.2, 4.7, 18.5, 9.8, {
    baseY: bY, warm: 0.34, windowRows: 3, windowCount: 4, windowPhase: -0.05,
    roofStops: [P.roofTeal, P.roofMid, P.roofTip], finialH: 3.1,
  });
  // Far-right slender watchtower (catches the low sun).
  addTower(stone, roof, gold, window, 27.6, -9.4, 3.15, 23.5, 8.8, {
    baseY: bY, warm: 0.32, windowRows: 4, windowCount: 3, windowPhase: 0.0,
    roofStops: [P.roofCobalt, P.roofMid, P.roofTip], finialH: 2.8,
  });
  // Far-left slender tower.
  addTower(stone, roof, gold, window, -28.5, -9.8, 3.35, 20.5, 9.2, {
    baseY: bY, warm: 0.2, windowRows: 4, windowCount: 3,
    roofStops: [P.roofIndigo, P.roofMid, P.roofTip], finialH: 2.8,
  });
  // Rear towers (silhouette depth).
  addTower(stone, roof, gold, window, 15.2, -17.8, 3.8, 16.0, 9.4, {
    baseY: bY, warm: 0.32, windowRows: 2, windowCount: 3,
    roofStops: [P.roofCobalt, P.roofMid, P.roofTip], finialH: 2.6,
  });
  addTower(stone, roof, gold, window, -14.5, -19.2, 3.6, 13.5, 8.8, {
    baseY: bY, warm: 0.18, windowRows: 2, windowCount: 3,
    roofStops: [P.roofIndigo, P.roofMid, P.roofTip], finialH: 2.6,
  });
  // Attached side turret on the keep (left) for a clustered silhouette.
  addTower(stone, roof, gold, window, -10.6, -9.6, 2.95, 20.0, 7.8, {
    baseY: bY, warm: 0.22, windowRows: 3, windowCount: 2,
    roofStops: [P.roofTeal, P.roofMid, P.roofTip], finialH: 2.4,
  });
  // Small front turret left of the keep.
  addTower(stone, roof, gold, window, -6.4, 1.0, 2.55, 15.0, 7.0, {
    baseY: bY, warm: 0.28, windowRows: 2, windowCount: 2,
    roofStops: [P.roofCobalt, P.roofMid, P.roofTip], finialH: 2.2,
  });

  // ---------------- Gatehouse + curtain walls ----------------
  {
    const gx = 0.8;
    const gz = 18.8;
    const gcol = stoneColor(0.58, 0.3);
    addBox(stone, gx, bY - 0.5, gz, 9.8, 8.6, 4.4, gcol);
    addBox(stone, gx, bY + 8.1, gz, 10.6, 0.6, 5.0, (vx, vy, vz) => lerp3(P.stoneWarm, P.stoneLight, 0.55));
    for (let i = 0; i < 5; i++) {
      addBox(stone, gx - 4.2 + i * 2.1, bY + 8.7, gz + 2.15, 1.15, 1.3, 0.7, gcol);
      addBox(stone, gx - 4.2 + i * 2.1, bY + 8.7, gz - 2.15, 1.15, 1.3, 0.7, gcol);
    }
    addArchWindow(window, gx, bY + 0.3, gz + 2.24, 3.4, 5.5, 0, 0.62);
    for (let i = 0; i < 7; i++) {
      const a = (i / 6) * Math.PI;
      addBox(stone, gx + Math.cos(a) * 2.3, bY + 3.45 + Math.sin(a) * 2.4 - 0.35, gz + 2.32, 0.88, 0.9, 0.8, (vx, vy) => lerp3(P.stoneWarm, P.stoneLight, 0.5), 0, 0, a - Math.PI / 2);
    }
    for (const s of [-1, 1]) addBox(stone, gx + s * 2.35, bY, gz + 2.32, 0.92, 3.7, 0.8, (vx, vy) => lerp3(P.stoneWarm, P.stoneLight, 0.5));
    for (const s of [-1, 1]) {
      addSphere(window, gx + s * 3.45, bY + 4.7, gz + 2.5, 0.46, () => [2.5, 1.45, 0.46], 8, 6);
      addCone(gold, gx + s * 3.45, gz + 2.5, bY + 5.15, 0.45, 0.62, 6, () => P.goldDeep);
    }
    // Flanking gate turrets.
    addTower(stone, roof, gold, window, -4.8, 18.9, 2.3, 11.5, 6.4, {
      baseY: bY, warm: 0.32, windowRows: 2, windowCount: 2, windowSpread: 1.4,
      roofStops: [P.roofTeal, P.roofMid, P.roofTip], finialH: 2.0, roofSegs: 14,
    });
    addTower(stone, roof, gold, window, 6.4, 18.9, 2.3, 12.5, 6.6, {
      baseY: bY, warm: 0.32, windowRows: 2, windowCount: 2, windowSpread: 1.4,
      roofStops: [P.roofCobalt, P.roofMid, P.roofTip], finialH: 2.0, roofSegs: 14,
    });

    // Curtain walls.
    addWall(stone, -4.3, gz - 0.5, -17.6, 3.7, bY - 0.4, 6.8, 2.35, { window, weather: 0.42, warm: 0.28 });
    addWall(stone, 5.9, gz - 0.5, 12.8, 15.0, bY - 0.4, 6.2, 2.25, { window, weather: 0.42, warm: 0.32 });
    // Garden wall end post with a gold orb.
    addBox(stone, 13.2, bY - 0.4, 14.6, 2.0, 7.4, 2.0, stoneColor(0.55, 0.3), 0.72);
    addSphere(gold, 13.2, bY + 7.55, 14.6, 0.62, () => lerp3(P.gold, [1.5, 1.15, 0.5], 0.5), 10, 8);
    addCone(gold, 13.2, 14.6, bY + 8.0, 0.3, 1.2, 7, () => P.gold);
    // Side / rear walls linking towers to the keep.
    addWall(stone, -17.2, -1.6, -8.4, -6.4, bY - 0.4, 6.4, 2.25, { window, weather: 0.4, warm: 0.26 });
    addWall(stone, 9.6, -5.0, 17.6, -2.8, bY - 0.4, 6.6, 2.25, { window, weather: 0.4, warm: 0.32 });
    addWall(stone, 24.2, -5.3, 26.6, -8.2, bY - 0.4, 6.0, 2.0, { window, weather: 0.38, warm: 0.34, windows: false });
    addWall(stone, 25.4, -12.4, 18.2, -15.8, bY - 0.4, 5.8, 2.0, { window, weather: 0.36, warm: 0.3, windows: false });
    addWall(stone, -26.4, -12.6, -18.2, -16.8, bY - 0.4, 5.6, 2.0, { window, weather: 0.34, warm: 0.22, windows: false });
    addWall(stone, -11.6, -18.0, -6.2, -13.8, bY - 0.4, 5.6, 2.0, { window, weather: 0.34, warm: 0.24, windows: false });
    addWall(stone, 14.6, -15.6, 6.4, -13.2, bY - 0.4, 5.6, 2.0, { window, weather: 0.34, warm: 0.3, windows: false });
  }

  // ---------------- Arched bridge between the front-right tower and the keep ----------------
  {
    const p1 = [17.6, 20.6, -2.9];
    const p2 = [7.6, 23.2, -6.9];
    const mid = [(p1[0] + p2[0]) / 2, (p1[1] + p2[1]) / 2 + 3.8, (p1[2] + p2[2]) / 2];
    const dx = p2[0] - p1[0];
    const dz = p2[2] - p1[2];
    const len = Math.hypot(dx, dz);
    const ry = Math.atan2(dx, dz);
    addBox(stone, mid[0], mid[1], mid[2], 3.0, 0.85, len, stoneColor(0.5, 0.32), ry);
    for (const s of [-1, 1]) {
      addBox(stone, mid[0] + Math.cos(ry) * s * 1.35, mid[1] + 0.8, mid[2] - Math.sin(ry) * s * 1.35, 0.42, 1.25, len, (vx, vy, vz) => lerp3(P.stoneWarm, P.stoneLight, 0.5 + 0.2 * hash1(vx * 2 + vz)), ry);
    }
    for (const t of [-0.26, 0.26]) {
      const ax = mid[0] + Math.sin(ry) * len * t;
      const az = mid[2] + Math.cos(ry) * len * t;
      const tg = new THREE.TorusGeometry(2.5, 0.34, 6, 14, Math.PI);
      stone.add(tg, M(ax, mid[1] - 0.2, az, ry, 0, 0, 1, 1.35, 1), (vx, vy) => lerp3(P.stoneMid, P.stoneWarm, 0.55));
      tg.dispose();
    }
  }

  // ---------------- Small details: well, planters on the terrace ----------------
  {
    addCyl(stone, -14.2, 11.2, bY + 0.3, 1.55, 1.3, 1.5, 14, stoneColor(0.4, 0.3));
    addCyl(stone, -14.2, 11.2, bY + 1.8, 1.45, 1.25, 0.45, 14, () => P.stoneWarm);
    for (const s of [-1, 1]) addBox(wood, -14.2 + s * 1.3, bY + 2.0, 11.2, 0.22, 2.6, 0.22, () => P.wood);
    addBox(wood, -14.2, bY + 4.5, 11.2, 3.5, 0.22, 1.9, () => P.woodDark, 0, 0.2);
    for (const [px, pz] of [[-8.8, 15.4], [10.8, 15.0], [-16.4, 7.6], [8.4, 10.6], [-11.2, 17.2]]) {
      addCyl(stone, px, pz, bY + 0.3, 1.0, 1.28, 0.9, 10, () => lerp3(P.stoneWarm, P.stoneMid, 0.4));
      addIco(flower, px, bY + 1.55, pz, 1.2, (vx, vy) => (hash1(vx * 3.1 + vy * 5.2) > 0.5 ? P.flowerYellow : P.flowerOrange), 0, 0, 1.1, 0.75, 1.1);
      addIco(flower, px + 0.62, bY + 1.42, pz + 0.42, 0.82, () => P.flowerWhite, 0, 0, 1.1, 0.75, 1.1);
    }
  }
}

// ---------------------------------------------------------------------------
// Banners (merged, CPU wind-animated)
// ---------------------------------------------------------------------------
function buildBanners() {
  const positions = [];
  const colors = [];
  const uvs = [];
  const indices = [];
  const meta = []; // per-vertex: banner index, u, vNorm, side
  const banners = [];
  let vCount = 0;

  function addBanner({ x, y, z, w, h, ry = 0, phase = 0, amp = 1.0, type = 'banner', out = 0 }) {
    const cols = 6;
    const rows = type === 'pennant' ? 8 : 9;
    const base = vCount;
    const bi = banners.length;
    banners.push({ x, y, z, ry, phase, amp, w, h, type, out });
    for (let r = 0; r <= rows; r++) {
      const v = r / rows;
      for (let c = 0; c <= cols; c++) {
        const u = c / cols;
        const lx = (u - 0.5) * w;
        const ly = -v * h;
        // Outward normal for this banner.
        const nx = Math.sin(ry);
        const nz = Math.cos(ry);
        const tx = Math.cos(ry);
        const tz = -Math.sin(ry);
        const px = x + tx * lx + nx * out;
        const py = y + ly;
        const pz = z + tz * lx + nz * out;
        positions.push(px, py, pz);
        colors.push(1, 1, 1);
        // Atlas UVs.
        const au = type === 'pennant' ? 0.5 + u * 0.5 : u * 0.5;
        uvs.push(au, 1 - v);
        meta.push(bi, u - 0.5, v);
        vCount++;
      }
    }
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const a = base + r * (cols + 1) + c;
        const b = a + 1;
        const d = a + cols + 1;
        const e = d + 1;
        indices.push(a, d, b, b, d, e);
      }
    }
  }

  // Long crimson banners on the keep front (flanking the rose window).
  addBanner({ x: -2.6, y: 35.2, z: -1.2, w: 2.5, h: 8.6, ry: 0.0, phase: 0.3, amp: 0.9, out: 0.25 });
  addBanner({ x: 3.0, y: 35.2, z: -1.2, w: 2.5, h: 8.6, ry: 0.0, phase: 1.7, amp: 0.9, out: 0.25 });
  // Front-left tower banner.
  addBanner({ x: -19.5, y: 25.4, z: 5.75, w: 2.15, h: 7.6, ry: 0.06, phase: 2.4, amp: 0.85, out: 0.2 });
  // Front-right tower banner (sunlit).
  addBanner({ x: 20.8, y: 27.4, z: 2.65, w: 2.4, h: 8.2, ry: -0.05, phase: 0.9, amp: 0.95, out: 0.2 });
  // Gatehouse turret banners.
  addBanner({ x: -4.8, y: 20.3, z: 21.2, w: 1.75, h: 5.7, ry: 0.0, phase: 3.1, amp: 0.7, out: 0.18 });
  addBanner({ x: 6.4, y: 21.0, z: 21.2, w: 1.75, h: 5.7, ry: 0.0, phase: 1.2, amp: 0.7, out: 0.18 });
  // Far-right watchtower banner (visible against the sun glow).
  addBanner({ x: 30.55, y: 29.4, z: -7.75, w: 1.95, h: 7.0, ry: 1.05, phase: 2.0, amp: 0.9, out: 0.2 });
  // Long pennants streaming from the tallest finials.
  addBanner({ x: 0.2, y: 51.0, z: -8.6, w: 1.55, h: 7.8, ry: 0.15, phase: 0.5, amp: 1.55, type: 'pennant', out: 0 });
  addBanner({ x: 20.8, y: 40.6, z: -2.2, w: 1.35, h: 6.6, ry: -0.1, phase: 2.2, amp: 1.45, type: 'pennant', out: 0 });
  addBanner({ x: 27.6, y: 44.4, z: -9.4, w: 1.25, h: 6.0, ry: 0.35, phase: 4.0, amp: 1.4, type: 'pennant', out: 0 });
  addBanner({ x: -19.5, y: 35.9, z: 1.2, w: 1.15, h: 5.4, ry: 0.3, phase: 3.3, amp: 1.3, type: 'pennant', out: 0 });

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 30, 0), 80);

  const basePos = new Float32Array(positions);
  const posAttr = geo.attributes.position;

  function animate(t) {
    const arr = posAttr.array;
    for (let i = 0; i < vCount; i++) {
      const bi = meta[i * 3];
      const u = meta[i * 3 + 1]; // -0.5..0.5
      const v = meta[i * 3 + 2]; // 0..1 down
      const b = banners[bi];
      const nx = Math.sin(b.ry);
      const nz = Math.cos(b.ry);
      const tx = Math.cos(b.ry);
      const tz = -Math.sin(b.ry);
      const w1 = Math.sin(u * 6.4 - t * 3.3 + b.phase + v * 1.8) * b.amp * Math.pow(v, 1.15);
      const w2 = Math.sin(u * 12.0 - t * 5.4 + b.phase * 1.9 + v * 4.2) * b.amp * 0.32 * Math.pow(v, 1.2);
      const w3 = Math.sin(u * 3.0 - t * 2.2 + b.phase * 0.6) * 0.35 * b.amp * v * v;
      const offN = w1 + w2 * 0.55 + w3;
      const offT = w2 * 0.5;
      // Slight lift so banners billow upward as well as outward.
      const lift = Math.abs(w1) * 0.22 + w2 * 0.18;
      const k = i * 3;
      arr[k] = basePos[k] + nx * offN + tx * offT;
      arr[k + 1] = basePos[k + 1] + lift;
      arr[k + 2] = basePos[k + 2] + nz * offN + tz * offT;
    }
    posAttr.needsUpdate = true;
    geo.computeVertexNormals();
  }

  return { geo, animate, count: banners.length };
}

// ---------------------------------------------------------------------------
// Waterfall (flowing ribbon shader)
// ---------------------------------------------------------------------------
function buildWaterfall() {
  const FLOW = [
    // lip x,y,z → widths
    [33.2, 9.0, 36.2, 4.9],
    [35.6, 4.6, 39.4, 5.8],
    [37.8, -4.2, 42.2, 6.6],
    [39.8, -13.5, 44.8, 7.2],
    [41.2, -23.0, 46.6, 7.8],
    [42.0, -32.0, 47.8, 8.4],
  ];
  const segs = 22;
  const positions = [];
  const uvs = [];
  const indices = [];
  const cols = 4;
  // Sample the flow polyline with smooth interpolation.
  function sample(s) {
    const f = s * (FLOW.length - 1);
    const i = Math.min(FLOW.length - 2, Math.floor(f));
    const t = f - i;
    const a = FLOW[i];
    const b = FLOW[i + 1];
    const st = t * t * (3 - 2 * t);
    return [lerp(a[0], b[0], st), lerp(a[1], b[1], st), lerp(a[2], b[2], st), lerp(a[3], b[3], st)];
  }
  for (let r = 0; r <= segs; r++) {
    const s = r / segs;
    const [cx, cy, cz, w] = sample(s);
    // Ribbon faces the viewer (+Z/+X): width vector mostly along X, slight Z.
    for (let c = 0; c <= cols; c++) {
      const u = c / cols - 0.5;
      const px = cx + u * w * 0.92;
      const pz = cz + u * w * 0.22;
      const py = cy;
      positions.push(px, py, pz);
      uvs.push(u + 0.5, s);
    }
  }
  for (let r = 0; r < segs; r++) {
    for (let c = 0; c < cols; c++) {
      const a = r * (cols + 1) + c;
      const b = a + 1;
      const d = a + cols + 1;
      const e = d + 1;
      indices.push(a, d, b, b, d, e);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(39, -12, 43), 44);

  const mat = new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 } },
    transparent: true,
    depthWrite: false,
    depthTest: true,
    side: THREE.DoubleSide,
    fog: false,
    toneMapped: false,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      precision highp float;
      uniform float uTime;
      varying vec2 vUv;
      float hash12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
      float vnoise2(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash12(i), hash12(i + vec2(1,0)), u.x), mix(hash12(i + vec2(0,1)), hash12(i + vec2(1,1)), u.x), u.y);
      }
      void main() {
        float flow = vUv.y;
        // Multiple falling streaks at different speeds.
        float s1 = vnoise2(vec2(vUv.x * 7.0, vUv.y * 9.0 - uTime * 2.6));
        float s2 = vnoise2(vec2(vUv.x * 15.0 + 3.0, vUv.y * 17.0 - uTime * 4.1));
        float s3 = vnoise2(vec2(vUv.x * 3.0 - 2.0, vUv.y * 4.0 - uTime * 1.4));
        float streak = s1 * 0.5 + s2 * 0.3 + s3 * 0.35;
        float body = smoothstep(0.32, 0.78, streak);
        // Soft edges + top/bottom fades.
        float edge = 1.0 - smoothstep(0.34, 0.5, abs(vUv.x - 0.5));
        float topFade = smoothstep(0.0, 0.06, flow);
        float botFade = 1.0 - smoothstep(0.83, 1.0, flow);
        // Turquoise-white water, brighter core, more spray toward the bottom.
        vec3 col = mix(vec3(0.58, 0.96, 1.16), vec3(1.55, 1.95, 2.1), body + flow * 0.28);
        float alpha = edge * topFade * botFade * (0.5 + 0.52 * body) * (0.78 + 0.22 * flow);
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
      }
    `,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = 'CastleWaterfall';
  mesh.frustumCulled = false;
  mesh.renderOrder = 7;
  return { mesh, mat };
}

// ---------------------------------------------------------------------------
// Soft cloud puffs + waterfall mist (billboarded quads, procedural shader)
// ---------------------------------------------------------------------------
function buildPuffs() {
  // Quad definitions: center, size, alpha, seed, phase, drift, tint (warm/cool).
  const puffs = [];
  const warm = [1.0, 0.93, 0.82];
  const warmBright = [1.08, 0.98, 0.84];
  const cool = [0.8, 0.84, 0.97];

  // Soft cloud bank hugging the underside and wrapping around the base; kept
  // low so the rock strata and hanging roots stay readable.
  const ring = [
    [-52, -30, 10, 44, 21, 0.64, 0.2, 3.2, cool],
    [-32, -36, 28, 48, 22, 0.72, 1.1, 3.6, warm],
    [-6, -39, 27, 50, 21, 0.68, 2.3, 3.0, warm],
    [20, -37, 31, 48, 21, 0.72, 3.4, 3.3, warmBright],
    [46, -32, 23, 44, 20, 0.66, 4.2, 3.8, warmBright],
    [58, -18, -1, 42, 21, 0.62, 5.1, 3.2, warm],
    [45, -29, -25, 46, 21, 0.64, 0.7, 3.0, cool],
    [10, -38, -31, 52, 23, 0.68, 1.8, 3.4, cool],
    [-29, -33, -29, 48, 22, 0.66, 2.8, 3.1, cool],
    [-57, -21, -12, 44, 21, 0.62, 3.9, 3.5, cool],
    [-53, -19, 22, 34, 16, 0.46, 4.6, 2.8, warm],
    [50, -17, 23, 32, 15, 0.48, 5.5, 2.6, warmBright],
    [58, -14, 8, 38, 18, 0.52, 0.4, 3.0, warm],
    [-58, -15, 2, 40, 19, 0.54, 1.5, 2.9, warm],
    [32, -41, 39, 25, 13, 0.62, 6.8, 2.2, [0.97, 0.96, 0.97]],
    [-37, -41, 21, 27, 13, 0.56, 7.6, 2.4, warm],
    [8, -43, 37, 29, 14, 0.56, 8.4, 2.2, warmBright],
  ];
  for (const [x, y, z, w, h, a, ph, dr, tint] of ring) {
    puffs.push({ x, y, z, w, h, a, seed: ph * 3.17 + x * 0.11, phase: ph, drift: dr, tint });
  }
  // Waterfall mist at the base of the fall.
  const mist = [
    [41, -33, 47, 27, 16, 0.84, 6.2, 1.7, [0.95, 0.99, 1.04]],
    [45.5, -35, 51, 23, 14, 0.74, 7.4, 2.0, [0.9, 0.94, 1.02]],
    [37, -35, 51, 25, 15, 0.7, 8.1, 1.8, [0.92, 0.96, 1.02]],
    [49, -30, 42, 19, 12, 0.62, 9.0, 1.6, [1.0, 1.0, 1.03]],
  ];
  for (const [x, y, z, w, h, a, ph, dr, tint] of mist) {
    puffs.push({ x, y, z, w, h, a, seed: ph * 2.31 + z * 0.13, phase: ph, drift: dr, tint });
  }
  // Sort back-to-front relative to the +Z camera side.
  puffs.sort((a, b) => a.z - b.z);

  const n = puffs.length;
  const corner = [-0.5, -0.5, 0.5, -0.5, 0.5, 0.5, -0.5, 0.5];
  const pos = new Float32Array(n * 4 * 3);
  const aCenter = new Float32Array(n * 4 * 3);
  const aSize = new Float32Array(n * 4 * 2);
  const aData = new Float32Array(n * 4 * 4);
  const aTint = new Float32Array(n * 4 * 3);
  const idx = [];
  for (let i = 0; i < n; i++) {
    const p = puffs[i];
    for (let c = 0; c < 4; c++) {
      const v = i * 4 + c;
      pos[v * 3] = corner[c * 2];
      pos[v * 3 + 1] = corner[c * 2 + 1];
      pos[v * 3 + 2] = 0;
      aCenter[v * 3] = p.x;
      aCenter[v * 3 + 1] = p.y;
      aCenter[v * 3 + 2] = p.z;
      aSize[v * 2] = p.w;
      aSize[v * 2 + 1] = p.h;
      aData[v * 4] = p.a;
      aData[v * 4 + 1] = p.seed;
      aData[v * 4 + 2] = p.phase;
      aData[v * 4 + 3] = p.drift;
      aTint[v * 3] = p.tint[0];
      aTint[v * 3 + 1] = p.tint[1];
      aTint[v * 3 + 2] = p.tint[2];
    }
    const b = i * 4;
    idx.push(b, b + 1, b + 2, b, b + 2, b + 3);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('aCenter', new THREE.BufferAttribute(aCenter, 3));
  geo.setAttribute('aSize', new THREE.BufferAttribute(aSize, 2));
  geo.setAttribute('aData', new THREE.BufferAttribute(aData, 4));
  geo.setAttribute('aTint', new THREE.BufferAttribute(aTint, 3));
  geo.setIndex(idx);
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, -15, 8), 110);

  const mat = new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 } },
    transparent: true,
    depthWrite: false,
    depthTest: true,
    fog: false,
    toneMapped: false,
    vertexShader: /* glsl */ `
      attribute vec3 aCenter;
      attribute vec2 aSize;
      attribute vec4 aData;
      attribute vec3 aTint;
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vTint;
      varying float vAlpha;
      varying float vSeed;
      void main() {
        vUv = position.xy + 0.5;
        vTint = aTint;
        vAlpha = aData.x;
        vSeed = aData.y;
        vec3 c = aCenter;
        c.x += sin(uTime * 0.13 + aData.z) * aData.w;
        c.z += cos(uTime * 0.11 + aData.z * 1.7) * aData.w * 0.7;
        c.y += sin(uTime * 0.19 + aData.z * 2.3) * aData.w * 0.32;
        vec4 mv = viewMatrix * modelMatrix * vec4(c, 1.0);
        float sc = 1.0 + 0.05 * sin(uTime * 0.17 + aData.z * 1.3);
        mv.xy += position.xy * aSize * sc;
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      precision highp float;
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vTint;
      varying float vAlpha;
      varying float vSeed;
      float hash12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
      float vnoise2(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash12(i), hash12(i + vec2(1,0)), u.x), mix(hash12(i + vec2(0,1)), hash12(i + vec2(1,1)), u.x), u.y);
      }
      float fbm(vec2 p) {
        float s = 0.0, a = 0.5, n = 0.0;
        for (int i = 0; i < 3; i++) { s += a * vnoise2(p); n += a; p = p * 2.03 + vec2(13.1, 7.7); a *= 0.5; }
        return s / n;
      }
      void main() {
        vec2 p = (vUv - 0.5) * vec2(1.0, 1.46);
        float d = length(p);
        float n = fbm(vUv * vec2(3.0, 2.2) + vSeed * 13.1);
        float n2 = fbm(vUv * vec2(7.5, 5.0) + vSeed * 5.7 + 4.2);
        float lobes = abs(n - 0.5) * 0.55;
        float shape = smoothstep(0.56 + (n - 0.5) * 0.42 - lobes * 0.3, 0.08, d + (n2 - 0.5) * 0.2);
        float alpha = shape * vAlpha;
        if (alpha < 0.006) discard;
        // Warm cream tops, cool blue-violet undersides; brighter toward the sun (right).
        float shade = smoothstep(0.80, 0.14, vUv.y + (n - 0.5) * 0.5);
        vec3 lit = vec3(1.46, 1.35, 1.15);
        vec3 dusky = vec3(0.44, 0.5, 0.76);
        vec3 col = mix(lit, dusky, shade * 0.8) * vTint;
        col *= 0.74 + 0.48 * smoothstep(0.15, 0.9, vUv.x);
        gl_FragColor = vec4(col, alpha);
      }
    `,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = 'CastlePuffs';
  mesh.frustumCulled = false;
  mesh.renderOrder = 8;
  return { mesh, mat };
}

// ---------------------------------------------------------------------------
// White birds circling the towers (GPU-animated merged mesh)
// ---------------------------------------------------------------------------
function buildBirds() {
  // A small flock circling close to the towers; kept small and warm-toned so
  // they read as birds rather than white specks at ~330 m.
  const birds = [
    // radius, height, speed, phase, size
    [29, 32, 0.34, 0.3, 1.05],
    [33, 35, 0.31, 1.7, 1.0],
    [26, 38, 0.37, 2.9, 0.92],
    [36, 29, 0.29, 4.1, 1.08],
    [31, 41, 0.33, 5.2, 0.9],
    [38, 33, 0.27, 0.9, 0.96],
  ];
  const pos = [];
  const aBase = []; // radius, height, speed, phase
  const aSize = [];
  const idx = [];
  let v = 0;
  for (const [rad, h, spd, ph, size] of birds) {
    // Bird local shape: body along +Z, wings along ±X; wing tips lift with flap.
    // center head/body, left tip, left back, right tip, right back
    const local = [
      [0, 0, 0.55],
      [-1.0, 0, 0.05],
      [-0.16, 0, -0.42],
      [1.0, 0, 0.05],
      [0.16, 0, -0.42],
    ];
    for (const [x, y, z] of local) {
      pos.push(x, y, z);
      aBase.push(rad, h, spd, ph);
      aSize.push(size);
    }
    idx.push(v, v + 1, v + 2, v, v + 4, v + 3);
    v += 5;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('aBase', new THREE.Float32BufferAttribute(aBase, 4));
  geo.setAttribute('aSize', new THREE.Float32BufferAttribute(aSize, 1));
  geo.setIndex(idx);
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 36, 0), 90);

  const mat = new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 } },
    side: THREE.DoubleSide,
    fog: false,
    toneMapped: false,
    vertexShader: /* glsl */ `
      attribute vec4 aBase;
      attribute float aSize;
      uniform float uTime;
      varying float vShade;
      void main() {
        float ang = aBase.w + uTime * aBase.z;
        float r = aBase.x + sin(uTime * 0.31 + aBase.w * 2.0) * 2.2;
        vec3 center = vec3(3.0 + cos(ang) * r, aBase.y + sin(uTime * 0.55 + aBase.w * 3.1) * 1.8, -2.0 + sin(ang) * r * 0.8);
        vec3 T = vec3(-sin(ang), 0.0, cos(ang));
        vec3 R = vec3(cos(ang), 0.0, sin(ang));
        float flap = sin(uTime * 7.5 + aBase.w * 6.0);
        vec3 p = center + R * position.x * aSize + T * position.z * aSize + vec3(0.0, position.y * aSize + flap * abs(position.x) * 0.55 * aSize, 0.0);
        vShade = 0.82 + 0.3 * abs(position.x);
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      precision highp float;
      varying float vShade;
      void main() {
        gl_FragColor = vec4(vec3(1.38, 1.16, 0.86) * vShade, 1.0);
      }
    `,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = 'CastleBirds';
  mesh.frustumCulled = false;
  mesh.renderOrder = 5;
  return { mesh, mat };
}

// ---------------------------------------------------------------------------
// Orbiting rocks (InstancedMesh)
// ---------------------------------------------------------------------------
function buildOrbitRocks(material) {
  // One chunky angular rock geometry with vertex-coloured strata.
  const g = new THREE.IcosahedronGeometry(1, 0);
  // Subdivide once for slightly richer facets? Keep low-poly & angular: bump
  // positions per-vertex on the base icosahedron so each chunk reads as a
  // craggy shard rather than a cube or a ball.
  const pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const px = pos.getX(i);
    const py = pos.getY(i);
    const pz = pos.getZ(i);
    const d = 0.72 + 0.64 * hash1(px * 3.1 + py * 5.7 + pz * 7.3 + 1.7);
    const d2 = 0.78 + 0.5 * (fbm2(px * 2.3 + 1.0, pz * 2.1 + py * 1.8, 2, 31) * 0.5 + 0.5);
    pos.setXYZ(i, px * d * d2, py * d * d2 * 0.82, pz * d * d2);
  }
  g.computeVertexNormals();
  const b = new Builder();
  b.add(g, null, (x, y, z) => {
    const t = clamp(y * 0.55 + 0.5, 0, 1);
    let c = lerp3(P.rockUmber, P.rockOchre, smoothstep(0.1, 0.72, t));
    c = lerp3(c, P.rockPale, smoothstep(0.6, 0.9, t + 0.22 * hash1(x * 3.1 + z * 4.2)) * 0.55);
    c = lerp3(c, P.rockDeep, smoothstep(0.36, 0.0, t) * 0.6);
    c = lerp3(c, P.rockMoss, smoothstep(0.72, 0.95, t) * 0.35);
    return c;
  });
  const geom = b.build();
  g.dispose();
  const count = 9;
  const mesh = new THREE.InstancedMesh(geom, material, count);
  mesh.name = 'CastleOrbitRocks';
  mesh.frustumCulled = false;
  mesh.castShadow = false;
  mesh.receiveShadow = false;
  const data = [
    // radius, angle0, speed, y, scale, tilt, aspect
    [69, 0.45, 0.045, 5, 2.6, 0.4, [1.0, 1.3, 0.8]],
    [75, 1.15, -0.04, -17, 3.0, 1.2, [0.8, 1.0, 1.35]],
    [65, 2.05, 0.055, 15, 2.1, 0.7, [1.25, 0.8, 0.9]],
    [79, 2.85, -0.035, -9, 2.9, 0.2, [0.9, 1.25, 0.95]],
    [71, 3.65, 0.05, 23, 1.9, 1.5, [1.1, 0.9, 1.2]],
    [77, 4.45, -0.05, -23, 2.7, 0.9, [0.85, 1.35, 0.9]],
    [90, 5.25, 0.035, 11, 2.6, 0.5, [1.15, 1.0, 0.8]],
    [67, 5.85, 0.06, -7, 1.7, 2.0, [0.9, 0.85, 1.3]],
    [81, 0.08, -0.045, 29, 2.2, 0.8, [1.0, 1.15, 0.85]],
  ];
  const dummy = new THREE.Object3D();
  function update(t) {
    for (let i = 0; i < count; i++) {
      const [rad, a0, spd, y, sc, tilt, asp] = data[i];
      const a = a0 + t * spd;
      dummy.position.set(Math.cos(a) * rad, y + Math.sin(t * 0.23 + a0 * 2.0) * 2.4, Math.sin(a) * rad * 0.86 + 4);
      dummy.rotation.set(tilt + t * spd * 1.4, a * 1.3 + t * 0.17, tilt * 0.7 + t * spd * 0.9);
      dummy.scale.set(sc * asp[0], sc * asp[1] * 0.86, sc * asp[2]);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }
  return { mesh, update, count };
}

// ---------------------------------------------------------------------------
// Factory
// ---------------------------------------------------------------------------
export function createFloatingCastle(scene) {
  const cfg = { ...CASTLE_CONFIG };
  const state = {
    quality: 2,
    elapsed: 0,
    snapped: false,
    anchor: new THREE.Vector3(),
    yaw: 0,
    target: new THREE.Vector3(),
    targetYaw: 0,
  };

  const group = new THREE.Group();
  group.name = 'FloatingCastle';
  scene.add(group);

  const inner = new THREE.Group();
  inner.name = 'FloatingCastleInner';
  group.add(inner);

  // --- build all geometry ---------------------------------------------------
  const mats = buildMaterials();
  const B = {
    rock: new Builder(),
    grass: new Builder(),
    stone: new Builder(),
    roof: new Builder(),
    gold: new Builder(),
    wood: new Builder(),
    canopy: new Builder(),
    flower: new Builder(),
    window: new Builder(),
    water: null,
  };

  buildIsland(B.rock, B.wood, B.canopy);
  buildCrown(B.grass, B.stone, B.canopy, B.flower, B.wood);
  buildCastle(B.stone, B.roof, B.gold, B.window, B.wood, B.flower);
  buildGreatTree(B.canopy, B.wood, B.flower, B.window, 12.8, 8.2);

  // Little pond + rill feeding the waterfall lip.
  {
    const wMat = (x, y, z) => {
      const n = fbm2(x * 0.3 + 2.0, z * 0.3 - 1.0, 2, 47) * 0.5 + 0.5;
      return lerp3([0.025, 0.12, 0.16], [0.10, 0.30, 0.36], n);
    };
    B.water = new Builder();
    const pond = new THREE.CircleGeometry(1, 22);
    pond.rotateX(-Math.PI / 2);
    // Wadable-looking irregular pond near the waterfall lip.
    B.water.add(pond, M(27.4, 10.42, 28.4, 0.45, 0, 0, 5.4, 1, 4.0), wMat);
    pond.dispose();
    // Rill from pond to the lip.
    const rill = new THREE.PlaneGeometry(2.1, 6.4, 1, 1);
    rill.rotateX(-Math.PI / 2);
    B.water.add(rill, M(30.8, 10.12, 31.9, -0.72, 0.09, 0, 1, 1, 1), wMat);
    rill.dispose();
    // Stone rim around the pond.
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * TAU + 0.2;
      const px = 27.4 + Math.cos(a) * 5.5 * Math.cos(0.45) - Math.sin(a) * 4.1 * Math.sin(0.45);
      const pz = 28.4 + Math.cos(a) * 5.5 * Math.sin(0.45) + Math.sin(a) * 4.1 * Math.cos(0.45);
      if (a > 2.2 && a < 3.9) continue; // leave the outlet open
      const rr = 0.7 + hash1(i * 3.3) * 0.6;
      addIco(B.rock, px, 10.32, pz, rr, (vx, vy, vz) => rockStrata(vx, 8 + vy, vz), 0, a, 1.25, 0.75, 1.05);
    }
  }

  const meshes = {};
  function addMesh(name, builder, material, renderOrder = 0, opts = {}) {
    if (builder.vertexCount === 0) return null;
    const geo = builder.build({ recomputeNormals: !!opts.recomputeNormals });
    const mesh = new THREE.Mesh(geo, material);
    mesh.name = name;
    mesh.frustumCulled = false;
    mesh.castShadow = false;
    mesh.receiveShadow = false;
    mesh.renderOrder = renderOrder;
    inner.add(mesh);
    meshes[name] = mesh;
    return mesh;
  }

  addMesh('CastleRock', B.rock, mats.rockMat);
  addMesh('CastleGrass', B.grass, mats.grassMat);
  addMesh('CastleStone', B.stone, mats.stoneMat);
  addMesh('CastleWood', B.wood, mats.woodMat);
  addMesh('CastleCanopy', B.canopy, mats.canopyMat);
  addMesh('CastleFlowers', B.flower, mats.flowerMat);
  addMesh('CastleRoofs', B.roof, mats.roofMat);
  addMesh('CastleGold', B.gold, mats.goldMat);
  addMesh('CastleWater', B.water, mats.waterMat);
  addMesh('CastleWindows', B.window, mats.windowMat);

  // Banners.
  const banners = buildBanners();
  const bannerMesh = new THREE.Mesh(banners.geo, mats.bannerMat);
  bannerMesh.name = 'CastleBanners';
  bannerMesh.frustumCulled = false;
  bannerMesh.castShadow = false;
  bannerMesh.renderOrder = 4;
  inner.add(bannerMesh);

  // Waterfall.
  const waterfall = buildWaterfall();
  inner.add(waterfall.mesh);

  // Puffs + mist.
  const puffs = buildPuffs();
  inner.add(puffs.mesh);

  // Birds.
  const birds = buildBirds();
  inner.add(birds.mesh);

  // Orbiting rocks.
  const orbitRocks = buildOrbitRocks(mats.orbitRockMat);
  inner.add(orbitRocks.mesh);

  // --- update / follow ------------------------------------------------------
  const _fp = new THREE.Vector3();

  function computeTarget(playerPos) {
    const p = playerPos || { x: 11.8, y: 10.9, z: 0 };
    const zA = p.z - cfg.ahead;
    const off = pathOffsetPoint(zA, cfg.lateral);
    const f = pathFrame(zA);
    state.target.set(off.x, pathY(zA) + cfg.anchorY, off.z);
    // Face the viewer / rider.
    const dx = p.x - state.target.x;
    const dz = p.z - state.target.z;
    // Local +Z faces the rider; add a little presentation yaw so the sunlit
    // right flank reads clearly.
    state.targetYaw = Math.atan2(dx, dz) + cfg.yawOffset;
    void f;
  }

  function snap(playerPos, playerYaw) {
    computeTarget(playerPos || { x: 11.8, y: 10.9, z: 0 });
    state.anchor.copy(state.target);
    state.yaw = state.targetYaw;
    state.snapped = true;
    applyTransform(0);
    void playerYaw;
  }

  function applyTransform(elapsed) {
    const bob = Math.sin(elapsed * cfg.bobSpeed) * cfg.bobAmp + Math.sin(elapsed * cfg.bobSpeed * 1.73 + 1.3) * cfg.bobAmp * 0.32;
    group.position.set(state.anchor.x, state.anchor.y + bob * 0.35, state.anchor.z);
    group.rotation.y = state.yaw;
    inner.position.y = bob * 0.65;
    inner.rotation.z = Math.sin(elapsed * 0.23) * 0.007;
    inner.rotation.x = Math.sin(elapsed * 0.19 + 0.7) * 0.005;
    group.updateMatrixWorld(true);
  }

  function update(dt, elapsed, playerPos, playerYaw) {
    const t = typeof elapsed === 'number' ? elapsed : state.elapsed + (dt || 0);
    state.elapsed = t;
    const p = playerPos || { x: 11.8, y: 10.9, z: 0 };
    computeTarget(p);

    if (!state.snapped) {
      snap(p, playerYaw);
    } else {
      // Teleports / restarts jump the target far away: snap instead of gliding.
      const jump = Math.hypot(state.target.x - state.anchor.x, state.target.z - state.anchor.z);
      if (jump > 140) {
        state.anchor.copy(state.target);
        state.yaw = state.targetYaw;
      }
      const step = clamp(dt || 0, 0, 0.1);
      state.anchor.x = damp(state.anchor.x, state.target.x, cfg.followLambda, step);
      state.anchor.y = damp(state.anchor.y, state.target.y, cfg.heightLambda, step);
      state.anchor.z = damp(state.anchor.z, state.target.z, cfg.followLambda, step);
      const dy = wrapAngle(state.targetYaw - state.yaw);
      state.yaw = wrapAngle(state.yaw + dy * (1 - Math.exp(-cfg.yawLambda * step)));
    }

    applyTransform(t);

    // Animations.
    waterfall.mat.uniforms.uTime.value = t;
    puffs.mat.uniforms.uTime.value = t;
    birds.mat.uniforms.uTime.value = t;
    banners.animate(t);
    orbitRocks.update(t);
  }

  function setQuality(q) {
    state.quality = Math.max(0, Math.min(2, Math.round(q ?? 2)));
    orbitRocks.mesh.count = state.quality === 0 ? 6 : state.quality === 1 ? 8 : orbitRocks.count;
    // Low quality trims the smallest decorative layers a touch.
    if (meshes.CastleFlowers) meshes.CastleFlowers.visible = state.quality !== 0;
  }

  function setLayout(partial = {}) {
    Object.assign(cfg, partial);
    // Next update smooth-follows; snap if requested.
    if (partial.snap) {
      state.snapped = false;
    }
    return cfg;
  }

  function getFocusPoint(out = new THREE.Vector3()) {
    // Courtyard / great-tree crown — useful for ambient birds, lens flare, etc.
    const c = Math.cos(state.yaw);
    const s = Math.sin(state.yaw);
    const lx = 2.0;
    const ly = 26.0;
    const lz = 4.0;
    out.set(
      state.anchor.x + lx * c + lz * s,
      state.anchor.y + ly + inner.position.y,
      state.anchor.z - lx * s + lz * c
    );
    return out;
  }

  function getStats() {
    let tris = 0;
    let verts = 0;
    inner.traverse((o) => {
      if (o.isMesh) {
        const g = o.geometry;
        tris += (g.index ? g.index.count : g.attributes.position.count) / 3;
        verts += g.attributes.position.count;
      }
    });
    return { tris: Math.round(tris), verts, drawCalls: inner.children.filter((c) => c.isMesh).length };
  }

  // Initial placement: visible immediately before the ride starts.
  snap({ x: 11.8, y: 10.9, z: 0 }, -0.1);
  setQuality(state.quality);

  return {
    group,
    inner,
    update,
    setQuality,
    setLayout,
    getFocusPoint,
    getStats,
    config: cfg,
    get anchor() {
      return state.anchor;
    },
    dispose() {
      scene.remove(group);
      inner.traverse((o) => {
        if (o.isMesh) {
          o.geometry.dispose();
        }
      });
      Object.values(mats).forEach((m) => m.dispose());
      waterfall.mat.dispose();
      puffs.mat.dispose();
      birds.mat.dispose();
    },
  };
}

// Focus point used by ambient birds if the lead wants to share it.
export function getCastleConfig() {
  return { ...CASTLE_CONFIG };
}

export default createFloatingCastle;
