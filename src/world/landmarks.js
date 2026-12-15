// Storybook landmarks: a tall cream-and-timber windmill with turning lattice
// sails on the hill across the left bend (visible from the opening frame), a
// nearer windmill on the left bank, repeating windmills further along the
// route, and a striped hot-air balloon drifting above the hills.

import * as THREE from 'three';
import { pathOffsetPoint, terrainHeight } from '../core/world.js';
import { hash2, clamp, TAU } from '../core/noise.js';

// Windmill slots:
//   k=0  — small windmill on the left bank near the start (side/orbit charm)
//   k=1  — hero windmill on the right hillside, in the opening title vista
//   k=2  — smaller distant windmill on the far-right hill for depth
//   k>=3 / k<0 — repeats every ~350 m alternating sides
const NEAR_PATH_Z = -64;
const NEAR_LATERAL = -21;
const HERO_PATH_Z = -140;
const HERO_LATERAL = 48;
const SECOND_X = 114;
const SECOND_Z = -200;
const REPEAT_SPACING = 350;
const AHEAD_RANGE = 440;
const BEHIND_RANGE = 150;
const MAX_WINDMILLS = 5;

const HUB_Y = 13.55;
const HUB_Z = 3.08;

// Warm storybook palette.
const C = {
  stone: 0x9d8e77,
  stoneDark: 0x7f7463,
  stoneLight: 0xb3a48b,
  plaster: 0xead9b6,
  plasterShade: 0xd9c39a,
  woodDark: 0x5a3f2b,
  wood: 0x7a593b,
  woodLight: 0x9c7750,
  canvas: 0xe9dabc,
  canvasWarm: 0xdfc99c,
  gold: 0xc9a25a,
  red: 0xb83a2c,
  grass: 0x6f8e3c,
  grassDark: 0x587a34,
  leaves: 0x4f7a36,
  leavesLight: 0x6c9442,
  door: 0x5b3d27,
  iron: 0x3a3530,
};
const FLOWER_COLORS = [0xf2b21e, 0xf7ecd2, 0xe86a4a, 0x9a7ad0, 0xf08a2e, 0xffd76a, 0xe98a9a];

// ---------------------------------------------------------------------------
// Small merged-geometry builder (flat quads + smooth lathes + spheres).
// ---------------------------------------------------------------------------
function makeBuilder() {
  const pos = [];
  const nor = [];
  const col = [];
  const idx = [];
  const mat = new THREE.Matrix4();
  const nm = new THREE.Matrix3();
  const v = new THREE.Vector3();
  const n = new THREE.Vector3();
  let color = new THREE.Color();

  function setColor(c) {
    if (c && c.isColor) color = c;
    else color = new THREE.Color(c);
  }
  const hdr = (r, g, b) => new THREE.Color(r, g, b);

  function vert(x, y, z, nx, ny, nz) {
    v.set(x, y, z).applyMatrix4(mat);
    n.set(nx, ny, nz).applyMatrix3(nm).normalize();
    pos.push(v.x, v.y, v.z);
    nor.push(n.x, n.y, n.z);
    col.push(color.r, color.g, color.b);
    return pos.length / 3 - 1;
  }

  function tri(a, b, c, hint) {
    if (hint) {
      const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
      const vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
      let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
      if (nx * hint[0] + ny * hint[1] + nz * hint[2] < 0) {
        const t = b; b = c; c = t;
      }
    }
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
    const vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    const l = Math.hypot(nx, ny, nz);
    if (l < 1e-8) return;
    nx /= l; ny /= l; nz /= l;
    const i0 = vert(a[0], a[1], a[2], nx, ny, nz);
    const i1 = vert(b[0], b[1], b[2], nx, ny, nz);
    const i2 = vert(c[0], c[1], c[2], nx, ny, nz);
    idx.push(i0, i1, i2);
  }

  function quad(a, b, c, d, hex, hint) {
    setColor(hex);
    if (hint) {
      const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
      const vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
      let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
      if (nx * hint[0] + ny * hint[1] + nz * hint[2] < 0) {
        const t = b; b = d; d = t;
      }
    }
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
    const vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    const l = Math.hypot(nx, ny, nz);
    if (l < 1e-8) return;
    nx /= l; ny /= l; nz /= l;
    const i0 = vert(a[0], a[1], a[2], nx, ny, nz);
    const i1 = vert(b[0], b[1], b[2], nx, ny, nz);
    const i2 = vert(c[0], c[1], c[2], nx, ny, nz);
    const i3 = vert(d[0], d[1], d[2], nx, ny, nz);
    idx.push(i0, i1, i2, i0, i2, i3);
  }

  // Axis-aligned box with optional Euler rotation about its own centre.
  function box(cx, cy, cz, sx, sy, sz, hex, rx = 0, ry = 0, rz = 0) {
    setColor(hex);
    const hx = sx * 0.5, hy = sy * 0.5, hz = sz * 0.5;
    const e = new THREE.Euler(rx, ry, rz);
    const rm = new THREE.Matrix4().makeRotationFromEuler(e);
    const p = (x, y, z) => {
      v.set(x, y, z).applyMatrix4(rm);
      return [v.x + cx, v.y + cy, v.z + cz];
    };
    const dn = (x, y, z) => {
      v.set(x, y, z).applyMatrix4(rm);
      return [v.x, v.y, v.z];
    };
    // 8 corners
    const P = [
      p(-hx, -hy, hz), p(hx, -hy, hz), p(hx, hy, hz), p(-hx, hy, hz),
      p(-hx, -hy, -hz), p(hx, -hy, -hz), p(hx, hy, -hz), p(-hx, hy, -hz),
    ];
    const faces = [
      [0, 1, 2, 3, dn(0, 0, 1)],
      [5, 4, 7, 6, dn(0, 0, -1)],
      [1, 5, 6, 2, dn(1, 0, 0)],
      [4, 0, 3, 7, dn(-1, 0, 0)],
      [3, 2, 6, 7, dn(0, 1, 0)],
      [4, 5, 1, 0, dn(0, -1, 0)],
    ];
    for (const [a, b, c, d, hint] of faces) {
      quad(P[a], P[b], P[c], P[d], hex, hint);
    }
  }

  // Smooth surface of revolution around Y. profile = [[r, y], ...] bottom→top.
  // colorFn(y, angle, i) may return a hex or THREE.Color.
  function lathe(profile, radial, colorFn, opts = {}) {
    const base = pos.length / 3;
    const segs = profile.length;
    const normals = [];
    for (let i = 0; i < segs; i++) {
      const prev = profile[Math.max(0, i - 1)];
      const next = profile[Math.min(segs - 1, i + 1)];
      const dr = next[0] - prev[0];
      const dy = next[1] - prev[1];
      const l = Math.hypot(dr, dy) || 1;
      normals.push([dy / l, -dr / l]); // (radial, y)
    }
    for (let i = 0; i < segs; i++) {
      const [r, y] = profile[i];
      for (let j = 0; j <= radial; j++) {
        const a = (j / radial) * TAU;
        const ca = Math.cos(a), sa = Math.sin(a);
        const nx = normals[i][0] * ca, ny = normals[i][1], nz = normals[i][0] * sa;
        let c = typeof colorFn === 'function' ? colorFn(y, a, i) : colorFn;
        setColor(c);
        v.set(ca * r, y, sa * r).applyMatrix4(mat);
        n.set(nx, ny, nz).applyMatrix3(nm).normalize();
        pos.push(v.x, v.y, v.z);
        nor.push(n.x, n.y, n.z);
        col.push(color.r, color.g, color.b);
      }
    }
    const row = radial + 1;
    for (let i = 0; i < segs - 1; i++) {
      for (let j = 0; j < radial; j++) {
        const a = base + i * row + j;
        const b = a + 1;
        const c = a + row;
        const d = c + 1;
        idx.push(a, c, b, b, c, d);
      }
    }
    // Caps.
    const capFan = (pi, up) => {
      const [r, y] = profile[pi];
      if (r < 1e-4) return;
      let c = typeof colorFn === 'function' ? colorFn(y, 0, pi) : colorFn;
      setColor(c);
      const cn = vert(0, y, 0, 0, up ? 1 : -1, 0);
      const first = pos.length / 3;
      for (let j = 0; j <= radial; j++) {
        const a = (j / radial) * TAU;
        vert(Math.cos(a) * r, y, Math.sin(a) * r, 0, up ? 1 : -1, 0);
      }
      for (let j = 0; j < radial; j++) {
        if (up) idx.push(cn, first + j, first + j + 1);
        else idx.push(cn, first + j + 1, first + j);
      }
    };
    if (opts.capBottom) capFan(0, false);
    if (opts.capTop) capFan(segs - 1, true);
  }

  function sphere(cx, cy, cz, r, hex, lat = 5, lon = 8, sy = 1, sx = 1, sz = 1) {
    setColor(hex);
    const base = pos.length / 3;
    for (let i = 0; i <= lat; i++) {
      const phi = (i / lat) * Math.PI;
      const sp = Math.sin(phi), cp = Math.cos(phi);
      for (let j = 0; j <= lon; j++) {
        const th = (j / lon) * TAU;
        const x = sp * Math.cos(th) * sx, y = cp * sy, z = sp * Math.sin(th) * sz;
        const nx = sp * Math.cos(th) / sx, ny = cp / sy, nz = sp * Math.sin(th) / sz;
        const nl = Math.hypot(nx, ny, nz) || 1;
        v.set(x + cx, y + cy, z + cz).applyMatrix4(mat);
        n.set(nx / nl, ny / nl, nz / nl).applyMatrix3(nm).normalize();
        pos.push(v.x, v.y, v.z);
        nor.push(n.x, n.y, n.z);
        col.push(color.r, color.g, color.b);
      }
    }
    const row = lon + 1;
    for (let i = 0; i < lat; i++) {
      for (let j = 0; j < lon; j++) {
        const a = base + i * row + j;
        const b = a + 1;
        const c = a + row;
        const d = c + 1;
        idx.push(a, c, b, b, c, d);
      }
    }
  }

  function setMatrix(m) {
    mat.copy(m);
    nm.getNormalMatrix(m);
  }
  function identity() {
    mat.identity();
    nm.identity();
  }

  function build() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    g.setIndex(idx);
    g.computeBoundingSphere();
    return g;
  }

  return { box, quad, tri, lathe, sphere, setMatrix, identity, build, setColor, hdr };
}

// ---------------------------------------------------------------------------
// Windmill geometry
// ---------------------------------------------------------------------------
function buildWindmill() {
  const b = makeBuilder();
  const cTmp = new THREE.Color();
  const mix = (hexA, hexB, t) => cTmp.copy(new THREE.Color(hexA)).lerp(new THREE.Color(hexB), clamp(t, 0, 1));

  // ---- Grassy mound + foundation skirt -------------------------------------
  b.lathe(
    [[5.6, -2.2], [5.4, -1.2], [5.0, -0.35], [4.4, 0.18], [3.7, 0.46], [3.15, 0.52]],
    16,
    (y, a) => {
      const n = 0.5 + 0.5 * Math.sin(a * 5.0 + y * 2.0);
      return mix(C.grassDark, C.grass, 0.35 + 0.5 * n + 0.15 * Math.sin(a * 11.0));
    },
    { capTop: true }
  );
  // Stone foundation ring.
  b.lathe(
    [[3.35, 0.25], [3.3, 0.9], [3.02, 1.05]],
    16,
    (y, a) => mix(C.stoneDark, C.stone, 0.35 + 0.35 * Math.sin(a * 7.0 + y * 3.0)),
    { capTop: true }
  );

  // ---- Stone base & plaster tower -----------------------------------------
  const towerProfile = [
    [3.02, 0.95],
    [2.9, 2.0],
    [2.82, 3.2],
    [2.78, 3.9],
    [2.68, 5.4],
    [2.55, 7.0],
    [2.4, 8.6],
    [2.24, 10.2],
    [2.08, 11.5],
    [1.98, 12.35],
  ];
  b.lathe(
    towerProfile,
    16,
    (y, a) => {
      const n = 0.5 + 0.5 * Math.sin(a * 6.0 + y * 1.7);
      if (y < 3.9) {
        // Coursed warm stone.
        const band = 0.5 + 0.5 * Math.sin(y * 4.4 + Math.sin(a * 3.0) * 0.9);
        return mix(C.stoneDark, C.stoneLight, 0.25 + 0.42 * band + 0.2 * n);
      }
      // Cream plaster with gentle warm shading.
      return mix(C.plasterShade, C.plaster, 0.55 + 0.3 * n + 0.12 * Math.sin(y * 0.9));
    },
    { capTop: false }
  );
  // Stone course trim rings.
  for (const [y, r] of [[1.25, 2.98], [2.35, 2.9], [3.75, 2.8]]) {
    b.lathe([[r, y - 0.09], [r + 0.08, y], [r, y + 0.09]], 16, C.stoneLight);
  }
  // Timber belt under the gallery.
  b.lathe([[2.5, 6.78], [2.54, 6.9], [2.54, 7.1], [2.48, 7.2]], 16, C.woodDark);

  // ---- Gallery deck & railing ---------------------------------------------
  b.lathe([[3.1, 6.92], [3.16, 7.02], [3.1, 7.12], [2.45, 7.14]], 16, (y, a) => mix(C.wood, C.woodDark, 0.4 + 0.3 * Math.sin(a * 9.0)));
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TAU + 0.13;
    const rx = Math.cos(a) * 2.98, rz = Math.sin(a) * 2.98;
    b.box(rx, 7.55, rz, 0.09, 0.72, 0.09, C.woodDark, 0, -a, 0);
    // small bracket under the deck
    b.box(Math.cos(a) * 2.65, 6.78, Math.sin(a) * 2.65, 0.08, 0.42, 0.08, C.woodDark, 0.5 * Math.sin(a), 0, 0.5 * Math.cos(a));
  }
  // Top rail ring.
  b.lathe([[2.96, 7.86], [3.02, 7.92], [2.96, 7.98], [2.9, 7.92]], 16, C.wood);

  // ---- Wooden cap ----------------------------------------------------------
  b.lathe([[2.55, 12.22], [2.62, 12.36], [2.56, 12.52]], 16, C.woodDark);
  const capProfile = [
    [2.48, 12.5],
    [2.42, 13.15],
    [2.2, 13.85],
    [1.78, 14.55],
    [1.18, 15.15],
    [0.5, 15.62],
    [0.16, 15.82],
  ];
  b.lathe(
    capProfile,
    16,
    (y, a) => {
      // Shingled timber: rings of slightly alternating warmth.
      const ring = 0.5 + 0.5 * Math.sin(y * 9.0);
      return mix(C.woodDark, C.wood, 0.28 + 0.38 * ring + 0.16 * Math.sin(a * 8.0));
    },
    { capTop: false }
  );
  // Cap ribs for a hand-built look.
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU + 0.2;
    const ca = Math.cos(a), sa = Math.sin(a);
    b.box(ca * 2.16, 13.2, sa * 2.16, 0.1, 1.1, 0.12, C.woodDark, 0, -a, 0.42);
  }
  // Finial, weather vane & red pennant.
  b.lathe([[0.22, 15.8], [0.18, 16.2], [0.06, 16.45]], 8, C.gold);
  b.sphere(0, 16.5, 0, 0.17, C.gold, 5, 8);
  b.box(0, 17.15, 0, 0.07, 1.45, 0.07, C.iron);
  // Pennant (double-sided red swallow-tail).
  {
    const a = [0.03, 17.82, 0], tip1 = [0.86, 17.72, 0.08], notch = [0.58, 17.58, 0.05], tip2 = [0.9, 17.45, -0.02], base2 = [0.03, 17.48, 0];
    b.quad(a, tip1, notch, base2, C.red, [0, 0, 1]);
    b.quad(a, base2, notch, tip1, C.red, [0, 0, -1]);
    b.quad(base2, notch, tip2, [0.04, 17.4, 0], C.red, [0, 0, 1]);
    b.quad(base2, [0.04, 17.4, 0], tip2, notch, C.red, [0, 0, -1]);
  }

  // ---- Door, steps, lantern bracket ---------------------------------------
  b.box(0, 1.62, 2.86, 1.22, 2.16, 0.32, C.woodDark);
  b.box(0, 2.74, 2.86, 1.22, 0.42, 0.34, C.woodDark);
  b.sphere(0, 2.74, 2.86, 0.61, C.woodDark, 5, 10, 1.0, 1.0, 0.26);
  // Door planks + frame + iron strap + knob.
  b.box(0, 1.56, 3.04, 0.94, 1.86, 0.07, C.door);
  b.box(0, 1.56, 3.08, 0.07, 1.9, 0.05, C.woodDark);
  b.box(-0.38, 1.56, 3.08, 0.07, 1.9, 0.05, C.woodDark);
  b.box(0.38, 1.56, 3.08, 0.07, 1.9, 0.05, C.woodDark);
  b.box(0, 1.34, 3.1, 0.62, 0.1, 0.05, C.iron);
  b.sphere(0.26, 1.5, 3.12, 0.065, C.gold, 4, 6);
  // Stone steps.
  b.box(0, 0.42, 3.42, 1.9, 0.3, 0.9, C.stoneLight);
  b.box(0, 0.26, 4.0, 2.3, 0.26, 0.8, C.stone);
  // Door lantern bracket (the glowing bulb lives in the window mesh).
  b.box(0.95, 2.35, 2.9, 0.06, 0.06, 0.5, C.iron);
  b.box(0.95, 2.26, 3.12, 0.04, 0.24, 0.04, C.iron);

  // ---- Window frames (panes in the glow mesh) ------------------------------
  const windows = [
    { a: 0.0, y: 5.5, w: 0.62, h: 0.84 },
    { a: -0.52, y: 9.3, w: 0.58, h: 0.78 },
    { a: 0.98, y: 8.4, w: 0.56, h: 0.76 },
    { a: 2.15, y: 6.2, w: 0.56, h: 0.76 },
  ];
  const winPanes = [];
  for (const w of windows) {
    const r = 2.66 - (w.y - 4.0) * 0.075;
    const wx = Math.sin(w.a) * r;
    const wz = Math.cos(w.a) * r;
    b.box(wx, w.y, wz, w.w + 0.24, w.h + 0.26, 0.2, C.woodDark, 0, w.a, 0);
    b.box(wx, w.y - w.h * 0.5 - 0.2, wz, w.w + 0.4, 0.1, 0.3, C.stoneLight, 0, w.a, 0);
    // mullions
    const rr = r + 0.11;
    const mx = Math.sin(w.a) * rr, mz = Math.cos(w.a) * rr;
    b.box(mx, w.y, mz, 0.06, w.h, 0.08, C.woodDark, 0, w.a, 0);
    b.box(mx, w.y + 0.05, mz, w.w, 0.06, 0.08, C.woodDark, 0, w.a, 0);
    winPanes.push({ x: Math.sin(w.a) * (r + 0.06), y: w.y, z: Math.cos(w.a) * (r + 0.06), w: w.w, h: w.h, a: w.a });
  }

  // ---- Garden: bushes, sunflowers, flowers, stepping stones ---------------
  const stepAngles = [0.0, 0.16, -0.14, 0.1];
  for (let i = 0; i < 4; i++) {
    const t = i / 3;
    const rr = 4.55 - t * 0.4;
    const a = stepAngles[i];
    b.box(Math.sin(a) * rr, 0.48 + t * 0.03, Math.cos(a) * rr, 0.72, 0.12, 0.56, i % 2 ? C.stoneLight : C.stone, 0.04, a, 0);
  }
  // Bushes around the mound (irregular clusters) — kept off the front path.
  const bushDefs = [
    [0.52, 4.15, 0.95, 0.62], [0.82, 3.95, 0.72, 0.5], [1.12, 4.05, 1.0, 0.64],
    [2.42, 4.0, 0.86, 0.56], [2.72, 3.85, 0.66, 0.46],
    [3.72, 3.95, 0.9, 0.58], [4.02, 4.1, 0.68, 0.48],
    [5.35, 4.05, 1.05, 0.66], [5.72, 3.9, 0.8, 0.54],
    [4.55, 4.25, 0.72, 0.5], [1.75, 4.3, 0.78, 0.52],
  ];
  bushDefs.forEach(([ang, dist, rad, h], i) => {
    const ax = Math.sin(ang) * dist, az = Math.cos(ang) * dist;
    const col = i % 3 === 0 ? C.leavesLight : C.leaves;
    b.sphere(ax, 0.55 + h * 0.32, az, rad * 0.8, col, 5, 8, 0.78, 1, 1);
    b.sphere(ax + rad * 0.5, 0.52 + h * 0.28, az - rad * 0.3, rad * 0.55, C.leaves, 4, 7, 0.8, 1, 1);
  });
  // Flower ring: stems + bright low-poly blooms (all merged, vertex coloured).
  const flowerSpots = [];
  for (let i = 0; i < 46; i++) {
    const h1 = hash2(i, 3, 5101), h2 = hash2(i, 7, 5103), h3 = hash2(i, 11, 5105);
    const ang = h1 * TAU;
    const rad = 3.35 + h2 * 1.15;
    const fx = Math.sin(ang) * rad, fz = Math.cos(ang) * rad;
    // Keep the front path clear.
    if (fz > 2.4 && Math.abs(fx) < 1.25) continue;
    const h = 0.34 + h3 * 0.34;
    const col = FLOWER_COLORS[Math.floor(hash2(i, 17, 5107) * FLOWER_COLORS.length)];
    b.box(fx, 0.5 + h * 0.5, fz, 0.055, h, 0.055, C.leaves);
    b.sphere(fx, 0.56 + h, fz, 0.1 + h3 * 0.08, col, 4, 7);
    flowerSpots.push({ x: fx, z: fz, h });
  }
  // A few tall sunflowers leaning out of the garden.
  for (const [ang, rad, hh] of [[-0.55, 4.3, 2.2], [-0.8, 4.6, 2.5], [0.9, 4.35, 2.05], [2.5, 4.4, 2.3]]) {
    const fx = Math.sin(ang) * rad, fz = Math.cos(ang) * rad;
    b.box(fx, 0.45 + hh * 0.5, fz, 0.09, hh, 0.09, C.leaves);
    // Head faces roughly toward the front (+Z) and up.
    const dir = [Math.sin(ang) * -0.35, 0.42, 0.84];
    const hl = Math.hypot(...dir);
    const nx = dir[0] / hl, ny = dir[1] / hl, nz = dir[2] / hl;
    const hx = fx + nx * 0.06, hy = 0.45 + hh, hz = fz + nz * 0.06;
    // Petal disc: 10 gold triangles around the centre facing (nx, ny, nz).
    const ux = nz, uz = -nx;
    const ul = Math.hypot(ux, uz) || 1;
    const t1 = [ux / ul, 0, uz / ul];
    const t2 = [ny * t1[2] - nz * t1[1], nz * t1[0] - nx * t1[2], nx * t1[1] - ny * t1[0]];
    const pt = (rr, aa) => {
      const ca = Math.cos(aa) * rr, sa = Math.sin(aa) * rr;
      return [hx + t1[0] * ca + t2[0] * sa, hy + t1[1] * ca + t2[1] * sa, hz + t1[2] * ca + t2[2] * sa];
    };
    for (let k = 0; k < 10; k++) {
      const a0 = (k / 10) * TAU, a1 = ((k + 1) / 10) * TAU;
      b.setColor(k % 2 ? 0xffc233 : 0xffb11f);
      b.tri(pt(0.13, a0), pt(0.44, a0 + 0.16), pt(0.44, a1 - 0.16), [nx, ny, nz]);
      b.setColor(k % 2 ? 0xffb11f : 0xffc233);
      b.tri(pt(0.13, a0), pt(0.44, a1 - 0.16), pt(0.13, a1), [nx, ny, nz]);
    }
    // Seed centre.
    b.sphere(hx + nx * 0.03, hy + ny * 0.03, hz + nz * 0.03, 0.16, 0x4a2c16, 4, 8, 1, 1, 0.45);
  }

  // ---- Hub axle (cap front) ------------------------------------------------
  b.box(0, HUB_Y, 2.42, 0.56, 0.56, 0.75, C.woodDark);
  b.box(0, HUB_Y, HUB_Z - 0.12, 0.5, 0.5, 0.34, C.wood);
  b.box(0, HUB_Y, HUB_Z + 0.04, 0.24, 0.24, 0.24, C.iron);
  b.sphere(0, HUB_Y, HUB_Z + 0.14, 0.15, C.gold, 4, 8);

  // ---- Window panes + lantern (HDR warm glow) ------------------------------
  const glow = makeBuilder();
  for (const w of winPanes) {
    glow.box(w.x, w.y, w.z, w.w, w.h, 0.09, glow.hdr(2.35, 1.52, 0.6), 0, w.a, 0);
  }
  // lantern bulb by the door
  glow.sphere(0.95, 2.14, 3.12, 0.115, glow.hdr(2.9, 1.85, 0.72), 4, 7);

  return { body: b.build(), glow: glow.build() };
}

function buildSails() {
  const b = makeBuilder();
  const armCount = 4;
  for (let k = 0; k < armCount; k++) {
    const rot = new THREE.Matrix4().makeRotationZ((k / armCount) * TAU);
    b.setMatrix(rot);
    // Stock beam (slightly heavier near hub, through the hub).
    b.box(0, 3.55, 0, 0.22, 7.1, 0.18, C.woodDark);
    b.box(0, 0.1, 0.02, 0.34, 0.5, 0.26, C.iron);
    // Lattice frame: rails at x = ±0.76 from y=1.25 to 6.85.
    b.box(-0.76, 4.05, 0.02, 0.1, 5.6, 0.1, C.wood);
    b.box(0.76, 4.05, 0.02, 0.1, 5.6, 0.1, C.wood);
    // Cross slats.
    for (let i = 0; i < 9; i++) {
      const y = 1.35 + i * 0.67;
      b.box(0, y, 0.02, 1.56, 0.085, 0.085, C.woodLight);
    }
    // Diagonal braces in the outer two bays.
    b.box(0.0, 5.7, 0.02, 1.9, 0.07, 0.07, C.wood, 0, 0, 0.72);
    b.box(0.0, 6.45, 0.02, 1.9, 0.07, 0.07, C.wood, 0, 0, -0.72);
    b.box(0.0, 2.0, 0.02, 1.9, 0.07, 0.07, C.wood, 0, 0, 0.72);
    // Cream canvas panels behind the outer lattice (alternating sails get a slightly warmer cloth).
    const cloth = k % 2 === 0 ? C.canvas : C.canvasWarm;
    b.box(0, 4.55, -0.045, 1.42, 4.2, 0.05, cloth);
    b.box(0, 6.86, -0.02, 1.56, 0.16, 0.14, C.woodDark);
    // Tip cap.
    b.box(0, 7.12, 0.02, 0.3, 0.22, 0.22, C.woodDark);
    b.sphere(0, 7.28, 0.02, 0.11, C.gold, 4, 6);
    b.identity();
  }
  return b.build();
}

// ---------------------------------------------------------------------------
// Hot-air balloon
// ---------------------------------------------------------------------------
function buildBalloon() {
  const b = makeBuilder();
  // Basket.
  b.box(0, 0.62, 0, 1.9, 1.2, 1.9, C.wood);
  b.box(0, 1.26, 0, 2.08, 0.16, 2.08, C.woodDark);
  b.box(0, 0.1, 0, 1.8, 0.16, 1.8, C.woodDark);
  // Ropes.
  for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
    b.box(sx * 0.78, 2.1, sz * 0.78, 0.055, 1.9, 0.055, C.iron, sz * 0.2, 0, -sx * 0.2);
  }
  // Envelope: 12 gores, warm cream / amber / coral stripes.
  const gores = 12;
  const stripeCols = [0xf4e3bd, 0xf0ad3e, 0xf4e3bd, 0xd9603e];
  const prof = [
    [1.55, 2.8],
    [2.7, 3.25],
    [3.9, 4.3],
    [4.9, 5.9],
    [5.35, 7.6],
    [5.15, 9.25],
    [4.35, 10.65],
    [3.15, 11.65],
    [1.8, 12.25],
    [0.55, 12.55],
  ];
  const radial = 12;
  for (let g = 0; g < radial; g++) {
    const a0 = (g / radial) * TAU;
    const a1 = ((g + 1) / radial) * TAU;
    const hex = stripeCols[g % stripeCols.length];
    for (let i = 0; i < prof.length - 1; i++) {
      const [r0, y0] = prof[i];
      const [r1, y1] = prof[i + 1];
      const p0 = [Math.cos(a0) * r0, y0, Math.sin(a0) * r0];
      const p1 = [Math.cos(a1) * r0, y0, Math.sin(a1) * r0];
      const p2 = [Math.cos(a1) * r1, y1, Math.sin(a1) * r1];
      const p3 = [Math.cos(a0) * r1, y1, Math.sin(a0) * r1];
      const am = (a0 + a1) * 0.5;
      const hint = [Math.cos(am), 0.35, Math.sin(am)];
      b.quad(p0, p1, p2, p3, hex, hint);
    }
  }
  // Bottom rim & crown band.
  b.lathe([[1.55, 2.72], [1.7, 2.86], [1.55, 2.98]], 12, C.woodDark);
  // Burner frame.
  b.box(0, 2.45, 0, 0.24, 0.7, 0.24, C.iron);
  // Glow flame.
  const glow = makeBuilder();
  glow.sphere(0, 2.55, 0, 0.3, glow.hdr(3.0, 1.75, 0.6), 4, 7);
  return { body: b.build(), glow: glow.build() };
}

// ---------------------------------------------------------------------------
// Slot layout & factory
// ---------------------------------------------------------------------------
function makeSlotInfo(k) {
  if (k === 0) {
    // Near left-bank windmill: peeks over the sunflowers beside the opening road.
    const p = pathOffsetPoint(NEAR_PATH_Z, NEAR_LATERAL);
    const t = pathOffsetPoint(NEAR_PATH_Z + 34, 0);
    return {
      x: p.x, z: p.z, yaw: Math.atan2(t.x - p.x, t.z - p.z),
      scale: 0.86, speed: 0.66, phase: 0.6, hero: false,
    };
  }
  if (k === 1) {
    // Hero windmill: right hillside sunflower field, ~146 m ahead of the start.
    // Faces the approaching rider so its sails read clearly in the title vista
    // (~70% screen x at t≈7s, between the first pylon and the low sun).
    const p = pathOffsetPoint(HERO_PATH_Z, HERO_LATERAL);
    const t = pathOffsetPoint(HERO_PATH_Z + 80, 0);
    return {
      x: p.x, z: p.z, yaw: Math.atan2(t.x - p.x, t.z - p.z),
      scale: 0.96, speed: 0.5, phase: 1.4, hero: true,
    };
  }
  if (k === 2) {
    // Smaller distant windmill on the far-right ridge for depth (~220 m ahead).
    const t = pathOffsetPoint(-70, 0);
    return {
      x: SECOND_X, z: SECOND_Z, yaw: Math.atan2(t.x - SECOND_X, t.z - SECOND_Z),
      scale: 0.78, speed: 0.6, phase: 2.3, hero: false,
    };
  }
  const pz = k >= 3 ? -190 - (k - 2) * REPEAT_SPACING : NEAR_PATH_Z - k * REPEAT_SPACING;
  const lateral = k % 2 === 0 ? 46 : -46;
  const p = pathOffsetPoint(pz, lateral);
  const t = pathOffsetPoint(pz + 80, 0);
  const h = hash2(k, 3, 5001);
  return {
    x: p.x, z: p.z, yaw: Math.atan2(t.x - p.x, t.z - p.z),
    scale: 0.88 + 0.14 * h, speed: 0.45 + 0.2 * hash2(k, 5, 5003), phase: k * 1.7, hero: false,
  };
}

function roughPz(k) {
  if (k === 0) return NEAR_PATH_Z;
  if (k === 1) return HERO_PATH_Z;
  if (k === 2) return -190;
  if (k >= 3) return -190 - (k - 2) * REPEAT_SPACING;
  return NEAR_PATH_Z - k * REPEAT_SPACING;
}

export function createLandmarks(scene) {
  const group = new THREE.Group();
  group.name = 'landmarks';
  scene.add(group);

  // --- Windmill shared resources ---
  const { body: wmBodyGeo, glow: wmGlowGeo } = buildWindmill();
  const wmSailGeo = buildSails();
  const wmBodyMat = new THREE.MeshStandardMaterial({
    vertexColors: true, roughness: 0.84, metalness: 0.02, fog: true,
  });
  const wmGlowMat = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false, fog: true });
  const wmSailMat = new THREE.MeshStandardMaterial({
    vertexColors: true, roughness: 0.78, metalness: 0.02, fog: true,
  });

  const windmills = [];
  for (let i = 0; i < MAX_WINDMILLS; i++) {
    const g = new THREE.Group();
    g.name = 'windmill';
    const body = new THREE.Mesh(wmBodyGeo, wmBodyMat);
    body.castShadow = true;
    body.receiveShadow = true;
    const glow = new THREE.Mesh(wmGlowGeo, wmGlowMat);
    const sails = new THREE.Mesh(wmSailGeo, wmSailMat);
    sails.position.set(0, HUB_Y, HUB_Z);
    sails.castShadow = true;
    sails.receiveShadow = false;
    g.add(body, glow, sails);
    g.visible = false;
    group.add(g);
    windmills.push({ group: g, sails, slot: null });
  }

  // --- Balloon ---
  const balloon = (() => {
    const { body, glow } = buildBalloon();
    const g = new THREE.Group();
    g.name = 'hotair-balloon';
    const bodyMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.72, metalness: 0.0, fog: true });
    const bodyMesh = new THREE.Mesh(body, bodyMat);
    bodyMesh.castShadow = false;
    bodyMesh.receiveShadow = false;
    const glowMesh = new THREE.Mesh(glow, new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false, fog: false }));
    g.add(bodyMesh, glowMesh);
    g.scale.setScalar(1.0);
    group.add(g);
    return g;
  })();

  const slotCache = new Map();
  function getSlot(k) {
    let s = slotCache.get(k);
    if (s) return s;
    s = makeSlotInfo(k);
    s.y = terrainHeight(s.x, s.z);
    if (slotCache.size > 40) slotCache.clear();
    slotCache.set(k, s);
    return s;
  }

  let quality = 2;
  let maxVisible = MAX_WINDMILLS;
  let lastPlayerZ = NaN;
  let visibleSlots = [];

  function updateSlots(playerZ) {
    // Determine visible slots (cached world z per slot).
    const found = [];
    const kCenter = playerZ < -190 ? Math.round((-190 - playerZ) / REPEAT_SPACING) + 2 : 0;
    const kFrom = Math.min(-4, kCenter - 3);
    const kTo = Math.max(8, kCenter + 3);
    for (let k = kFrom; k <= kTo; k++) {
      const rpz = roughPz(k);
      if (rpz < playerZ - AHEAD_RANGE - 100 || rpz > playerZ + BEHIND_RANGE + 100) continue;
      const s = getSlot(k);
      if (s.z >= playerZ - AHEAD_RANGE && s.z <= playerZ + BEHIND_RANGE) found.push({ k, s });
    }
    // Hero windmill first, then nearest to the rider.
    found.sort((a, b) => {
      const ha = a.s.hero ? 1 : 0;
      const hb = b.s.hero ? 1 : 0;
      if (ha !== hb) return hb - ha;
      return Math.abs(a.s.z - playerZ) - Math.abs(b.s.z - playerZ);
    });
    visibleSlots = found.slice(0, maxVisible);
  }

  function applySlots() {
    for (let i = 0; i < windmills.length; i++) {
      const wm = windmills[i];
      const entry = visibleSlots[i];
      if (!entry) {
        wm.group.visible = false;
        wm.slot = null;
        continue;
      }
      const s = entry.s;
      if (wm.slot !== entry.k) {
        wm.slot = entry.k;
        wm.group.position.set(s.x, s.y + 0.12, s.z);
        wm.group.rotation.y = s.yaw;
        wm.group.scale.setScalar(s.scale);
      }
      wm.group.visible = true;
      wm.sails.rotation.z = s.speed * 0 + 0; // set in update from elapsed
      wm.sails.userData.speed = s.speed;
      wm.sails.userData.phase = s.phase;
    }
  }

  function update(dt, elapsed, playerPos) {
    const pz = playerPos?.z ?? 0;
    const px = playerPos?.x ?? 0;
    const py = playerPos?.y ?? 0;
    if (!Number.isFinite(lastPlayerZ) || Math.abs(pz - lastPlayerZ) > 6) {
      updateSlots(pz);
      applySlots();
      lastPlayerZ = pz;
    }
    // Sail rotation.
    for (const wm of windmills) {
      if (!wm.group.visible) continue;
      const sp = wm.sails.userData.speed ?? 0.55;
      const ph = wm.sails.userData.phase ?? 0;
      wm.sails.rotation.z = -(elapsed * sp + ph);
    }

    // Balloon: drifts in the open sky ahead-left of the rider (above the
    // sunflower hills), bobbing gently; tunable via these three offsets.
    const t = elapsed || 0;
    balloon.position.set(
      px - 42 + 10 * Math.sin(t * 0.045 + 0.4),
      py + 46 + 3.0 * Math.sin(t * 0.13 + 1.2),
      pz - 180 + 9 * Math.cos(t * 0.038)
    );
    balloon.rotation.y = t * 0.06;
    balloon.rotation.z = 0.045 * Math.sin(t * 0.21);
  }

  function setQuality(q) {
    quality = clamp(q | 0, 0, 2);
    // Low quality keeps just the hero windmill + the nearest one.
    maxVisible = quality === 0 ? 2 : MAX_WINDMILLS;
    lastPlayerZ = NaN;
  }

  update(0, 0, { x: 11.8, y: 10.9, z: 0 });

  return { update, setQuality, group };
}
