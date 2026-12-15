// SUNWARD — hero cyclist: vintage bicycle + Ghibli traveler + flowing red cape.
//
//   const cyclist = createCyclist(scene);
//   cyclist.update(state, dt, elapsed);
//
// state = { x, y, z, yaw, slope, roll, speed, steer, pedal, grounded, boosting,
//           braking, airPitch }
//   - yaw: heading (forward = (-sin yaw, 0, -cos yaw)); local model faces -Z.
//   - slope: terrain slope along forward, positive uphill (+atan(slope) pitch).
//   - roll: radians, positive = lean right (root.rotation.z = -roll).
//   - steer: normalised [-1, 1], positive = turn right (fork rotation.y = -steer*0.46).
//   - pedal: accumulated crank angle in radians, increasing when pedalling forward.
//   - airPitch: radians, positive = nose up (used when grounded === false).
//
// Local model: origin at ground contact between the wheels, wheel radius 0.36 m,
// wheelbase 1.15 m, overall height ~2.2 m including hat.
//
// Returns { root, update, resetCape, setQuality, getRiderHeight, dispose }.

import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { THEME } from '../core/theme.js';
import { clamp, lerp, smoothstep, damp } from '../core/noise.js';
import { createCape } from './cape.js';

// ---------------------------------------------------------------------------
// Dimensions
// ---------------------------------------------------------------------------
const WHEEL_R = 0.36;
const TIRE_R = 0.327;
const TIRE_TUBE = 0.033;
const REAR_AXLE = new THREE.Vector3(0, 0.36, 0.575);
const FRONT_AXLE = new THREE.Vector3(0, 0.36, -0.575);
const BB = new THREE.Vector3(0, 0.31, 0.07);
const CRANK_LEN = 0.16;
const CRANK_X = 0.135;
const SEAT_CLUSTER = new THREE.Vector3(0, 0.84, 0.235);
const HEAD_TOP = new THREE.Vector3(0, 0.95, -0.385);
const HEAD_BOT = new THREE.Vector3(0, 0.70, -0.47);
const STEER_PIVOT = new THREE.Vector3(0, 0.78, -0.443);
const GRIP_R = new THREE.Vector3(0.322, 1.048, -0.245);
const GRIP_L = new THREE.Vector3(-0.322, 1.048, -0.245);
const HIP_R = new THREE.Vector3(0.098, 1.0, 0.25);
const HIP_L = new THREE.Vector3(-0.098, 1.0, 0.25);
const TORSO_PIVOT = new THREE.Vector3(0, 1.0, 0.25);
const THIGH_LEN = 0.435;
const SHIN_LEN = 0.43;
const UPPER_ARM_LEN = 0.315;
const FOREARM_LEN = 0.305;
const BOOT_LIFT = 0.105; // sole clearance above pedal centre
const BOOT_BACK = 0.085; // ball of foot ahead of ankle → ankle sits behind pedal
const BOOT_ANKLE_Y = 0.03;

const UP = new THREE.Vector3(0, 1, 0);
const _dir = new THREE.Vector3();
const _v1 = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _v3 = new THREE.Vector3();
const _q1 = new THREE.Quaternion();
const _e1 = new THREE.Euler();

const TAU = Math.PI * 2;

// ---------------------------------------------------------------------------
// Geometry helpers (all return BufferGeometry with position/normal/uv)
// ---------------------------------------------------------------------------
function tubeGeo(ax, ay, az, bx, by, bz, r1, r2 = r1, radial = 10) {
  const dx = bx - ax, dy = by - ay, dz = bz - az;
  const len = Math.hypot(dx, dy, dz) || 1e-5;
  const g = new THREE.CylinderGeometry(r2, r1, len, radial, 1, false);
  g.translate(0, len / 2, 0);
  _dir.set(dx / len, dy / len, dz / len);
  _q1.setFromUnitVectors(UP, _dir);
  g.applyQuaternion(_q1);
  g.translate(ax, ay, az);
  return g;
}

function curveTubeGeo(points, radius, tubular = 26, radial = 8) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(p[0], p[1], p[2])));
  return new THREE.TubeGeometry(curve, tubular, radius, radial, false);
}

function sphereGeo(x, y, z, r, sx = 1, sy = 1, sz = 1, ws = 12, hs = 9) {
  const g = new THREE.SphereGeometry(r, ws, hs);
  g.scale(sx, sy, sz);
  g.translate(x, y, z);
  return g;
}

function boxGeo(x, y, z, sx, sy, sz, rx = 0, ry = 0, rz = 0) {
  const g = new THREE.BoxGeometry(sx, sy, sz);
  if (rx || ry || rz) {
    _e1.set(rx, ry, rz);
    g.applyQuaternion(_q1.setFromEuler(_e1));
  }
  g.translate(x, y, z);
  return g;
}

function torusGeo(R, tube, radial = 8, tubular = 28) {
  return new THREE.TorusGeometry(R, tube, radial, tubular);
}

// Torus in the YZ plane (axle along X), e.g. wheels and rims.
function wheelTorus(R, tube, radial = 9, tubular = 40) {
  const g = new THREE.TorusGeometry(R, tube, radial, tubular);
  g.rotateY(Math.PI / 2);
  return g;
}

function helixGeo(cx, cy, cz, radius, height, turns, tubeR, segs = 36) {
  const pts = [];
  const n = turns * 10;
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const a = t * TAU * turns;
    pts.push(new THREE.Vector3(cx + Math.cos(a) * radius, cy + t * height, cz + Math.sin(a) * radius));
  }
  const curve = new THREE.CatmullRomCurve3(pts);
  return new THREE.TubeGeometry(curve, segs, tubeR, 6, false);
}

// Cream fender: curved band swept over a wheel.
const FENDER_PROFILE = [
  [0, 0.007], [0.52, 0.006], [1.0, -0.008], [1.0, -0.024], [0.55, -0.021], [0, -0.019],
  [-0.55, -0.021], [-1.0, -0.024], [-1.0, -0.008], [-0.52, 0.006],
];
function fenderGeo(R, halfW, a0, a1, segs = 34) {
  const prof = FENDER_PROFILE;
  const np = prof.length;
  const pos = [], uv = [], idx = [];
  for (let s = 0; s <= segs; s++) {
    const t = s / segs;
    const a = a0 + (a1 - a0) * t;
    const ca = Math.cos(a), sa = Math.sin(a);
    for (let p = 0; p < np; p++) {
      const x = prof[p][0] * halfW;
      const r = R + prof[p][1];
      pos.push(x, r * ca, r * sa);
      uv.push(t * 8, p / np);
    }
  }
  for (let s = 0; s < segs; s++) {
    for (let p = 0; p < np; p++) {
      const p2 = (p + 1) % np;
      const a = s * np + p, b = s * np + p2, c = (s + 1) * np + p, d = (s + 1) * np + p2;
      idx.push(a, b, c, b, d, c);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

// Hat brim: radial wavy disc.
function hatBrimGeo(r0 = 0.132, r1 = 0.425, rings = 7, radial = 40) {
  const pos = [], uv = [], idx = [];
  for (let j = 0; j <= rings; j++) {
    const t = j / rings;
    const r = r0 + (r1 - r0) * t;
    for (let i = 0; i <= radial; i++) {
      const a = (i / radial) * TAU;
      const wave = Math.sin(a * 5 + 0.75) * 0.55 + Math.sin(a * 3 - 0.5) * 0.45;
      const y = 0.032 - 0.088 * Math.pow(t, 1.75) + 0.04 * t * t * wave;
      // slight droop toward the back and lift at the front
      const tilt = -0.022 * Math.cos(a);
      pos.push(Math.cos(a) * r, y + tilt * t, Math.sin(a) * r);
      uv.push((i / radial) * 12, t * 3.2);
    }
  }
  for (let j = 0; j < rings; j++) {
    for (let i = 0; i < radial; i++) {
      const a = j * (radial + 1) + i, b = a + 1, c = a + radial + 1, d = c + 1;
      idx.push(a, c, b, b, c, d);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

function latheGeo(profile, segments = 28) {
  const pts = profile.map(([r, y]) => new THREE.Vector2(r, y));
  return new THREE.LatheGeometry(pts, segments);
}

function addMerged(parent, geos, material, name, cast = true, receive = true) {
  if (!geos || !geos.length) return null;
  let geo;
  if (geos.length === 1) geo = geos[0];
  else {
    geo = mergeGeometries(geos, false);
    for (const g of geos) g.dispose();
    if (!geo) {
      console.warn('[cyclist] merge failed for', name);
      return null;
    }
  }
  const mesh = new THREE.Mesh(geo, material);
  mesh.name = name;
  mesh.castShadow = cast;
  mesh.receiveShadow = receive;
  parent.add(mesh);
  return mesh;
}

// ---------------------------------------------------------------------------
// Procedural canvas textures
// ---------------------------------------------------------------------------
function canvasTex(size, draw, repeat = [1, 1]) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');
  draw(g, size);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeat[0], repeat[1]);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function makeStrawTexture() {
  return canvasTex(128, (g, S) => {
    g.fillStyle = '#d8b160';
    g.fillRect(0, 0, S, S);
    for (let y = 0; y < S; y += 8) {
      const row = y / 8;
      g.fillStyle = row % 2 ? 'rgba(182,142,72,0.42)' : 'rgba(246,220,150,0.35)';
      g.fillRect(0, y, S, 4);
      g.fillStyle = 'rgba(118,86,38,0.34)';
      g.fillRect(0, y + 4, S, 2);
      for (let x = 0; x < S; x += 8) {
        g.fillStyle = (x / 8 + row) % 2 ? 'rgba(110,80,36,0.28)' : 'rgba(252,232,174,0.3)';
        g.fillRect(x + (row % 2) * 4, y, 2.5, 6);
      }
    }
  });
}

function makeWickerTexture() {
  return canvasTex(128, (g, S) => {
    g.fillStyle = '#b07c42';
    g.fillRect(0, 0, S, S);
    const rows = 8;
    const rh = S / rows;
    for (let r = 0; r < rows; r++) {
      const y = r * rh;
      // woven horizontal strands
      for (let x = 0; x < S; x += 16) {
        const off = (r % 2) * 8;
        const grad = g.createLinearGradient(x + off, y, x + off + 16, y);
        grad.addColorStop(0, '#8a5f30');
        grad.addColorStop(0.25, '#d2a361');
        grad.addColorStop(0.6, '#c4924e');
        grad.addColorStop(1, '#7d5429');
        g.fillStyle = grad;
        g.fillRect(x + off, y + 2, 15, rh - 4);
      }
      // vertical warp hints
      for (let x = 0; x < S; x += 8) {
        g.fillStyle = (r % 2) ? 'rgba(70,45,20,0.34)' : 'rgba(240,206,150,0.24)';
        g.fillRect(x, y + rh * 0.34, 4, rh * 0.38);
      }
      g.fillStyle = 'rgba(58,36,14,0.5)';
      g.fillRect(0, y + rh - 2, S, 2.5);
    }
  });
}

function makeGlowTexture() {
  return canvasTex(128, (g, S) => {
    const grad = g.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
    grad.addColorStop(0, 'rgba(255,244,210,1)');
    grad.addColorStop(0.18, 'rgba(255,214,130,0.85)');
    grad.addColorStop(0.45, 'rgba(255,170,70,0.32)');
    grad.addColorStop(1, 'rgba(255,140,40,0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, S, S);
  });
}

// 2-bone IK. Writes knee point and clamped end point into out.
function solveTwoBone(ax, ay, az, bx, by, bz, L1, L2, px, py, pz, out) {
  let dx = bx - ax, dy = by - ay, dz = bz - az;
  let d = Math.hypot(dx, dy, dz);
  if (d < 1e-4) { dx = 0; dy = -1; dz = 0; d = 1e-4; }
  const reach = L1 + L2 - 0.004;
  const minReach = Math.abs(L1 - L2) + 0.02;
  const dc = clamp(d, minReach, reach);
  const ux = dx / d, uy = dy / d, uz = dz / d;
  // pole perpendicular to the bone axis
  let qx = px - ux * (px * ux + py * uy + pz * uz);
  let qy = py - uy * (px * ux + py * uy + pz * uz);
  let qz = pz - uz * (px * ux + py * uy + pz * uz);
  const ql = Math.hypot(qx, qy, qz) || 1;
  qx /= ql; qy /= ql; qz /= ql;
  const cosA = clamp((L1 * L1 + dc * dc - L2 * L2) / (2 * L1 * dc), -1, 1);
  const sinA = Math.sqrt(Math.max(0, 1 - cosA * cosA));
  out.kx = ax + ux * L1 * cosA + qx * L1 * sinA;
  out.ky = ay + uy * L1 * cosA + qy * L1 * sinA;
  out.kz = az + uz * L1 * cosA + qz * L1 * sinA;
  out.ex = ax + ux * dc;
  out.ey = ay + uy * dc;
  out.ez = az + uz * dc;
}

// Point a unit-Y segment mesh (spans y 0..1) from a to b.
function placeSegment(mesh, ax, ay, az, bx, by, bz) {
  const dx = bx - ax, dy = by - ay, dz = bz - az;
  const len = Math.hypot(dx, dy, dz) || 1e-5;
  mesh.position.set(ax, ay, az);
  _dir.set(dx / len, dy / len, dz / len);
  mesh.quaternion.setFromUnitVectors(UP, _dir);
  mesh.scale.set(1, len, 1);
}

// Segment geometry: tapered cylinder spanning y 0..1 (bottom at joint a).
function limbGeo(rBottom, rTop, radial = 12) {
  const g = new THREE.CylinderGeometry(rTop, rBottom, 1, radial, 1, false);
  g.translate(0, 0.5, 0);
  return g;
}

// ---------------------------------------------------------------------------
// createCyclist
// ---------------------------------------------------------------------------
export function createCyclist(scene) {
  const root = new THREE.Group();
  root.name = 'cyclist';
  root.rotation.order = 'YXZ';
  scene.add(root);

  // ---- Materials ----------------------------------------------------------
  const strawTex = makeStrawTexture();
  const strawCrownTex = strawTex.clone();
  strawCrownTex.repeat.set(5, 2.2);
  strawCrownTex.needsUpdate = true;
  const wickerTex = makeWickerTexture();
  wickerTex.repeat.set(4, 2);
  const glowTex = makeGlowTexture();

  const MAT = {
    frame: new THREE.MeshPhysicalMaterial({
      color: 0x156d65, metalness: 0.55, roughness: 0.3, clearcoat: 0.75, clearcoatRoughness: 0.22, envMapIntensity: 1.1,
    }),
    frameDeep: new THREE.MeshPhysicalMaterial({
      color: 0x0e4f4b, metalness: 0.55, roughness: 0.34, clearcoat: 0.6, clearcoatRoughness: 0.25, envMapIntensity: 1.0,
    }),
    cream: new THREE.MeshPhysicalMaterial({
      color: 0xf2e3c1, metalness: 0.08, roughness: 0.36, clearcoat: 0.55, clearcoatRoughness: 0.25, envMapIntensity: 0.95,
    }),
    creamFender: new THREE.MeshPhysicalMaterial({
      color: 0xf2e3c1, metalness: 0.08, roughness: 0.38, clearcoat: 0.5, clearcoatRoughness: 0.28, envMapIntensity: 0.95, side: THREE.DoubleSide,
    }),
    chrome: new THREE.MeshStandardMaterial({ color: 0xd8dde2, metalness: 0.95, roughness: 0.2, envMapIntensity: 1.5 }),
    brass: new THREE.MeshStandardMaterial({
      color: 0xdaa84c, metalness: 0.88, roughness: 0.26, emissive: 0x2a1a04, emissiveIntensity: 0.55, envMapIntensity: 1.5,
    }),
    leather: new THREE.MeshPhysicalMaterial({
      color: 0x95552c, metalness: 0.02, roughness: 0.58, clearcoat: 0.28, clearcoatRoughness: 0.5, sheen: 0.25, sheenColor: new THREE.Color(0xffc18a), envMapIntensity: 0.8,
    }),
    leatherDark: new THREE.MeshPhysicalMaterial({
      color: 0x74401f, metalness: 0.02, roughness: 0.62, clearcoat: 0.22, clearcoatRoughness: 0.55, envMapIntensity: 0.8,
    }),
    rubber: new THREE.MeshStandardMaterial({ color: 0x1f2024, metalness: 0.0, roughness: 0.9 }),
    whitewall: new THREE.MeshStandardMaterial({ color: 0xf2ead6, metalness: 0.0, roughness: 0.72, side: THREE.DoubleSide }),
    darkSteel: new THREE.MeshStandardMaterial({ color: 0x35383c, metalness: 0.75, roughness: 0.46 }),
    wicker: new THREE.MeshStandardMaterial({ map: wickerTex, color: 0xffffff, roughness: 0.84, metalness: 0.0, side: THREE.DoubleSide }),
    strawCrown: new THREE.MeshStandardMaterial({ map: strawCrownTex, color: 0xffffff, roughness: 0.82, metalness: 0.0 }),
    strawBrim: new THREE.MeshStandardMaterial({ map: strawTex, color: 0xffffff, roughness: 0.84, metalness: 0.0, side: THREE.DoubleSide }),
    shirt: new THREE.MeshPhysicalMaterial({
      color: 0xf7eed8, metalness: 0.0, roughness: 0.82, sheen: 0.7, sheenColor: new THREE.Color(0xffeccb), sheenRoughness: 0.55, envMapIntensity: 0.6,
    }),
    shirtShade: new THREE.MeshPhysicalMaterial({
      color: 0xeadcbd, metalness: 0.0, roughness: 0.84, sheen: 0.5, sheenColor: new THREE.Color(0xffe9c4), sheenRoughness: 0.6, envMapIntensity: 0.6,
    }),
    trousers: new THREE.MeshStandardMaterial({ color: 0x1e3f45, metalness: 0.0, roughness: 0.86 }),
    boots: new THREE.MeshPhysicalMaterial({ color: 0x7a4827, metalness: 0.02, roughness: 0.52, clearcoat: 0.35, clearcoatRoughness: 0.4, envMapIntensity: 0.85 }),
    bootSole: new THREE.MeshStandardMaterial({ color: 0x33231a, roughness: 0.88 }),
    skin: new THREE.MeshStandardMaterial({ color: 0xe9b78e, roughness: 0.66, metalness: 0.0 }),
    skinWarm: new THREE.MeshStandardMaterial({ color: 0xe3a67b, roughness: 0.68, metalness: 0.0 }),
    blush: new THREE.MeshStandardMaterial({ color: 0xe89a7c, roughness: 0.75, metalness: 0.0 }),
    hair: new THREE.MeshStandardMaterial({ color: 0x3a2618, roughness: 0.72, metalness: 0.0 }),
    eye: new THREE.MeshStandardMaterial({ color: 0x241710, roughness: 0.22, metalness: 0.0 }),
    mouth: new THREE.MeshStandardMaterial({ color: 0x9c4d3c, roughness: 0.6 }),
    ribbon: new THREE.MeshPhysicalMaterial({
      color: 0xd62f2a, roughness: 0.56, metalness: 0.0, sheen: 0.9, sheenColor: new THREE.Color(0xff9d62), sheenRoughness: 0.42, side: THREE.DoubleSide, envMapIntensity: 0.8,
    }),
    ribbonVertex: new THREE.MeshPhysicalMaterial({
      color: 0xffffff, vertexColors: true, roughness: 0.56, metalness: 0.0, sheen: 0.9, sheenColor: new THREE.Color(0xff9d62), sheenRoughness: 0.42, side: THREE.DoubleSide, envMapIntensity: 0.8,
    }),
    lens: new THREE.MeshStandardMaterial({ color: 0xfff0c2, emissive: 0xffc76a, emissiveIntensity: 2.6, roughness: 0.18, metalness: 0.1 }),
    reflectorRed: new THREE.MeshStandardMaterial({ color: 0xc41c14, emissive: 0xb0160f, emissiveIntensity: 0.75, roughness: 0.28, metalness: 0.1 }),
    reflectorAmber: new THREE.MeshStandardMaterial({ color: 0xffa32e, emissive: 0xff8a18, emissiveIntensity: 0.85, roughness: 0.3, metalness: 0.05 }),
    petal: new THREE.MeshStandardMaterial({ color: 0xf7b82c, emissive: 0x3a2400, emissiveIntensity: 0.5, roughness: 0.58, metalness: 0.0, side: THREE.DoubleSide }),
    flowerCenter: new THREE.MeshStandardMaterial({ color: 0x4f2f14, roughness: 0.92, metalness: 0.0 }),
    stem: new THREE.MeshStandardMaterial({ color: 0x4c8237, roughness: 0.75, metalness: 0.0 }),
    linen: new THREE.MeshStandardMaterial({ color: 0xefe2c6, roughness: 0.88, side: THREE.DoubleSide }),
    gold: new THREE.MeshStandardMaterial({
      color: 0xe6b44e, metalness: 0.86, roughness: 0.24, emissive: 0x4a2c06, emissiveIntensity: 0.65, envMapIntensity: 1.5,
    }),
  };
  MAT.ribbon.shadowSide = THREE.DoubleSide;
  MAT.ribbonVertex.shadowSide = THREE.DoubleSide;
  MAT.creamFender.shadowSide = THREE.DoubleSide;
  MAT.strawBrim.shadowSide = THREE.DoubleSide;
  MAT.wicker.shadowSide = THREE.DoubleSide;
  MAT.linen.shadowSide = THREE.DoubleSide;

  // =========================================================================
  // BICYCLE
  // =========================================================================
  const frame = new THREE.Group();
  frame.name = 'bicycle';
  root.add(frame);

  // ---- Wheels -------------------------------------------------------------
  function buildWheel(isRear) {
    const g = new THREE.Group();
    // tyre
    const tyre = new THREE.Mesh(wheelTorus(TIRE_R, TIRE_TUBE, 10, 40), MAT.rubber);
    tyre.castShadow = true;
    tyre.receiveShadow = true;
    g.add(tyre);
    // whitewalls (flat rings just proud of the tyre sidewall)
    const wwGeos = [];
    for (const sgn of [1, -1]) {
      const ring = new THREE.RingGeometry(0.288, 0.322, 36);
      ring.rotateY(Math.PI / 2);
      ring.translate(sgn * 0.0305, 0, 0);
      wwGeos.push(ring);
    }
    const ww = addMerged(g, wwGeos, MAT.whitewall, 'whitewall');
    ww.castShadow = false;
    // rim
    const rimGeos = [];
    const rim = wheelTorus(0.281, 0.011, 7, 36);
    rimGeos.push(rim);
    const rimInner = wheelTorus(0.293, 0.005, 5, 28);
    rimGeos.push(rimInner);
    addMerged(g, rimGeos, MAT.chrome, 'rim');
    // spokes
    const spokeGeos = [];
    const SPOKES = 18;
    for (let i = 0; i < SPOKES; i++) {
      const a = (i / SPOKES) * TAU + 0.12;
      const side = i % 2 === 0 ? 1 : -1;
      const ha = a + 0.55;
      const hx = side * 0.036, hy = Math.cos(ha) * 0.026, hz = Math.sin(ha) * 0.026;
      const rx = side * 0.006, ry = Math.cos(a) * 0.283, rz = Math.sin(a) * 0.283;
      spokeGeos.push(tubeGeo(hx, hy, hz, rx, ry, rz, 0.0032, 0.0026, 5));
    }
    addMerged(g, spokeGeos, MAT.chrome, 'spokes');
    // hub
    const hubGeos = [];
    const hubBody = new THREE.CylinderGeometry(0.028, 0.028, 0.1, 10, 1);
    hubBody.rotateZ(Math.PI / 2);
    hubGeos.push(hubBody);
    for (const sgn of [1, -1]) {
      const fl = new THREE.CylinderGeometry(0.043, 0.043, 0.012, 12, 1);
      fl.rotateZ(Math.PI / 2);
      fl.translate(sgn * 0.037, 0, 0);
      hubGeos.push(fl);
      const nut = new THREE.CylinderGeometry(0.015, 0.015, 0.02, 6, 1);
      nut.rotateZ(Math.PI / 2);
      nut.translate(sgn * 0.072, 0, 0);
      hubGeos.push(nut);
    }
    addMerged(g, hubGeos, MAT.chrome, 'hub');
    // amber spoke reflector (makes the spin readable)
    const refl = new THREE.Mesh(boxGeo(0.05, -0.17, 0.205, 0.016, 0.05, 0.032), MAT.reflectorAmber);
    refl.castShadow = false;
    g.add(refl);
    // valve stem
    const valve = new THREE.Mesh(tubeGeo(0, 0.15, 0.235, 0, 0.235, 0.16, 0.0045, 0.0045, 6), MAT.chrome);
    valve.castShadow = false;
    g.add(valve);
    if (isRear) {
      // rear sprocket
      const spGeos = [];
      const sp = new THREE.TorusGeometry(0.042, 0.0065, 5, 18);
      sp.rotateY(Math.PI / 2);
      sp.translate(0.082, 0, 0);
      spGeos.push(sp);
      const spDisc = new THREE.CylinderGeometry(0.036, 0.036, 0.006, 14, 1);
      spDisc.rotateZ(Math.PI / 2);
      spDisc.translate(0.082, 0, 0);
      spGeos.push(spDisc);
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * TAU;
        spGeos.push(boxGeo(0.082, Math.cos(a) * 0.047, Math.sin(a) * 0.047, 0.008, 0.016, 0.011, a, 0, 0));
      }
      addMerged(g, spGeos, MAT.darkSteel, 'sprocket');
    }
    return g;
  }

  const rearWheel = buildWheel(true);
  rearWheel.position.copy(REAR_AXLE);
  frame.add(rearWheel);

  // ---- Steering assembly (pivot at head tube) -----------------------------
  const steerPivot = new THREE.Group();
  steerPivot.name = 'steering';
  steerPivot.position.copy(STEER_PIVOT);
  frame.add(steerPivot);
  const steerContent = new THREE.Group();
  steerContent.position.copy(STEER_PIVOT).multiplyScalar(-1);
  steerPivot.add(steerContent);

  const frontWheel = buildWheel(false);
  frontWheel.position.copy(FRONT_AXLE);
  steerContent.add(frontWheel);

  // ---- Frame tubes (teal) -------------------------------------------------
  {
    const teal = [];
    // head tube
    teal.push(tubeGeo(HEAD_BOT.x, HEAD_BOT.y, HEAD_BOT.z, HEAD_TOP.x + 0.01, HEAD_TOP.y - 0.03, HEAD_TOP.z - 0.005, 0.03, 0.028, 12));
    // top tube (slight gentle curve)
    teal.push(curveTubeGeo([
      [0, 0.852, 0.215], [0, 0.862, 0.05], [0, 0.878, -0.13], [0, 0.9, -0.33], [0, 0.905, -0.385],
    ], 0.024, 22, 10));
    // down tube
    teal.push(curveTubeGeo([
      [0, 0.735, -0.443], [0, 0.63, -0.33], [0, 0.47, -0.13], [0, 0.345, 0.035], [0, 0.318, 0.065],
    ], 0.026, 22, 10));
    // seat tube
    teal.push(tubeGeo(0, 0.315, 0.068, 0, 0.855, 0.235, 0.025, 0.024, 12));
    // seat stays (paired)
    for (const s of [-1, 1]) {
      teal.push(tubeGeo(s * 0.02, 0.842, 0.235, s * 0.062, 0.365, 0.565, 0.0115, 0.009, 8));
      // chain stays (paired)
      teal.push(tubeGeo(s * 0.04, 0.315, 0.082, s * 0.064, 0.36, 0.565, 0.013, 0.011, 8));
      // seat stay bridge-ish dropout
      teal.push(boxGeo(s * 0.068, 0.36, 0.57, 0.012, 0.06, 0.055));
    }
    // bottom bracket shell
    const bbShell = new THREE.CylinderGeometry(0.036, 0.036, 0.12, 12, 1);
    bbShell.rotateZ(Math.PI / 2);
    bbShell.translate(BB.x, BB.y, BB.z);
    teal.push(bbShell);
    addMerged(frame, teal, MAT.frame, 'frame-tubes');
  }

  // ---- Frame cream / chrome / brass details --------------------------------
  {
    // rear fender
    const fender = fenderGeo(0.402, 0.052, -0.76, 1.93, 36);
    fender.translate(0, REAR_AXLE.y, REAR_AXLE.z);
    addMerged(frame, [fender], MAT.creamFender, 'rear-fender');

    // cream pinstripe panels on the frame? head tube band
    const creamBits = [];
    creamBits.push(tubeGeo(0, 0.875, -0.39, 0, 0.9, -0.383, 0.0335, 0.0335, 14));
    creamBits.push(tubeGeo(0, 0.715, -0.458, 0, 0.74, -0.452, 0.0335, 0.0335, 14));
    addMerged(frame, creamBits, MAT.cream, 'cream-bands');

    const chromeBits = [];
    // seat post
    chromeBits.push(tubeGeo(0, 0.845, 0.232, 0, 0.95, 0.282, 0.0125, 0.0125, 10));
    // saddle clamp
    const clamp = new THREE.CylinderGeometry(0.019, 0.019, 0.075, 10, 1);
    clamp.rotateZ(Math.PI / 2);
    clamp.translate(0, 0.948, 0.282);
    chromeBits.push(clamp);
    // rear fender stays
    for (const s of [-1, 1]) {
      chromeBits.push(tubeGeo(s * 0.07, 0.36, 0.575, s * 0.062, 0.30, 0.965, 0.0055, 0.0055, 6));
      chromeBits.push(tubeGeo(s * 0.07, 0.36, 0.575, s * 0.062, 0.63, 0.30, 0.0055, 0.0055, 6));
    }
    // chain
    chromeBits.push(tubeGeo(0.082, 0.393, 0.07, 0.082, 0.401, 0.575, 0.0058, 0.0058, 6));
    chromeBits.push(tubeGeo(0.082, 0.227, 0.07, 0.082, 0.319, 0.575, 0.0058, 0.0058, 6));
    // rear reflector bezel
    chromeBits.push(boxGeo(0, 0.278, 0.982, 0.082, 0.062, 0.014, -0.18, 0, 0));
    addMerged(frame, chromeBits, MAT.chrome, 'frame-chrome');

    // springs under the saddle
    const springGeos = [];
    for (const s of [-1, 1]) {
      springGeos.push(helixGeo(s * 0.072, 0.895, 0.375, 0.018, 0.085, 3.2, 0.0048, 26));
      springGeos.push(tubeGeo(s * 0.072, 0.9, 0.375, s * 0.045, 0.948, 0.30, 0.006, 0.006, 6));
    }
    springGeos.push(tubeGeo(-0.07, 0.985, 0.395, 0.07, 0.985, 0.395, 0.008, 0.008, 6));
    addMerged(frame, springGeos, MAT.chrome, 'saddle-springs');

    // rear reflector jewel
    const refl = new THREE.Mesh(boxGeo(0, 0.278, 0.99, 0.06, 0.044, 0.012, -0.18, 0, 0), MAT.reflectorRed);
    refl.castShadow = false;
    frame.add(refl);

    // brass head badge on head tube front
    const badge = new THREE.Group();
    const badgeDisc = new THREE.CylinderGeometry(0.03, 0.03, 0.008, 16, 1);
    badgeDisc.rotateX(Math.PI / 2);
    const bm1 = new THREE.Mesh(badgeDisc, MAT.brass);
    bm1.position.set(0, 0.825, -0.446);
    badge.add(bm1);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * TAU;
      const ray = new THREE.Mesh(boxGeo(0, 0, 0, 0.008, 0.018, 0.006), MAT.brass);
      ray.position.set(Math.cos(a) * 0.038, 0.825 + Math.sin(a) * 0.038, -0.444);
      ray.rotation.z = a - Math.PI / 2;
      badge.add(ray);
    }
    frame.add(badge);
  }

  // ---- Saddle (tan leather, vintage cruiser) --------------------------------
  {
    const leather = [];
    leather.push(sphereGeo(0, 0.98, 0.345, 1, 0.113, 0.043, 0.115, 14, 9));
    leather.push(sphereGeo(0, 0.978, 0.275, 1, 0.09, 0.039, 0.125, 12, 8));
    leather.push(sphereGeo(0, 0.972, 0.185, 1, 0.053, 0.035, 0.115, 11, 7));
    leather.push(sphereGeo(0, 0.962, 0.125, 1, 0.037, 0.028, 0.06, 9, 6));
    addMerged(frame, leather, MAT.leather, 'saddle');
    // rivets
    const rivets = [];
    for (let i = 0; i < 6; i++) {
      const a = Math.PI * 0.18 + (i / 5) * Math.PI * 0.64;
      rivets.push(sphereGeo(Math.cos(a) * 0.098, 0.99, 0.43 - Math.sin(a) * 0.075, 0.0085, 1, 1, 1, 5, 4));
    }
    addMerged(frame, rivets, MAT.brass, 'saddle-rivets', false, false);
    // underside stiffener
    addMerged(frame, [boxGeo(0, 0.94, 0.32, 0.14, 0.018, 0.16)], MAT.leatherDark, 'saddle-base');
  }

  // ---- Crankset, chainring ------------------------------------------------
  const crankGroup = new THREE.Group();
  crankGroup.position.copy(BB);
  root.add(crankGroup);
  {
    const chromeCrank = [];
    // spindle
    const spindle = new THREE.CylinderGeometry(0.017, 0.017, 0.22, 12, 1);
    spindle.rotateZ(Math.PI / 2);
    chromeCrank.push(spindle);
    // right crank arm (along +Y), left along -Y
    chromeCrank.push(tubeGeo(0.095, 0, 0, 0.115, CRANK_LEN, 0, 0.014, 0.011, 8));
    chromeCrank.push(sphereGeo(0.115, CRANK_LEN, 0, 0.016, 1, 1, 1, 8, 6));
    chromeCrank.push(tubeGeo(-0.095, 0, 0, -0.115, -CRANK_LEN, 0, 0.014, 0.011, 8));
    chromeCrank.push(sphereGeo(-0.115, -CRANK_LEN, 0, 0.016, 1, 1, 1, 8, 6));
    // chainring (right side) with spider & teeth
    const ring = new THREE.TorusGeometry(0.082, 0.0085, 7, 32);
    ring.rotateY(Math.PI / 2);
    ring.translate(0.082, 0, 0);
    chromeCrank.push(ring);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * TAU + 0.2;
      chromeCrank.push(tubeGeo(0.082, 0, 0, 0.082, Math.cos(a) * 0.08, Math.sin(a) * 0.08, 0.0075, 0.006, 6));
    }
    addMerged(crankGroup, chromeCrank, MAT.chrome, 'crank');
    // teeth (dark steel)
    const teeth = [];
    for (let i = 0; i < 22; i++) {
      const a = (i / 22) * TAU;
      teeth.push(boxGeo(0.082, Math.cos(a) * 0.093, Math.sin(a) * 0.093, 0.009, 0.017, 0.011, a, 0, 0));
    }
    addMerged(crankGroup, teeth, MAT.darkSteel, 'chainring-teeth');
    // chainguard-ish cream crescent above the ring (static, on frame)
    addMerged(frame, [boxGeo(0.104, 0.345, 0.07, 0.008, 0.022, 0.12, 0.0, 0, 0.0)], MAT.cream, 'chain-guard', true, true);
  }

  // ---- Pedals (positioned in root space each frame) ------------------------
  function buildPedal() {
    const g = new THREE.Group();
    const chromeP = [];
    const axle = new THREE.CylinderGeometry(0.007, 0.007, 0.09, 8, 1);
    axle.rotateZ(Math.PI / 2);
    axle.translate(-0.02, 0, 0);
    chromeP.push(axle);
    chromeP.push(boxGeo(0, 0, 0, 0.088, 0.012, 0.062));
    addMerged(g, chromeP, MAT.chrome, 'pedal-cage');
    const rubberP = [];
    rubberP.push(boxGeo(0, 0.011, 0, 0.074, 0.009, 0.052));
    rubberP.push(boxGeo(0, -0.011, 0, 0.074, 0.009, 0.052));
    for (let i = -2; i <= 2; i++) rubberP.push(boxGeo(i * 0.016, 0.012, 0, 0.006, 0.014, 0.064));
    addMerged(g, rubberP, MAT.rubber, 'pedal-rubber');
    const amber = [];
    amber.push(boxGeo(0, 0.0, 0.034, 0.06, 0.022, 0.008));
    amber.push(boxGeo(0, 0.0, -0.034, 0.06, 0.022, 0.008));
    addMerged(g, amber, MAT.reflectorAmber, 'pedal-reflector', false, false);
    return g;
  }
  const pedalR = buildPedal();
  const pedalL = buildPedal();
  root.add(pedalR, pedalL);
  const basketFlowers = [];

  // ---- Steering assembly: fork, handlebar, fender, basket, lamp, bell ------
  {
    const teal = [];
    // fork crown
    const crown = new THREE.CylinderGeometry(0.02, 0.02, 0.125, 10, 1);
    crown.rotateZ(Math.PI / 2);
    crown.translate(0, 0.715, -0.462);
    teal.push(crown);
    // fork blades
    for (const s of [-1, 1]) {
      teal.push(curveTubeGeo([
        [s * 0.056, 0.715, -0.462], [s * 0.062, 0.63, -0.487], [s * 0.064, 0.52, -0.525],
        [s * 0.062, 0.43, -0.555], [s * 0.06, FRONT_AXLE.y, FRONT_AXLE.z],
      ], 0.0135, 20, 9));
    }
    addMerged(steerContent, teal, MAT.frame, 'fork');

    // chrome steerer / stem / handlebar / stays
    const chrome = [];
    chrome.push(tubeGeo(0, 0.94, -0.39, 0, 1.002, -0.43, 0.015, 0.015, 10));
    chrome.push(tubeGeo(0, 1.002, -0.43, 0, 1.012, -0.445, 0.016, 0.016, 10));
    const barClamp = new THREE.CylinderGeometry(0.022, 0.022, 0.075, 12, 1);
    barClamp.rotateZ(Math.PI / 2);
    barClamp.translate(0, 1.012, -0.445);
    chrome.push(barClamp);
    // swept-back cruiser bar
    chrome.push(curveTubeGeo([
      [-0.342, 1.046, -0.185], [-0.322, 1.052, -0.265], [-0.262, 1.052, -0.342], [-0.162, 1.035, -0.412],
      [-0.06, 1.018, -0.44], [0, 1.012, -0.446], [0.06, 1.018, -0.44], [0.162, 1.035, -0.412],
      [0.262, 1.052, -0.342], [0.322, 1.052, -0.265], [0.342, 1.046, -0.185],
    ], 0.0135, 44, 9));
    // front fender stays
    for (const s of [-1, 1]) {
      chrome.push(tubeGeo(s * 0.068, 0.36, -0.575, s * 0.054, 0.27, -0.945, 0.0055, 0.0055, 6));
      chrome.push(tubeGeo(s * 0.068, 0.36, -0.575, s * 0.054, 0.62, -0.29, 0.0055, 0.0055, 6));
    }
    // basket support struts
    for (const s of [-1, 1]) {
      chrome.push(tubeGeo(s * 0.075, 0.795, -0.76, s * 0.066, 0.37, -0.575, 0.006, 0.006, 6));
      chrome.push(tubeGeo(s * 0.14, 1.0, -0.57, s * 0.13, 1.02, -0.44, 0.006, 0.006, 6));
    }
    // headlamp bracket
    chrome.push(tubeGeo(0, 1.0, -0.82, 0, 0.99, -0.855, 0.008, 0.008, 6));
    // bell clamp
    chrome.push(tubeGeo(-0.155, 1.04, -0.412, -0.155, 1.055, -0.412, 0.018, 0.018, 8));
    addMerged(steerContent, chrome, MAT.chrome, 'steer-chrome');

    // front fender (cream)
    const ff = fenderGeo(0.402, 0.052, -1.78, 0.86, 34);
    ff.translate(0, FRONT_AXLE.y, FRONT_AXLE.z);
    addMerged(steerContent, [ff], MAT.creamFender, 'front-fender');

    // leather grips
    const grips = [];
    for (const s of [-1, 1]) {
      const a = [s * 0.285, 1.051, -0.34];
      const b = [s * 0.347, 1.045, -0.178];
      grips.push(tubeGeo(a[0], a[1], a[2], b[0], b[1], b[2], 0.0235, 0.0225, 10));
      // grip end cap
      grips.push(sphereGeo(b[0], b[1], b[2], 0.0235, 1, 1, 1, 8, 6));
      // ribbed rings
      for (let i = 1; i <= 3; i++) {
        const t = i / 4;
        const x = lerp(a[0], b[0], t), y = lerp(a[1], b[1], t), z = lerp(a[2], b[2], t);
        const ring = new THREE.TorusGeometry(0.0245, 0.005, 5, 10);
        // orient ring along grip axis (approx z)
        ring.rotateX(Math.PI / 2);
        ring.rotateY(-s * 0.32);
        ring.translate(x, y, z);
        grips.push(ring);
      }
    }
    addMerged(steerContent, grips, MAT.leather, 'grips');

    // brass bell
    const bellGeos = [];
    const dome = new THREE.SphereGeometry(0.038, 14, 8, 0, TAU, 0, Math.PI * 0.56);
    dome.scale(1, 0.95, 1);
    dome.translate(-0.155, 1.062, -0.412);
    bellGeos.push(dome);
    const bellBase = new THREE.CylinderGeometry(0.036, 0.04, 0.012, 12, 1);
    bellBase.translate(-0.155, 1.058, -0.412);
    bellGeos.push(bellBase);
    bellGeos.push(sphereGeo(-0.155, 1.095, -0.412, 0.009, 1, 1, 1, 6, 4));
    bellGeos.push(tubeGeo(-0.192, 1.062, -0.42, -0.212, 1.052, -0.43, 0.005, 0.004, 6));
    bellGeos.push(sphereGeo(-0.214, 1.05, -0.432, 0.009, 1, 1, 1, 6, 4));
    addMerged(steerContent, bellGeos, MAT.brass, 'bell');

    // ---- wicker basket ----
    const basketG = new THREE.Group();
    basketG.position.set(0, 0, 0);
    steerContent.add(basketG);
    const wickerGeos = [];
    const body = new THREE.CylinderGeometry(0.2, 0.152, 0.24, 22, 2, true);
    body.scale(1, 1, 0.68);
    body.translate(0, 0.905, -0.688);
    wickerGeos.push(body);
    const bottomDisc = new THREE.CylinderGeometry(0.152, 0.146, 0.018, 18, 1, false);
    bottomDisc.scale(1, 1, 0.68);
    bottomDisc.translate(0, 0.79, -0.688);
    wickerGeos.push(bottomDisc);
    const rimRing = new THREE.TorusGeometry(0.203, 0.017, 7, 26);
    rimRing.rotateX(Math.PI / 2);
    rimRing.scale(1, 1, 0.68);
    rimRing.translate(0, 1.025, -0.688);
    wickerGeos.push(rimRing);
    const baseRing = new THREE.TorusGeometry(0.155, 0.012, 6, 22);
    baseRing.rotateX(Math.PI / 2);
    baseRing.scale(1, 1, 0.68);
    baseRing.translate(0, 0.798, -0.688);
    wickerGeos.push(baseRing);
    addMerged(steerContent, wickerGeos, MAT.wicker, 'basket');

    // linen liner peeking over the rim
    const liner = new THREE.CylinderGeometry(0.188, 0.168, 0.075, 18, 1, true);
    liner.scale(1, 1, 0.68);
    liner.translate(0, 1.005, -0.688);
    addMerged(steerContent, [liner], MAT.linen, 'basket-liner');

    // leather rim loops
    const loops = [];
    for (const s of [-1, 1]) {
      for (const off of [-0.045, 0.045]) {
        const loop = new THREE.TorusGeometry(0.028, 0.007, 5, 10);
        loop.rotateY(Math.PI / 2);
        loop.translate(s * 0.195, 1.035, -0.688 + off);
        loops.push(loop);
      }
    }
    addMerged(steerContent, loops, MAT.leatherDark, 'basket-loops');

    // ---- headlamp ----
    const lampGeos = [];
    const lampBody = new THREE.CylinderGeometry(0.056, 0.044, 0.105, 18, 1);
    lampBody.rotateX(Math.PI / 2);
    lampBody.scale(1, 1.08, 1);
    lampBody.translate(0, 0.99, -0.868);
    lampGeos.push(lampBody);
    const bezel = new THREE.TorusGeometry(0.055, 0.008, 7, 20);
    bezel.translate(0, 0.99, -0.922);
    lampGeos.push(bezel);
    const lampCollar = new THREE.CylinderGeometry(0.04, 0.046, 0.03, 12, 1);
    lampCollar.rotateX(Math.PI / 2);
    lampCollar.translate(0, 0.99, -0.808);
    lampGeos.push(lampCollar);
    addMerged(steerContent, lampGeos, MAT.brass, 'headlamp');
    const lens = new THREE.Mesh(new THREE.CircleGeometry(0.05, 24), MAT.lens);
    lens.position.set(0, 0.99, -0.925);
    lens.rotation.y = Math.PI;
    lens.scale.set(1, 1.08, 1);
    steerContent.add(lens);
    const glowMat = new THREE.SpriteMaterial({
      map: glowTex, color: 0xffd88f, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
    });
    const glow = new THREE.Sprite(glowMat);
    glow.position.set(0, 0.99, -0.96);
    glow.scale.set(0.62, 0.62, 1);
    steerContent.add(glow);

    // ---- mini sunflowers in the basket ----
    const flowers = basketFlowers;
    const flowerSpecs = [
      { base: [-0.08, 0.86, -0.69], head: [-0.19, 1.18, -0.65], face: [-0.35, 0.28, 0.9], size: 1.04, phase: 0.0 },
      { base: [0.085, 0.86, -0.70], head: [0.205, 1.22, -0.67], face: [0.42, 0.22, 0.88], size: 1.12, phase: 1.9 },
      { base: [0.0, 0.86, -0.72], head: [0.03, 1.32, -0.73], face: [0.06, 0.42, 0.9], size: 1.2, phase: 3.6 },
      { base: [0.03, 0.86, -0.6], head: [0.10, 1.07, -0.74], face: [0.18, 0.28, 0.94], size: 0.92, phase: 5.1 },
    ];
    for (const spec of flowerSpecs) {
      const fl = new THREE.Group();
      const b = spec.base, h = spec.head;
      const stemPts = [
        [b[0], b[1], b[2]],
        [lerp(b[0], h[0], 0.35), lerp(b[1], h[1], 0.35), lerp(b[2], h[2], 0.35) - 0.025],
        [lerp(b[0], h[0], 0.72), lerp(b[1], h[1], 0.72), lerp(b[2], h[2], 0.72) - 0.015],
        [h[0], h[1] - 0.02, h[2] + 0.025],
      ];
      const stemG = [];
      stemG.push(curveTubeGeo(stemPts, 0.0085, 12, 5));
      // leaves along the stem
      for (const [tt, ang, side] of [[0.42, 0.5, 1], [0.62, 2.3, -1]]) {
        const px = lerp(b[0], h[0], tt), py = lerp(b[1], h[1], tt), pz = lerp(b[2], h[2], tt) - 0.02;
        const leaf = new THREE.SphereGeometry(1, 6, 4);
        leaf.scale(0.042 * spec.size, 0.007, 0.02 * spec.size);
        leaf.rotateZ(side * 0.55);
        leaf.rotateY(ang * side);
        leaf.translate(px + side * 0.035, py + 0.018, pz);
        stemG.push(leaf);
      }
      addMerged(fl, stemG, MAT.stem, 'flower-stem');
      // head group oriented to face direction
      const headG = new THREE.Group();
      headG.position.set(h[0], h[1], h[2]);
      const dirV = new THREE.Vector3(spec.face[0], spec.face[1], spec.face[2]).normalize();
      const baseQ = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), dirV);
      headG.quaternion.copy(baseQ);
      headG.scale.setScalar(spec.size);
      // petals
      const petals = [];
      const NP = 11;
      for (let i = 0; i < NP; i++) {
        const a = (i / NP) * TAU;
        const p = new THREE.SphereGeometry(1, 6, 4);
        p.scale(0.04, 0.016, 0.0068);
        p.translate(0.052, 0, 0);
        p.rotateZ(a);
        p.translate(0, 0, 0.004);
        petals.push(p);
      }
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * TAU + 0.3;
        const p = new THREE.SphereGeometry(1, 6, 4);
        p.scale(0.033, 0.014, 0.0065);
        p.translate(0.044, 0, 0);
        p.rotateZ(a);
        p.translate(0, 0, 0.011);
        petals.push(p);
      }
      addMerged(headG, petals, MAT.petal, 'flower-petals');
      // centre
      const centre = [];
      centre.push(sphereGeo(0, 0, 0.012, 0.043, 1, 1, 0.42, 10, 6));
      centre.push(sphereGeo(0, 0, 0.024, 0.03, 1, 1, 0.35, 8, 5));
      addMerged(headG, centre, MAT.flowerCenter, 'flower-centre');
      // calyx behind
      const calyx = [];
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * TAU;
        const p = new THREE.SphereGeometry(1, 5, 3);
        p.scale(0.028, 0.011, 0.005);
        p.translate(0.032, 0, 0);
        p.rotateZ(a);
        p.translate(0, 0, -0.008);
        calyx.push(p);
      }
      addMerged(headG, calyx, MAT.stem, 'flower-calyx');
      fl.add(headG);
      basketG.add(fl);
      flowers.push({ group: fl, head: headG, baseQ, phase: spec.phase });
    }
  }

  // =========================================================================
  // RIDER
  // =========================================================================
  const rider = new THREE.Group();
  rider.name = 'rider';
  root.add(rider);

  // ---- Pelvis / hips -------------------------------------------------------
  {
    const pelvis = [];
    pelvis.push(sphereGeo(0, 1.0, 0.255, 1, 0.168, 0.115, 0.145, 14, 9));
    pelvis.push(sphereGeo(0, 0.955, 0.30, 1, 0.14, 0.085, 0.11, 11, 7));
    addMerged(rider, pelvis, MAT.trousers, 'pelvis');
  }

  // ---- Torso group ---------------------------------------------------------
  const torsoGroup = new THREE.Group();
  torsoGroup.position.copy(TORSO_PIVOT);
  torsoGroup.name = 'torso';
  rider.add(torsoGroup);

  {
    // billowing cream shirt (lathe body, flattened front-to-back)
    const profile = [
      [0.155, -0.075], [0.195, -0.055], [0.185, -0.015], [0.168, 0.05], [0.17, 0.12],
      [0.186, 0.2], [0.203, 0.29], [0.214, 0.37], [0.208, 0.44], [0.186, 0.5],
      [0.145, 0.54], [0.09, 0.575], [0.0, 0.595],
    ];
    const shirtG = latheGeo(profile, 26);
    shirtG.scale(1, 1, 0.74);
    // gentle billow ripples on the lower hem
    const pa = shirtG.attributes.position;
    for (let i = 0; i < pa.count; i++) {
      const x = pa.getX(i), y = pa.getY(i), z = pa.getZ(i);
      if (y < 0.06) {
        const ang = Math.atan2(z / 0.74, x);
        const w = (0.06 - y) / 0.135;
        const ripple = 1 + 0.075 * Math.sin(ang * 6 + 0.7) * w;
        pa.setX(i, x * ripple);
        pa.setZ(i, z * ripple);
      }
    }
    shirtG.computeVertexNormals();
    const shirt = new THREE.Mesh(shirtG, MAT.shirt);
    shirt.name = 'shirt';
    shirt.castShadow = true;
    shirt.receiveShadow = true;
    torsoGroup.add(shirt);

    // collar
    const collar = new THREE.TorusGeometry(0.078, 0.022, 7, 18);
    collar.rotateX(Math.PI / 2);
    collar.scale(1, 1, 0.86);
    collar.translate(0, 0.592, -0.008);
    const collarMesh = new THREE.Mesh(collar, MAT.shirtShade);
    collarMesh.castShadow = true;
    torsoGroup.add(collarMesh);

    // buttons down the front
    const buttonGeos = [];
    for (const [by, bz] of [[0.475, -0.138], [0.4, -0.155], [0.32, -0.152], [0.235, -0.143], [0.155, -0.129]]) {
      const b = new THREE.CylinderGeometry(0.0125, 0.0125, 0.008, 8, 1);
      b.rotateX(Math.PI / 2);
      b.translate(0, by, bz);
      buttonGeos.push(b);
    }
    addMerged(torsoGroup, buttonGeos, MAT.gold, 'buttons', false, false);

    // leather belt at the waist
    const beltG = new THREE.TorusGeometry(0.171, 0.021, 7, 22);
    beltG.rotateX(Math.PI / 2);
    beltG.scale(1, 1.3, 0.74);
    beltG.translate(0, 0.085, 0.004);
    const belt = new THREE.Mesh(beltG, MAT.leatherDark);
    belt.castShadow = true;
    torsoGroup.add(belt);
    const buckle = new THREE.Mesh(boxGeo(0, 0.085, -0.134, 0.05, 0.048, 0.014), MAT.gold);
    buckle.castShadow = true;
    torsoGroup.add(buckle);

    // cross-body satchel strap (right shoulder → left hip)
    const strapPts = [
      [0.15, 0.53, -0.015], [0.15, 0.47, -0.115], [0.11, 0.38, -0.16], [0.04, 0.28, -0.168],
      [-0.04, 0.2, -0.158], [-0.115, 0.13, -0.132], [-0.168, 0.06, -0.075], [-0.185, 0.01, 0.02],
      [-0.16, 0.0, 0.085],
    ];
    const strapG = curveTubeGeo(strapPts, 0.017, 24, 6);
    const strap = new THREE.Mesh(strapG, MAT.leather);
    strap.castShadow = true;
    torsoGroup.add(strap);

    // satchel at the left hip
    const satchel = new THREE.Group();
    satchel.position.set(-0.235, -0.015, 0.055);
    satchel.rotation.set(0.05, 0.28, 0.14);
    const bagBody = new THREE.Mesh(sphereGeo(0, 0, 0, 1, 0.075, 0.105, 0.055, 12, 8), MAT.leather);
    bagBody.castShadow = true;
    satchel.add(bagBody);
    const bagFlap = new THREE.Mesh(sphereGeo(0, 0.028, -0.02, 1, 0.079, 0.062, 0.052, 10, 7), MAT.leatherDark);
    bagFlap.castShadow = true;
    satchel.add(bagFlap);
    const bagBuckle = new THREE.Mesh(boxGeo(0, -0.005, -0.066, 0.028, 0.03, 0.012), MAT.gold);
    bagBuckle.castShadow = true;
    satchel.add(bagBuckle);
    const bagStrap = new THREE.Mesh(tubeGeo(-0.02, 0.09, 0.01, -0.1, 0.14, 0.02, 0.011, 0.011, 6), MAT.leatherDark);
    satchel.add(bagStrap);
    torsoGroup.add(satchel);

    // shoulder joints (cream sleeves)
    for (const s of [-1, 1]) {
      const sh = new THREE.Mesh(sphereGeo(s * 0.195, 0.462, 0.0, 0.088, 1.0, 0.95, 1.0, 12, 9), MAT.shirt);
      sh.castShadow = true;
      torsoGroup.add(sh);
    }
  }

  // ---- Neck & head group ---------------------------------------------------
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.775, -0.03);
  torsoGroup.add(headGroup);
  const HAT_BASE_Y = 0.112;
  let hatGroup = null;
  let tailMesh = null;
  let tailGeo = null;

  {
    // neck
    const neck = new THREE.Mesh(tubeGeo(0, 0.52, -0.012, 0, 0.69, -0.024, 0.054, 0.05, 12), MAT.skin);
    neck.castShadow = true;
    torsoGroup.add(neck);
    // head
    const head = new THREE.Mesh(sphereGeo(0, 0, 0, 0.12, 0.96, 1.02, 0.96, 22, 14), MAT.skin);
    head.castShadow = true;
    head.name = 'head';
    headGroup.add(head);
    // ears
    const ears = [];
    for (const s of [-1, 1]) ears.push(sphereGeo(s * 0.112, -0.004, 0.008, 0.028, 0.72, 1.0, 0.8, 7, 5));
    addMerged(headGroup, ears, MAT.skin, 'ears');
    // hair: offset back sphere (hidden at the face, visible around the back/sides/top)
    const hair = [];
    hair.push(sphereGeo(0, 0.016, 0.036, 0.125, 1.02, 1.0, 0.98, 16, 10));
    // nape + side tufts
    hair.push(sphereGeo(0, -0.082, 0.072, 0.07, 1.15, 0.8, 0.7, 9, 6));
    for (const s of [-1, 1]) {
      hair.push(sphereGeo(s * 0.098, -0.01, -0.018, 0.034, 0.72, 1.5, 0.9, 7, 5));
      hair.push(sphereGeo(s * 0.085, -0.055, 0.03, 0.036, 0.8, 1.1, 0.9, 7, 5));
    }
    // fringe peeking under the brim
    hair.push(sphereGeo(-0.062, 0.088, -0.072, 0.045, 1.1, 0.55, 0.6, 7, 5));
    hair.push(sphereGeo(-0.005, 0.098, -0.086, 0.05, 1.2, 0.52, 0.6, 7, 5));
    hair.push(sphereGeo(0.058, 0.086, -0.074, 0.044, 1.05, 0.55, 0.6, 7, 5));
    hair.push(sphereGeo(0.088, 0.045, -0.04, 0.032, 0.7, 1.0, 0.9, 7, 5));
    hair.push(sphereGeo(-0.09, 0.045, -0.038, 0.032, 0.7, 1.0, 0.9, 7, 5));
    addMerged(headGroup, hair, MAT.hair, 'hair');
    // eyes (simple dark ovals, subtle)
    const eyes = [];
    for (const s of [-1, 1]) {
      eyes.push(sphereGeo(s * 0.044, 0.008, -0.103, 0.0145, 0.82, 1.12, 0.55, 9, 7));
    }
    addMerged(headGroup, eyes, MAT.eye, 'eyes', false, false);
    // brows
    const brows = [];
    for (const s of [-1, 1]) {
      const b = new THREE.BoxGeometry(0.04, 0.0075, 0.008);
      b.rotateZ(s * -0.1);
      b.translate(s * 0.046, 0.046, -0.101);
      brows.push(b);
    }
    addMerged(headGroup, brows, MAT.hair, 'brows', false, false);
    // nose
    const nose = new THREE.Mesh(sphereGeo(0, -0.012, -0.113, 0.018, 0.82, 0.88, 0.9, 9, 7), MAT.skinWarm);
    nose.castShadow = false;
    headGroup.add(nose);
    // cheeks
    const cheeks = [];
    for (const s of [-1, 1]) {
      const c = new THREE.SphereGeometry(0.03, 8, 5);
      c.scale(1.0, 0.62, 0.22);
      c.rotateY(s * 0.5);
      c.translate(s * 0.068, -0.032, -0.086);
      cheeks.push(c);
    }
    addMerged(headGroup, cheeks, MAT.blush, 'cheeks', false, false);
    // gentle smile
    const smile = new THREE.TorusGeometry(0.024, 0.0042, 6, 14, Math.PI);
    smile.rotateZ(Math.PI);
    smile.rotateX(0.35);
    smile.translate(0, -0.052, -0.103);
    const smileMesh = new THREE.Mesh(smile, MAT.mouth);
    headGroup.add(smileMesh);

    // ---- straw hat ----
    hatGroup = new THREE.Group();
    hatGroup.position.set(0, HAT_BASE_Y, 0.0);
    hatGroup.rotation.set(0.1, 0.0, 0.045);
    headGroup.add(hatGroup);
    // brim
    const brim = new THREE.Mesh(hatBrimGeo(0.132, 0.43, 6, 36), MAT.strawBrim);
    brim.position.y = 0.008;
    brim.castShadow = true;
    brim.receiveShadow = true;
    hatGroup.add(brim);
    // crown
    const crownProfile = [
      [0.148, 0.0], [0.156, 0.04], [0.16, 0.095], [0.156, 0.155], [0.146, 0.205],
      [0.126, 0.25], [0.092, 0.283], [0.045, 0.3], [0.0, 0.304],
    ];
    const crownG = latheGeo(crownProfile, 26);
    const crown = new THREE.Mesh(crownG, MAT.strawCrown);
    crown.position.y = 0.004;
    crown.castShadow = true;
    crown.receiveShadow = true;
    hatGroup.add(crown);
    // red ribbon band
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.1635, 0.166, 0.062, 24, 1, true), MAT.ribbon);
    band.position.y = 0.062;
    band.castShadow = true;
    hatGroup.add(band);
    // thin gold piping above + below band
    const piping = [];
    for (const y of [0.031, 0.094]) {
      const t = new THREE.TorusGeometry(0.165, 0.0055, 5, 22);
      t.rotateX(Math.PI / 2);
      t.translate(0, y, 0);
      piping.push(t);
    }
    addMerged(hatGroup, piping, MAT.gold, 'hat-piping', false, false);

    // bow at the back of the hat (knot + two loops)
    const bow = new THREE.Group();
    bow.position.set(-0.015, 0.075, 0.158);
    const knot = new THREE.Mesh(sphereGeo(0, 0, 0, 0.029, 1.0, 0.95, 0.9, 9, 6), MAT.ribbon);
    knot.castShadow = true;
    bow.add(knot);
    for (const s of [-1, 1]) {
      const loop = new THREE.Mesh(sphereGeo(s * 0.055, 0.012, 0.012, 1, 0.06, 0.028, 0.018, 9, 6), MAT.ribbon);
      loop.rotation.set(0.1, s * -0.35, s * 0.35);
      loop.castShadow = true;
      bow.add(loop);
    }
    hatGroup.add(bow);

    // ---- ribbon tails: dynamic strips (hat-local space) ----
    const TAIL_SEGS = 10;
    const TAILS = [
      { x: -0.035, len: 0.66, phase: 0.0, sway: 1.0 },
      { x: 0.025, len: 0.54, phase: 1.4, sway: -0.85 },
    ];
    const tailVertsPer = TAIL_SEGS * 2;
    const tailTotal = tailVertsPer * TAILS.length;
    const tPos = new Float32Array(tailTotal * 3);
    const tCol = new Float32Array(tailTotal * 3);
    const tUv = new Float32Array(tailTotal * 2);
    const tIdx = [];
    for (let k = 0; k < TAILS.length; k++) {
      const base = k * tailVertsPer;
      for (let i = 0; i < TAIL_SEGS; i++) {
        const a = base + i * 2, b = a + 1, c = a + 2, d = a + 3;
        if (i < TAIL_SEGS - 1) tIdx.push(a, c, b, b, c, d);
        tUv[(a) * 2] = 0; tUv[(a) * 2 + 1] = i / (TAIL_SEGS - 1);
        tUv[(b) * 2] = 1; tUv[(b) * 2 + 1] = i / (TAIL_SEGS - 1);
      }
    }
    tailGeo = new THREE.BufferGeometry();
    tailGeo.setAttribute('position', new THREE.BufferAttribute(tPos, 3).setUsage(THREE.DynamicDrawUsage));
    tailGeo.setAttribute('color', new THREE.BufferAttribute(tCol, 3).setUsage(THREE.DynamicDrawUsage));
    tailGeo.setAttribute('uv', new THREE.BufferAttribute(tUv, 2));
    tailGeo.setIndex(tIdx);
    tailMesh = new THREE.Mesh(tailGeo, MAT.ribbonVertex);
    tailMesh.frustumCulled = false;
    tailMesh.castShadow = true;
    tailMesh.name = 'hat-ribbon-tails';
    hatGroup.add(tailMesh);
  }

  // ---- Arms (root-space segment meshes, IK each frame) ---------------------
  const armRig = [];
  for (const side of [1, -1]) {
    const sleeve = new THREE.Mesh(limbGeo(0.088, 0.07, 10), MAT.shirt);
    sleeve.castShadow = true;
    sleeve.name = 'sleeve';
    root.add(sleeve);
    const elbow = new THREE.Mesh(sphereGeo(0, 0, 0, 0.068, 1, 1, 1, 10, 7), MAT.shirtShade);
    elbow.castShadow = true;
    root.add(elbow);
    const forearm = new THREE.Mesh(limbGeo(0.047, 0.056, 9), MAT.skin);
    forearm.castShadow = true;
    root.add(forearm);
    const hand = new THREE.Group();
    const palm = new THREE.Mesh(sphereGeo(0, 0, 0, 0.047, 0.95, 0.9, 1.15, 10, 7), MAT.skin);
    palm.castShadow = true;
    hand.add(palm);
    const thumb = new THREE.Mesh(sphereGeo(side * -0.03, 0.012, -0.028, 0.021, 1.1, 0.9, 1.0, 7, 5), MAT.skinWarm);
    thumb.castShadow = true;
    hand.add(thumb);
    root.add(hand);
    armRig.push({ side, sleeve, elbow, forearm, hand });
  }

  // ---- Legs (root-space segment meshes, IK each frame) ---------------------
  const legRig = [];
  for (const side of [1, -1]) {
    const hip = new THREE.Vector3().copy(side > 0 ? HIP_R : HIP_L);
    const hipBall = new THREE.Mesh(sphereGeo(hip.x, hip.y, hip.z, 0.096, 1.0, 0.95, 1.0, 12, 8), MAT.trousers);
    hipBall.castShadow = true;
    root.add(hipBall);
    const thigh = new THREE.Mesh(limbGeo(0.09, 0.068, 10), MAT.trousers);
    thigh.castShadow = true;
    root.add(thigh);
    const knee = new THREE.Mesh(sphereGeo(0, 0, 0, 0.07, 1, 1, 1, 10, 7), MAT.trousers);
    knee.castShadow = true;
    root.add(knee);
    const shin = new THREE.Mesh(limbGeo(0.064, 0.046, 9), MAT.trousers);
    shin.castShadow = true;
    root.add(shin);
    // boot group
    const boot = new THREE.Group();
    const leather = [];
    // foot
    leather.push(sphereGeo(0, -0.045, -0.06, 1, 0.052, 0.045, 0.12, 12, 8));
    leather.push(sphereGeo(0, -0.048, -0.16, 1, 0.05, 0.042, 0.055, 10, 7));
    leather.push(sphereGeo(0, -0.036, 0.032, 1, 0.053, 0.05, 0.052, 10, 7));
    // shaft
    leather.push(tubeGeo(0, -0.02, 0.022, 0, 0.128, 0.018, 0.062, 0.07, 12));
    addMerged(boot, leather, MAT.boots, 'boot');
    // cuff
    const cuff = new THREE.TorusGeometry(0.07, 0.015, 6, 14);
    cuff.rotateX(Math.PI / 2);
    cuff.translate(0, 0.126, 0.018);
    addMerged(boot, [cuff], MAT.leather, 'boot-cuff');
    // sole
    const soleGeos = [];
    soleGeos.push(boxGeo(0, -0.089, -0.058, 0.098, 0.022, 0.275));
    soleGeos.push(boxGeo(0, -0.1, 0.05, 0.092, 0.03, 0.075));
    soleGeos.push(sphereGeo(0, -0.084, -0.185, 1, 0.048, 0.024, 0.04, 9, 5));
    addMerged(boot, soleGeos, MAT.bootSole, 'boot-sole');
    // ankle strap + buckle
    const strapG = new THREE.TorusGeometry(0.061, 0.011, 5, 14);
    strapG.rotateX(Math.PI / 2);
    strapG.translate(0, -0.004, 0.014);
    addMerged(boot, [strapG], MAT.leatherDark, 'boot-strap');
    const buckle = new THREE.Mesh(boxGeo(side * 0.056, -0.004, 0.014, 0.022, 0.026, 0.014), MAT.gold);
    buckle.castShadow = false;
    boot.add(buckle);
    root.add(boot);
    legRig.push({ side, hip, hipBall, thigh, knee, shin, boot });
  }

  // =========================================================================
  // CAPE + collar roll + sun clasp
  // =========================================================================
  // Static collar roll + sun clasp follow the torso. Anchors for cloth are
  // read from three marker objects parented to the torso.
  const anchorL = new THREE.Object3D();
  anchorL.position.set(-0.205, 0.505, 0.018);
  const anchorC = new THREE.Object3D();
  anchorC.position.set(0, 0.55, 0.112);
  const anchorR = new THREE.Object3D();
  anchorR.position.set(0.205, 0.505, 0.018);
  torsoGroup.add(anchorL, anchorC, anchorR);

  // collision markers
  const colTorsoUpper = new THREE.Object3D();
  colTorsoUpper.position.set(0, 0.45, 0.03);
  const colTorsoLower = new THREE.Object3D();
  colTorsoLower.position.set(0, 0.2, 0.02);
  torsoGroup.add(colTorsoUpper, colTorsoLower);
  const colHips = new THREE.Object3D();
  colHips.position.set(0, 1.0, 0.29);
  const colSaddle = new THREE.Object3D();
  colSaddle.position.set(0, 0.965, 0.36);
  const colWheel = new THREE.Object3D();
  colWheel.position.set(0, 0.37, 0.575);
  root.add(colHips, colSaddle, colWheel);
  const COLLIDERS = [
    { obj: colTorsoUpper, r: 0.17 },
    { obj: colTorsoLower, r: 0.155 },
    { obj: colHips, r: 0.215 },
    { obj: colSaddle, r: 0.15 },
    { obj: colWheel, r: 0.39 },
  ];

  {
    // rolled crimson collar over the shoulders (hides the pinned cloth edge)
    const collarPts = [
      [-0.215, 0.495, 0.012], [-0.15, 0.53, 0.045], [-0.075, 0.55, 0.085], [0, 0.558, 0.106],
      [0.075, 0.55, 0.085], [0.15, 0.53, 0.045], [0.215, 0.495, 0.012],
    ];
    const roll = new THREE.Mesh(curveTubeGeo(collarPts, 0.032, 20, 7), MAT.ribbon);
    roll.castShadow = true;
    roll.receiveShadow = true;
    torsoGroup.add(roll);

    // golden sun clasp at the centre back
    const clasp = new THREE.Group();
    clasp.position.set(0, 0.56, 0.128);
    clasp.rotation.x = -0.18;
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.014, 14, 1), MAT.gold);
    disc.rotation.x = Math.PI / 2;
    disc.castShadow = true;
    clasp.add(disc);
    const boss = new THREE.Mesh(sphereGeo(0, 0, 0.012, 0.02, 1, 1, 0.7, 9, 6), MAT.gold);
    boss.castShadow = true;
    clasp.add(boss);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * TAU;
      const ray = new THREE.Mesh(new THREE.ConeGeometry(0.0085, 0.034, 4, 1), MAT.gold);
      ray.position.set(Math.cos(a) * 0.05, Math.sin(a) * 0.05, 0);
      ray.rotation.z = a - Math.PI / 2;
      ray.scale.z = 0.6;
      ray.castShadow = true;
      clasp.add(ray);
    }
    torsoGroup.add(clasp);
    // small gold shoulder studs
    for (const s of [-1, 1]) {
      const stud = new THREE.Mesh(sphereGeo(s * 0.205, 0.505, 0.03, 0.02, 1, 1, 0.8, 7, 5), MAT.gold);
      stud.castShadow = true;
      torsoGroup.add(stud);
    }
  }

  const cape = createCape(scene);
  let qualityLevel = 2;

  // =========================================================================
  // ANIMATION STATE
  // =========================================================================
  const anim = {
    pitch: 0,
    roll: 0,
    steer: 0,
    lean: 0.26,
    sway: 0,
    twist: 0,
    wheelAngle: 0,
    crank: Math.PI / 2,
    crankVel: 0,
    crankOffset: 0,
    pedalAmt: 0,
    breath: 0,
    accel: 0,
    prevSpeed: 0,
    prevPedal: null,
    havePrev: false,
    time: 0,
    lift: 0,
  };

  const _hipR = new THREE.Vector3();
  const _hipL = new THREE.Vector3();
  const _shR = new THREE.Vector3();
  const _shL = new THREE.Vector3();
  const _gripR = new THREE.Vector3();
  const _gripL = new THREE.Vector3();
  const _ankR = new THREE.Vector3();
  const _ankL = new THREE.Vector3();
  const _ik = { kx: 0, ky: 0, kz: 0, ex: 0, ey: 0, ez: 0 };
  const _pedR = new THREE.Vector3();
  const _pedL = new THREE.Vector3();
  const _anchorWorld = { left: new THREE.Vector3(), center: new THREE.Vector3(), right: new THREE.Vector3() };
  const _spheres = COLLIDERS.map(() => ({ x: 0, y: 0, z: 0, r: 0 }));
  const _colRed = new THREE.Color(0xd62f2a);
  const _colRedDark = new THREE.Color(0xa3201f);
  const _colRedHi = new THREE.Color(0xef4a34);
  const _colGold = new THREE.Color(0xe9b64e);
  const _tailTmp = new THREE.Color();

  function steerGripTarget(local, steerAngle, out) {
    const dx = local.x - STEER_PIVOT.x;
    const dz = local.z - STEER_PIVOT.z;
    const c = Math.cos(steerAngle), s = Math.sin(steerAngle);
    out.set(STEER_PIVOT.x + dx * c + dz * s, local.y, STEER_PIVOT.z - dx * s + dz * c);
  }

  function updateHatTails(t, speed, steer, boosting) {
    if (!tailGeo) return;
    const pos = tailGeo.attributes.position.array;
    const col = tailGeo.attributes.color.array;
    const sf = smoothstep(1.2, 9.5, speed);
    const boostLift = boosting ? 1.1 : 0;
    const TAIL_SEGS = 10;
    const specs = [
      { x: -0.03, y: 0.058, z: 0.165, len: 0.68, phase: 0.0, sway: 1.0 },
      { x: 0.03, y: 0.075, z: 0.16, len: 0.56, phase: 1.5, sway: -0.9 },
    ];
    let vi = 0;
    for (let k = 0; k < specs.length; k++) {
      const sp = specs[k];
      const pts = [];
      for (let i = 0; i < TAIL_SEGS; i++) {
        const u = i / (TAIL_SEGS - 1);
        // centreline in hat-local space (+Z = back, +Y = up)
        const waveFreq = 7.5 + sf * 4.5 + (boosting ? 2.0 : 0);
        const waveAmp = (0.024 + 0.036 * sf) * (0.35 + 0.65 * u);
        const droop = (1 - sf) * 0.34 * Math.pow(u, 1.35);
        const back = sp.len * (0.16 + 0.84 * u) * (0.42 + 0.58 * sf + 0.18 * sf);
        const lift = sf * (0.05 + 0.1 * boostLift) * Math.sin(u * Math.PI * 0.85) * (0.7 + 0.3 * Math.sin(sp.phase));
        const yy = sp.y + lift - droop + waveAmp * Math.sin(t * waveFreq - u * 5.2 + sp.phase) * (0.55 + 0.45 * sf);
        const xx = sp.x + sp.sway * (0.025 + 0.075 * sf) * u * u
          + (0.018 + 0.03 * sf) * Math.sin(t * (waveFreq * 0.64) - u * 3.8 + sp.phase + 1.0) * u
          - steer * 0.14 * u * (0.4 + 0.6 * sf);
        const zz = sp.z + back + (0.02 + 0.04 * sf) * Math.sin(t * (waveFreq * 0.82) - u * 4.6 + sp.phase + 2.2) * u;
        // ribbon half-width & twist
        const hw = lerp(0.03, 0.02, u);
        const twist = 0.35 + 0.85 * Math.sin(t * (waveFreq * 0.52) - u * 4.2 + sp.phase) * u * (0.35 + 0.65 * sf);
        const wx = Math.cos(twist) * hw;
        const wy = Math.sin(twist) * hw;
        pts.push([xx - wx, yy - wy, zz, xx + wx, yy + wy, zz]);
      }
      for (let i = 0; i < TAIL_SEGS; i++) {
        const u = i / (TAIL_SEGS - 1);
        const a = pts[i][0], b = pts[i][1];
        // gold tip on the last ~18%
        const tip = smoothstep(0.82, 1.0, u);
        _tailTmp.copy(_colRed).lerp(_colRedHi, clamp(u * 0.7 + 0.2 * Math.sin(u * 5 + sp.phase), 0, 1) * 0.6);
        _tailTmp.lerp(_colRedDark, clamp(0.08 + 0.2 * Math.abs(Math.sin(u * 6 + sp.phase)), 0, 1));
        _tailTmp.lerp(_colGold, tip);
        for (let w = 0; w < 2; w++) {
          pos[vi * 3] = w === 0 ? a : pts[i][3];
          pos[vi * 3 + 1] = w === 0 ? pts[i][1] : pts[i][4];
          pos[vi * 3 + 2] = w === 0 ? pts[i][2] : pts[i][5];
          col[vi * 3] = _tailTmp.r;
          col[vi * 3 + 1] = _tailTmp.g;
          col[vi * 3 + 2] = _tailTmp.b;
          vi++;
        }
      }
    }
    tailGeo.attributes.position.needsUpdate = true;
    tailGeo.attributes.color.needsUpdate = true;
    tailGeo.computeVertexNormals();
  }

  // -------------------------------------------------------------------------
  // update(state, dt, elapsed)
  // -------------------------------------------------------------------------
  function update(state = {}, dtRaw = 1 / 60, elapsed) {
    const dt = clamp(Number.isFinite(dtRaw) ? dtRaw : 1 / 60, 0, 0.06);
    anim.time += dt;
    const t = Number.isFinite(elapsed) ? elapsed : anim.time;

    // ---- inputs ----
    const speed = Number.isFinite(state.speed) ? state.speed : 0;
    const absSpeed = Math.abs(speed);
    const steerIn = clamp(Number.isFinite(state.steer) ? state.steer : 0, -1, 1);
    const rollIn = Number.isFinite(state.roll) ? state.roll : 0;
    const yaw = Number.isFinite(state.yaw) ? state.yaw : 0;
    const slope = Number.isFinite(state.slope) ? state.slope : 0;
    const grounded = state.grounded !== false;
    const boosting = !!state.boosting;
    const braking = !!state.braking;
    const airPitch = Number.isFinite(state.airPitch) ? state.airPitch : 0;
    const x = Number.isFinite(state.x) ? state.x : 0;
    const y = Number.isFinite(state.y) ? state.y : 0;
    const z = Number.isFinite(state.z) ? state.z : 0;

    // ---- root transform ----
    root.position.set(x, y, z);
    root.rotation.y = yaw;
    const pitchTarget = grounded ? Math.atan(slope) : airPitch;
    anim.pitch = damp(anim.pitch, pitchTarget, 11, dt);
    // roll: positive = lean right → object faces -Z so rotation.z = -roll
    anim.roll = damp(anim.roll, rollIn, 9, dt);
    // a whisper of extra lean into steering when physics roll is small
    const steerLean = steerIn * clamp(absSpeed / 9, 0, 1) * 0.1;
    root.rotation.x = anim.pitch;
    root.rotation.z = -(anim.roll + steerLean);

    // ---- steering ----
    const steerTarget = steerIn * 0.46;
    anim.steer = damp(anim.steer, steerTarget, 11, dt);
    steerPivot.rotation.y = -anim.steer;

    // ---- wheels ----
    anim.wheelAngle -= (speed / WHEEL_R) * dt;
    rearWheel.rotation.x = anim.wheelAngle;
    frontWheel.rotation.x = anim.wheelAngle;

    // ---- crankset / pedalling ----
    const externalPedal = Number.isFinite(state.pedal);
    const coasting = braking || !grounded || absSpeed < 0.45;
    if (externalPedal) {
      if (!anim.havePrev) anim.crank = state.pedal;
      if (!coasting) {
        // Follow the physics crank angle, keeping continuity across coasting.
        anim.crank = state.pedal + anim.crankOffset;
      } else {
        // settle the cranks level (3 & 9 o'clock) when stopped / braking / airborne
        const base = Math.PI / 2;
        const targetCrank = base + Math.round((anim.crank - base) / Math.PI) * Math.PI;
        anim.crank = damp(anim.crank, targetCrank, 6.5, dt);
        anim.crankOffset = anim.crank - state.pedal;
      }
      anim.prevPedal = state.pedal;
    } else if (!coasting) {
      // Fallback when no external pedal angle is supplied: integrate a cadence.
      const cadence = absSpeed / (WHEEL_R * 3.3);
      anim.crank += Math.sign(speed || 1) * cadence * dt;
    } else {
      const base = Math.PI / 2;
      const targetCrank = base + Math.round((anim.crank - base) / Math.PI) * Math.PI;
      anim.crank = damp(anim.crank, targetCrank, 6.5, dt);
    }
    anim.havePrev = true;
    const p = anim.crank;
    crankGroup.rotation.x = -p;

    // pedal positions (root-local)
    const cosP = Math.cos(p), sinP = Math.sin(p);
    _pedR.set(CRANK_X, BB.y + CRANK_LEN * cosP, BB.z - CRANK_LEN * sinP);
    _pedL.set(-CRANK_X, BB.y - CRANK_LEN * cosP, BB.z + CRANK_LEN * sinP);

    // foot / boot pitch
    const pedalAmtTarget = coasting ? 0 : clamp(absSpeed / 2.5, 0, 1) * (boosting ? 1 : 0.9);
    anim.pedalAmt = damp(anim.pedalAmt, pedalAmtTarget, 6, dt);
    const footPitchR = -0.06 + 0.12 * Math.sin(p + 0.6) * anim.pedalAmt + (coasting ? 0.03 : 0);
    const footPitchL = -0.06 + 0.12 * Math.sin(p + Math.PI + 0.6) * anim.pedalAmt + (coasting ? 0.03 : 0);

    pedalR.position.copy(_pedR);
    pedalL.position.copy(_pedL);
    pedalR.rotation.x = footPitchR * 0.75;
    pedalL.rotation.x = footPitchL * 0.75;

    // ---- accel (for cape / body inertia) ----
    if (dt > 1e-5) {
      anim.accel = damp(anim.accel, clamp((speed - anim.prevSpeed) / dt, -25, 25), 8, dt);
    }
    anim.prevSpeed = speed;

    // ---- torso motion ----
    const speedF = clamp(absSpeed / 17, 0, 1);
    const idle = 1 - smoothstep(0.15, 1.6, absSpeed);
    let leanTarget = 0.255 + 0.085 * smoothstep(4, 12, absSpeed) + (boosting ? 0.2 : 0) - (braking ? 0.07 : 0) + (grounded ? 0 : -0.05);
    // pedal bob / sway
    const pedWave = Math.sin(p + 0.55);
    const pedWave2 = Math.sin(2 * p + 0.2);
    leanTarget += 0.018 * pedWave2 * anim.pedalAmt;
    anim.lean = damp(anim.lean, leanTarget, 6.5, dt);
    const breath = Math.sin(t * 1.65) * idle;
    const swayTarget = 0.05 * pedWave * anim.pedalAmt - steerIn * 0.075 * clamp(absSpeed / 8, 0, 1) - anim.roll * 0.12 + 0.012 * Math.sin(t * 0.9) * idle;
    anim.sway = damp(anim.sway, swayTarget, 7, dt);
    const twistTarget = 0.04 * pedWave * anim.pedalAmt + steerIn * 0.07 * clamp(absSpeed / 8, 0, 1) - anim.roll * 0.08;
    anim.twist = damp(anim.twist, twistTarget, 7, dt);

    torsoGroup.rotation.x = -anim.lean - 0.012 * breath;
    torsoGroup.rotation.y = anim.twist;
    torsoGroup.rotation.z = anim.sway;
    torsoGroup.scale.y = 1 + 0.008 * breath;
    torsoGroup.updateMatrix();

    // ---- head / hat ----
    headGroup.rotation.x = 0.16 + (anim.lean - 0.25) * 0.55 - 0.03 * anim.accel * 0.1 + 0.012 * Math.sin(t * 1.3) * idle;
    headGroup.rotation.y = -steerIn * 0.3 * clamp(absSpeed / 6, 0, 1) - anim.twist * 0.5;
    headGroup.rotation.z = -anim.roll * 0.18 + anim.sway * 0.35;
    if (hatGroup) {
      hatGroup.rotation.x = 0.1 + 0.012 * Math.sin(t * 1.9) * idle - 0.05 * speedF + (boosting ? -0.04 : 0);
      hatGroup.rotation.z = 0.045 + 0.018 * Math.sin(t * 1.3) * idle + anim.sway * 0.6;
    }
    updateHatTails(t, absSpeed, steerIn, boosting);

    // ---- arms IK (root-local) ----
    _shR.set(0.195, 0.462, 0.0).applyMatrix4(torsoGroup.matrix);
    _shL.set(-0.195, 0.462, 0.0).applyMatrix4(torsoGroup.matrix);
    steerGripTarget(GRIP_R, -anim.steer, _gripR);
    steerGripTarget(GRIP_L, -anim.steer, _gripL);
    // subtle hand bob from breathing / boost wobble
    _gripR.y += 0.004 * Math.sin(t * 3.1) * idle;
    _gripL.y += 0.004 * Math.sin(t * 3.1 + 0.7) * idle;
    for (const arm of armRig) {
      const s = arm.side;
      const sh = s > 0 ? _shR : _shL;
      const grip = s > 0 ? _gripR : _gripL;
      // wrist target: just above/behind the grip so the hand wraps it from behind
      const wx = grip.x, wy = grip.y + 0.038, wz = grip.z + 0.04;
      solveTwoBone(sh.x, sh.y, sh.z, wx, wy, wz, UPPER_ARM_LEN, FOREARM_LEN, s * 1.0, -0.55, 0.5, _ik);
      placeSegment(arm.sleeve, sh.x, sh.y, sh.z, _ik.kx, _ik.ky, _ik.kz);
      arm.elbow.position.set(_ik.kx, _ik.ky, _ik.kz);
      placeSegment(arm.forearm, _ik.kx, _ik.ky, _ik.kz, _ik.ex, _ik.ey, _ik.ez);
      arm.hand.position.set(grip.x, grip.y + 0.006, grip.z + 0.008);
      arm.hand.rotation.set(0.25, -anim.steer * 0.8 + s * 0.12, s * -0.18);
    }

    // ---- legs IK (root-local) ----
    for (const leg of legRig) {
      const s = leg.side;
      const ped = s > 0 ? _pedR : _pedL;
      // boot placement: sole rests on the pedal, ball of the foot over the axle
      const bootX = ped.x;
      const bootY = ped.y + BOOT_LIFT;
      const bootZ = ped.z + BOOT_BACK;
      const fPitch = s > 0 ? footPitchR : footPitchL;
      leg.boot.position.set(bootX, bootY, bootZ);
      leg.boot.rotation.x = fPitch;
      // ankle target: inside the boot shaft
      const ax = bootX, ay = bootY + BOOT_ANKLE_Y, az = bootZ + 0.02;
      // hip follows torso sway a touch
      const hipX = leg.hip.x + anim.sway * 0.04;
      const hipY = leg.hip.y - 0.008 + 0.008 * Math.sin(2 * p + s * 0.4) * anim.pedalAmt;
      const hipZ = leg.hip.z + 0.006 * Math.sin(p + s * 0.5) * anim.pedalAmt;
      // knee pole: forward (-Z), up and slightly out
      solveTwoBone(hipX, hipY, hipZ, ax, ay, az, THIGH_LEN, SHIN_LEN, s * 0.32, 0.42, -1.0, _ik);
      placeSegment(leg.thigh, hipX, hipY, hipZ, _ik.kx, _ik.ky, _ik.kz);
      leg.knee.position.set(_ik.kx, _ik.ky, _ik.kz);
      const shinEndX = _ik.ex, shinEndY = _ik.ey, shinEndZ = _ik.ez;
      placeSegment(leg.shin, _ik.kx, _ik.ky, _ik.kz, shinEndX, shinEndY, shinEndZ);
    }

    // ---- basket flowers: wind nod + bounce ----
    for (let i = 0; i < basketFlowers.length; i++) {
      const fl = basketFlowers[i];
      const nod = 0.05 + 0.035 * Math.sin(t * 2.3 + fl.phase) + 0.05 * speedF * Math.sin(t * 7.0 + fl.phase * 1.7);
      _q1.setFromEuler(_e1.set(nod, 0.03 * Math.sin(t * 1.7 + fl.phase), 0.035 * Math.sin(t * 2.9 + fl.phase + 0.8)));
      fl.head.quaternion.copy(fl.baseQ).multiply(_q1);
      fl.group.position.y = 0.004 * Math.sin(t * 9.0 + fl.phase) * speedF;
    }

    // ---- headlamp pulse ----
    const flicker = 0.86 + 0.08 * Math.sin(t * 3.1) + 0.05 * Math.sin(t * 7.7 + 1.2) + (boosting ? 0.12 : 0);
    MAT.lens.emissiveIntensity = 2.4 * flicker;

    // ---- world-space cape anchors & colliders ----
    root.updateMatrixWorld(true);
    anchorL.getWorldPosition(_anchorWorld.left);
    anchorC.getWorldPosition(_anchorWorld.center);
    anchorR.getWorldPosition(_anchorWorld.right);
    for (let i = 0; i < COLLIDERS.length; i++) {
      const c = COLLIDERS[i];
      c.obj.getWorldPosition(_v1);
      _spheres[i].x = _v1.x; _spheres[i].y = _v1.y; _spheres[i].z = _v1.z; _spheres[i].r = c.r;
    }
    // ground reference under the rider
    cape.update({
      dt,
      elapsed: t,
      anchors: _anchorWorld,
      spheres: _spheres,
      speed,
      steer: steerIn,
      roll: rollIn,
      yaw,
      boosting,
      braking,
      grounded,
      baseY: y,
      quality: qualityLevel,
    });
  }

  // Initial neutral pose so the rider is valid before the first update().
  update({ x: 0, y: 0, z: 0, yaw: 0, slope: 0, roll: 0, speed: 0, steer: 0, pedal: Math.PI / 2, grounded: true, boosting: false, braking: false, airPitch: 0 }, 0, 0);

  function resetCape() {
    root.updateMatrixWorld(true);
    anchorL.getWorldPosition(_anchorWorld.left);
    anchorC.getWorldPosition(_anchorWorld.center);
    anchorR.getWorldPosition(_anchorWorld.right);
    cape.reset(_anchorWorld, root.rotation.y);
  }

  function setQuality(q) {
    qualityLevel = clamp(Math.round(q ?? 2), 0, 2);
    cape.setQuality(qualityLevel);
  }

  function getRiderHeight() {
    return 2.2;
  }

  function dispose() {
    cape.dispose();
    scene.remove(root);
    root.traverse((o) => {
      if (o.isMesh) {
        if (o.geometry) o.geometry.dispose();
      }
    });
  }

  return { root, update, resetCape, setQuality, getRiderHeight, dispose, cape };
}

export default createCyclist;
