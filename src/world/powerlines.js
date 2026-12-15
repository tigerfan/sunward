// Towering steel lattice transmission pylons marching along the right side of
// the route, joined by long sagging catenary conductors. Ghibli silhouette
// against the golden-hour sky: dark warm steel, cream porcelain insulators and
// sweeping wires. Instanced towers + a single dynamic cable mesh; streamed
// symmetrically around the rider so both directions feel seamless.

import * as THREE from 'three';
import { pathFrame, pathOffsetPoint, terrainHeight } from '../core/world.js';
import { hash2, clamp } from '../core/noise.js';

// ---------------------------------------------------------------------------
// Layout constants (tunable in one place).
// ---------------------------------------------------------------------------
const FIRST_TOWER_Z = -32; // path parameter of tower k=0 (≈ 43 m ahead of start)
const SPACING = 102; // metres between consecutive towers along the route
const LATERAL = 26.0; // right of the path (rider's right)
const LATERAL_JITTER = 2.0;
const Z_JITTER = 4.0;

const AHEAD_RANGE = 440; // streamed ahead of the rider (fog far = 400)
const BEHIND_RANGE = 440; // symmetric so riding backwards never pops
const MAX_TOWERS = 12;
const MAX_SPANS = 12;

// ---------------------------------------------------------------------------
// Tower proportions (local units, metres; +X = lateral / crossarms, +Z = back).
// ---------------------------------------------------------------------------
const BASE_HALF = 3.6;
const APEX_Y = 35.7;

// Body half-width profile from the base up to the pointed crown.
const PROFILE = [
  [0.0, 3.6],
  [6.0, 3.15],
  [12.0, 2.65],
  [18.0, 2.15],
  [23.5, 1.72],
  [27.5, 1.42],
  [30.5, 1.18],
  [32.8, 0.92],
  [34.4, 0.62],
  [35.6, 0.14],
];

// Three crossarm tiers. tipX = lateral reach, tipY = tip height,
// insLen = hanging porcelain insulator length; cables attach at tipY - insLen.
const TIERS = [
  { yArm: 30.2, rootBot: 28.6, rootTop: 31.9, wRoot: 1.22, tipX: 8.8, tipY: 30.5, insLen: 1.7 },
  { yArm: 25.0, rootBot: 23.5, rootTop: 26.6, wRoot: 1.62, tipX: 7.2, tipY: 25.3, insLen: 1.65 },
  { yArm: 20.2, rootBot: 18.7, rootTop: 21.8, wRoot: 1.98, tipX: 5.6, tipY: 20.5, insLen: 1.55 },
];

// Cables: attach points in tower-local space + physical sag/radius.
const CABLES = [];
for (const tier of TIERS) {
  for (const sx of [-1, 1]) {
    CABLES.push({
      x: sx * tier.tipX,
      y: tier.tipY - tier.insLen,
      r: 0.08,
      sag: 6.0 + (30.2 - tier.yArm) * 0.24, // lower tiers belly a little deeper
      bump: 1,
    });
  }
}
CABLES.push({ x: 0, y: APEX_Y, r: 0.045, sag: 3.6, bump: 0.55 }); // earth wire

// Palette (linear-ish warm steel / rust / porcelain).
const COL_STEEL_DARK = new THREE.Color(0x3d4047);
const COL_STEEL_WARM = new THREE.Color(0x5c5650);
const COL_RUST = new THREE.Color(0x7c5840);
const COL_PORCELAIN = new THREE.Color(0xe6dcc2);
const COL_GLASS = new THREE.Color(0x8fa48f);
const COL_GOLD = new THREE.Color(0xc9a25a);

// ---------------------------------------------------------------------------
// Tiny mesh builder: flat-shaded bars (4-sided, no caps) + cylinders/cones.
// ---------------------------------------------------------------------------
function makeBuilder() {
  const pos = [];
  const nor = [];
  const col = [];
  const idx = [];

  function pushVert(x, y, z, nx, ny, nz, c) {
    pos.push(x, y, z);
    nor.push(nx, ny, nz);
    col.push(c.r, c.g, c.b);
    return pos.length / 3 - 1;
  }

  // Add a quad (a,b,c,d in local array form) with flat normal and explicit
  // outward hint. Emits two triangles.
  function quad(pa, pb, pc, pd, c, hintX, hintY, hintZ) {
    const ux = pb[0] - pa[0], uy = pb[1] - pa[1], uz = pb[2] - pa[2];
    const vx = pc[0] - pa[0], vy = pc[1] - pa[1], vz = pc[2] - pa[2];
    let nx = uy * vz - uz * vy;
    let ny = uz * vx - ux * vz;
    let nz = ux * vy - uy * vx;
    const l = Math.hypot(nx, ny, nz) || 1;
    nx /= l; ny /= l; nz /= l;
    let flip = false;
    if (hintX !== undefined && nx * hintX + ny * hintY + nz * hintZ < 0) flip = true;
    const i0 = pushVert(pa[0], pa[1], pa[2], nx, ny, nz, c);
    const i1 = pushVert(pb[0], pb[1], pb[2], nx, ny, nz, c);
    const i2 = pushVert(pc[0], pc[1], pc[2], nx, ny, nz, c);
    const i3 = pushVert(pd[0], pd[1], pd[2], nx, ny, nz, c);
    if (flip) idx.push(i0, i2, i1, i0, i3, i2);
    else idx.push(i0, i1, i2, i0, i2, i3);
  }

  // Oriented box bar from a to b, cross-section w × w (4 sides, optional caps).
  function bar(a, b, w, color, cap = false) {
    const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2];
    const len = Math.hypot(dx, dy, dz);
    if (len < 1e-4) return;
    const ux = dx / len, uy = dy / len, uz = dz / len;
    // Pick a reference not parallel to the bar axis.
    let rx = 0, ry = 1, rz = 0;
    if (Math.abs(uy) > 0.92) { rx = 1; ry = 0; rz = 0; }
    let sx = uy * rz - uz * ry, sy = uz * rx - ux * rz, sz = ux * ry - uy * rx;
    let sl = Math.hypot(sx, sy, sz) || 1;
    sx /= sl; sy /= sl; sz /= sl;
    let tx = uy * sz - uz * sy, ty = uz * sx - ux * sz, tz = ux * sy - uy * sx;
    const hw = w * 0.5;
    const corners = [
      [sx + tx, sy + ty, sz + tz],
      [-sx + tx, -sy + ty, -sz + tz],
      [-sx - tx, -sy - ty, -sz - tz],
      [sx - tx, sy - ty, sz - tz],
    ];
    const A = corners.map((c) => [a[0] + c[0] * hw, a[1] + c[1] * hw, a[2] + c[2] * hw]);
    const B = corners.map((c) => [b[0] + c[0] * hw, b[1] + c[1] * hw, b[2] + c[2] * hw]);
    // Four side faces. Outward hint = corner midpoint direction.
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) & 3;
      const hx = corners[i][0] + corners[j][0];
      const hy = corners[i][1] + corners[j][1];
      const hz = corners[i][2] + corners[j][2];
      quad(A[i], A[j], B[j], B[i], color, hx, hy, hz);
    }
    if (cap) {
      quad(A[0], A[1], A[2], A[3], color, -ux, -uy, -uz);
      quad(B[0], B[1], B[2], B[3], color, ux, uy, uz);
    }
  }

  // Smooth vertical tapered cylinder between y0..y1 at (x,z); used for
  // porcelain sheds, rods, finials and telegraph poles.
  function cylinder(x, y0, y1, z, r0, r1, radial, color, cap = true) {
    if (y1 < y0) { const t = y0; y0 = y1; y1 = t; const tr = r0; r0 = r1; r1 = tr; }
    const base = pos.length / 3;
    for (let i = 0; i <= radial; i++) {
      const a = (i / radial) * Math.PI * 2;
      const ca = Math.cos(a), sa = Math.sin(a);
      // Slightly soften normals on tapers.
      const nx = ca, nz = sa;
      pushVert(x + ca * r0, y0, z + sa * r0, nx, 0.0, nz, color);
      pushVert(x + ca * r1, y1, z + sa * r1, nx, 0.0, nz, color);
    }
    for (let i = 0; i < radial; i++) {
      const a = base + i * 2;
      const b = a + 2;
      idx.push(a, a + 1, b + 1, a, b + 1, b);
    }
    if (cap) {
      // Top and bottom fans.
      const topC = pushVert(x, y1, z, 0, 1, 0, color);
      const botC = pushVert(x, y0, z, 0, -1, 0, color);
      for (let i = 0; i < radial; i++) {
        const a = base + i * 2;
        const b = a + 2;
        idx.push(topC, a + 1, b + 1);
        idx.push(botC, b, a);
      }
    }
  }

  // Small flat cap box (used for base plates).
  function box(cx, cy, cz, sxx, syy, szz, color) {
    const x0 = cx - sxx / 2, x1 = cx + sxx / 2;
    const y0 = cy - syy / 2, y1 = cy + syy / 2;
    const z0 = cz - szz / 2, z1 = cz + szz / 2;
    quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], color, 0, 0, 1);
    quad([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], color, 0, 0, -1);
    quad([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], color, 1, 0, 0);
    quad([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], color, -1, 0, 0);
    quad([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], color, 0, 1, 0);
    quad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], color, 0, -1, 0);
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

  return { bar, cylinder, box, build };
}

// Deterministic steel/rust colour for a structural member at height y.
function steelColor(seed, y, out) {
  const h = hash2(seed | 0, (y * 13.7) | 0, 311);
  const h2 = hash2((seed * 3.1) | 0, 7, 517);
  out.copy(COL_STEEL_DARK).lerp(COL_STEEL_WARM, 0.25 + 0.55 * h);
  // Rust creeping up from the base and on a few random members.
  const baseRust = Math.pow(clamp(1 - y / 26, 0, 1), 1.7);
  const rust = clamp(baseRust * (0.25 + 0.55 * h2) + (h2 > 0.8 ? 0.18 : 0), 0, 0.62);
  out.lerp(COL_RUST, rust);
  return out;
}

// ---------------------------------------------------------------------------
// Tower geometry: steel lattice + porcelain insulators / finial.
// ---------------------------------------------------------------------------
function buildTowerGeometry() {
  const steel = makeBuilder();
  const acc = makeBuilder();
  const c = new THREE.Color();
  let barSeed = 1;

  // --- Main legs ------------------------------------------------------------
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      for (let i = 0; i < PROFILE.length - 1; i++) {
        const [y0, w0] = PROFILE[i];
        const [y1, w1] = PROFILE[i + 1];
        const width = 0.4 - 0.16 * (y0 / APEX_Y);
        steelColor(barSeed++, y0, c);
        steel.bar([sx * w0, y0, sz * w0], [sx * w1, y1, sz * w1], width, c);
      }
    }
  }

  // --- Horizontal rings -----------------------------------------------------
  for (let i = 0; i < PROFILE.length; i++) {
    const [y, w] = PROFILE[i];
    const ringW = 0.15 - 0.05 * (y / APEX_Y);
    steelColor(barSeed++, y, c);
    steel.bar([-w, y, w], [w, y, w], ringW, c);
    steel.bar([w, y, w], [w, y, -w], ringW, c);
    steel.bar([w, y, -w], [-w, y, -w], ringW, c);
    steel.bar([-w, y, -w], [-w, y, w], ringW, c);
  }

  // --- X-bracing on all four faces -----------------------------------------
  for (let i = 0; i < PROFILE.length - 1; i++) {
    const [y0, w0] = PROFILE[i];
    const [y1, w1] = PROFILE[i + 1];
    const bw = 0.115 - 0.03 * (y0 / APEX_Y);
    const topPanel = i === PROFILE.length - 2;
    for (const face of [0, 1, 2, 3]) {
      // corner pairs for each face at a given half-width
      const corner = (k, w) => {
        switch (face) {
          case 0: return [k === 0 ? -w : w, w]; // +Z face
          case 1: return [w, k === 0 ? w : -w]; // +X face
          case 2: return [k === 0 ? w : -w, -w]; // -Z face
          default: return [-w, k === 0 ? -w : w]; // -X face
        }
      };
      const [ax, az] = corner(0, w0);
      const [bx, bz] = corner(1, w0);
      const [cx, cz] = corner(1, w1);
      const [dx, dz] = corner(0, w1);
      steelColor(barSeed++, y0 + 2, c);
      if (topPanel) {
        steel.bar([ax, y0, az], [cx, y1, cz], bw, c);
      } else {
        steel.bar([ax, y0, az], [cx, y1, cz], bw, c);
        steelColor(barSeed++, y0 + 4, c);
        steel.bar([bx, y0, bz], [dx, y1, dz], bw, c);
      }
    }
  }

  // --- Crossarms: three tapered 3D truss tiers ------------------------------
  for (const tier of TIERS) {
    for (const sx of [-1, 1]) {
      const rootX = sx * tier.wRoot;
      const tip = [sx * tier.tipX, tier.tipY, 0];
      const zOff = 0.55;
      const stations = [0.3, 0.62];
      for (const sz of [-1, 1]) {
        const topRoot = [rootX, tier.rootTop, sz * zOff];
        const botRoot = [rootX, tier.rootBot, sz * zOff];
        // Chords converging on the tip bracket.
        steelColor(barSeed++, tier.yArm + 1, c);
        steel.bar(topRoot, tip, 0.2, c);
        steelColor(barSeed++, tier.yArm - 1, c);
        steel.bar(botRoot, tip, 0.2, c);
        // Web: posts + zig-zag diagonals.
        const lerp3 = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t];
        const webW = 0.115;
        let prevTop = topRoot;
        for (let s = 0; s < stations.length; s++) {
          const t = stations[s];
          const top = lerp3(topRoot, tip, t);
          const bot = lerp3(botRoot, tip, t);
          steelColor(barSeed++, tier.yArm + s, c);
          steel.bar(top, bot, webW, c); // post
          steel.bar(botRoot, top, webW, c); // diagonal root → post top
          if (s > 0) {
            const prevBot = lerp3(botRoot, tip, stations[s - 1]);
            steelColor(barSeed++, tier.yArm + s + 3, c);
            steel.bar(prevBot, top, webW, c);
          }
          prevTop = top;
        }
        const lastBot = lerp3(botRoot, tip, stations[stations.length - 1]);
        steelColor(barSeed++, tier.yArm + 2, c);
        steel.bar(lastBot, tip, webW, c);
        void prevTop;
      }
      // Cross ties between the two truss planes.
      for (const t of [0.3, 0.62]) {
        const lerp3 = (p, q, u) => [p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u, p[2] + (q[2] - p[2]) * u];
        const top = lerp3([rootX, tier.rootTop, 0], tip, t);
        const bot = lerp3([rootX, tier.rootBot, 0], tip, t);
        steelColor(barSeed++, tier.yArm + 5, c);
        steel.bar([top[0], top[1], zOff], [top[0], top[1], -zOff], 0.11, c);
        steelColor(barSeed++, tier.yArm + 6, c);
        steel.bar([bot[0], bot[1], zOff], [bot[0], bot[1], -zOff], 0.11, c);
      }
      // Tip bracket (steel hanger the insulator hangs from).
      steelColor(barSeed++, tier.yArm, c);
      steel.bar([sx * tier.tipX, tier.tipY + 0.12, 0], [sx * tier.tipX, tier.tipY - 0.2, 0], 0.26, c, true);
    }
  }

  // --- Base plates ----------------------------------------------------------
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      steelColor(barSeed++, 0, c);
      steel.box(sx * BASE_HALF, 0.12, sz * BASE_HALF, 0.72, 0.24, 0.72, c);
    }
  }

  // --- Porcelain insulator strings ------------------------------------------
  for (const tier of TIERS) {
    for (const sx of [-1, 1]) {
      const x = sx * tier.tipX;
      const yTop = tier.tipY - 0.16;
      const yBot = tier.tipY - tier.insLen;
      const len = yTop - yBot;
      // Central rod.
      acc.cylinder(x, yBot, yTop, 0, 0.035, 0.04, 6, COL_GLASS, false);
      // Four glazed sheds stacked down the string.
      const nSheds = 4;
      for (let s = 0; s < nSheds; s++) {
        const cy = yTop - len * (0.17 + (0.68 * s) / (nSheds - 1));
        const c1 = COL_PORCELAIN.clone().lerp(COL_GLASS, 0.12 + 0.1 * s);
        acc.cylinder(x, cy - 0.075, cy + 0.075, 0, 0.085, 0.21, 8, c1, false);
        acc.cylinder(x, cy + 0.075, cy + 0.075, 0, 0.21, 0.09, 8, c1, true);
        acc.cylinder(x, cy - 0.075, cy - 0.075, 0, 0.21, 0.09, 8, c1, true);
      }
      // Cable clamp at the bottom.
      acc.cylinder(x, yBot - 0.16, yBot + 0.06, 0, 0.11, 0.11, 6, COL_STEEL_DARK, true);
    }
  }

  // --- Peak finial ----------------------------------------------------------
  acc.cylinder(0, APEX_Y - 0.1, APEX_Y + 0.34, 0, 0.2, 0.06, 8, COL_GOLD, true);
  acc.cylinder(0, APEX_Y + 0.3, APEX_Y + 0.46, 0, 0.11, 0.11, 8, COL_GOLD, true);

  return { steel: steel.build(), accessories: acc.build() };
}

// ---------------------------------------------------------------------------
// Catenary cables: one dynamic BufferGeometry rebuilt as the rider advances.
// ---------------------------------------------------------------------------
const CABLE_SEGS = 18;
const CABLE_RADIAL = 5;
const CABLE_VERTS = CABLE_SEGS + 1;

function buildCableLayout() {
  const vertsPerCable = CABLE_VERTS * CABLE_RADIAL;
  const vertsPerSpan = vertsPerCable * CABLES.length;
  const indicesPerCable = CABLE_SEGS * CABLE_RADIAL * 6;
  const indicesPerSpan = indicesPerCable * CABLES.length;
  const maxVerts = vertsPerSpan * MAX_SPANS;
  const indexArr = new Uint16Array(indicesPerSpan * MAX_SPANS);
  let ii = 0;
  for (let span = 0; span < MAX_SPANS; span++) {
    for (let ci = 0; ci < CABLES.length; ci++) {
      const base = span * vertsPerSpan + ci * vertsPerCable;
      for (let s = 0; s < CABLE_SEGS; s++) {
        for (let r = 0; r < CABLE_RADIAL; r++) {
          const a = base + s * CABLE_RADIAL + r;
          const b = base + s * CABLE_RADIAL + ((r + 1) % CABLE_RADIAL);
          const c = a + CABLE_RADIAL;
          const d = b + CABLE_RADIAL;
          indexArr[ii++] = a; indexArr[ii++] = c; indexArr[ii++] = b;
          indexArr[ii++] = b; indexArr[ii++] = c; indexArr[ii++] = d;
        }
      }
    }
  }
  return { vertsPerCable, vertsPerSpan, indicesPerSpan, maxVerts, indexArr };
}

function createCableMesh() {
  const layout = buildCableLayout();
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(layout.maxVerts * 3);
  const nor = new Float32Array(layout.maxVerts * 3);
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage));
  geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3).setUsage(THREE.DynamicDrawUsage));
  geo.setIndex(new THREE.BufferAttribute(layout.indexArr, 1));
  geo.setDrawRange(0, 0);
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6);
  const mat = new THREE.MeshStandardMaterial({
    color: 0x3b3531,
    roughness: 0.42,
    metalness: 0.38,
    emissive: 0x150f0b,
    emissiveIntensity: 0.5,
    side: THREE.DoubleSide,
    fog: true,
  });
  addWarmRim(mat, 0.34, 2.0, 1.0, 0.68, 0.38);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  mesh.castShadow = false;
  mesh.receiveShadow = false;
  mesh.name = 'powerline-cables';
  return { mesh, geo, pos, nor, mat, layout };
}

// Warm Fresnel rim injected into the standard material: keeps the steel a
// dark silhouette while giving the lattice edges a late-sun glow and sunset
// fill so the forms read against the bright sky.
function addWarmRim(material, strength, power, r, g, b) {
  material.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <opaque_fragment>',
      `{
        vec3 rimN = normalize(normal);
        vec3 rimV = normalize(vViewPosition);
        float rimF = pow(1.0 - clamp(dot(rimN, rimV), 0.0, 1.0), ${power.toFixed(2)});
        outgoingLight += vec3(${r.toFixed(2)}, ${g.toFixed(2)}, ${b.toFixed(2)}) * rimF * ${strength.toFixed(2)};
      }
      #include <opaque_fragment>`
    );
  };
  material.customProgramCacheKey = () => `pylon-rim-${strength}-${power}`;
}

// ---------------------------------------------------------------------------
// Factory
// ---------------------------------------------------------------------------
export function createPowerLines(scene) {
  const group = new THREE.Group();
  group.name = 'powerlines';
  scene.add(group);

  // --- Steel tower instancing ---
  const { steel: steelGeo, accessories: accGeo } = buildTowerGeometry();

  const steelMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.52,
    metalness: 0.32,
    color: 0xffffff,
    emissive: 0x1a130e,
    emissiveIntensity: 0.55,
    fog: true,
  });
  addWarmRim(steelMat, 0.62, 2.4, 1.0, 0.64, 0.34);
  const accMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.34,
    metalness: 0.12,
    color: 0xffffff,
    emissive: 0x1a130e,
    emissiveIntensity: 0.35,
    fog: true,
  });
  addWarmRim(accMat, 0.4, 2.6, 1.0, 0.7, 0.4);
  const footMat = new THREE.MeshStandardMaterial({
    color: 0x9a8f7b,
    roughness: 0.95,
    metalness: 0.0,
    fog: true,
  });

  const towerMesh = new THREE.InstancedMesh(steelGeo, steelMat, MAX_TOWERS);
  towerMesh.name = 'pylon-steel';
  towerMesh.frustumCulled = false;
  towerMesh.castShadow = true;
  towerMesh.receiveShadow = true;
  towerMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  towerMesh.count = 0;
  group.add(towerMesh);

  const accMesh = new THREE.InstancedMesh(accGeo, accMat, MAX_TOWERS);
  accMesh.name = 'pylon-insulators';
  accMesh.frustumCulled = false;
  accMesh.castShadow = false;
  accMesh.receiveShadow = false;
  accMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  accMesh.count = 0;
  group.add(accMesh);

  const footGeo = new THREE.BoxGeometry(1, 1, 1);
  const footMesh = new THREE.InstancedMesh(footGeo, footMat, MAX_TOWERS * 4);
  footMesh.name = 'pylon-footings';
  footMesh.frustumCulled = false;
  footMesh.castShadow = false;
  footMesh.receiveShadow = true;
  footMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  footMesh.count = 0;
  group.add(footMesh);

  // --- Cables ---
  const cables = createCableMesh();
  group.add(cables.mesh);

  // --- Tower data cache (deterministic per index) ---
  const towerCache = new Map();
  function getTower(k) {
    let t = towerCache.get(k);
    if (t) return t;
    const h1 = hash2(k, 11, 901);
    const h2 = hash2(k, 29, 902);
    const h3 = hash2(k, 47, 903);
    const zArg = FIRST_TOWER_Z - k * SPACING + (h1 - 0.5) * 2 * Z_JITTER;
    const lateral = LATERAL + (h2 - 0.5) * 2 * LATERAL_JITTER;
    const p = pathOffsetPoint(zArg, lateral);
    const f = pathFrame(zArg);
    const yaw = f.yaw;
    const scale = 0.94 + 0.1 * h3; // 33.5–37.2 m tall
    const cs = Math.cos(yaw), sn = Math.sin(yaw);
    const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    let maxTh = -Infinity;
    const foots = [];
    for (const [fx, fz] of corners) {
      const lx = fx * BASE_HALF * scale;
      const lz = fz * BASE_HALF * scale;
      const wx = p.x + lx * cs + lz * sn;
      const wz = p.z - lx * sn + lz * cs;
      const th = terrainHeight(wx, wz);
      if (th > maxTh) maxTh = th;
      foots.push({ x: wx, z: wz, th });
    }
    t = {
      k,
      x: p.x,
      z: p.z,
      y: maxTh + 0.14,
      yaw,
      scale,
      foots,
      quat: new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), yaw),
    };
    if (towerCache.size > 96) towerCache.clear();
    towerCache.set(k, t);
    return t;
  }

  function attachWorld(t, def, out) {
    const c = Math.cos(t.yaw), s = Math.sin(t.yaw);
    const lx = def.x * t.scale;
    out[0] = t.x + lx * c;
    out[1] = t.y + def.y * t.scale;
    out[2] = t.z - lx * s;
    return out;
  }

  // --- State ---
  let quality = 2;
  let lastCableZ = Infinity;
  const tmpMat = new THREE.Matrix4();
  const tmpPos = new THREE.Vector3();
  const tmpScale = new THREE.Vector3();
  const tmpPos2 = new THREE.Vector3();
  const tmpQuat = new THREE.Quaternion();
  const ONE = new THREE.Vector3(1, 1, 1);
  const p0 = [0, 0, 0];
  const p1 = [0, 0, 0];

  function visibleRange(playerZ) {
    const kMin = Math.ceil((FIRST_TOWER_Z - (playerZ + BEHIND_RANGE)) / SPACING);
    const kMax = Math.floor((FIRST_TOWER_Z - (playerZ - AHEAD_RANGE)) / SPACING);
    return { kMin, kMax };
  }

  function updateTowers(playerZ) {
    const { kMin, kMax } = visibleRange(playerZ);
    let n = 0;
    let f = 0;
    for (let k = kMin - 1; k <= kMax + 1 && n < MAX_TOWERS; k++) {
      const t = getTower(k);
      tmpPos.set(t.x, t.y, t.z);
      tmpScale.set(t.scale, t.scale, t.scale);
      tmpMat.compose(tmpPos, t.quat, tmpScale);
      towerMesh.setMatrixAt(n, tmpMat);
      accMesh.setMatrixAt(n, tmpMat);
      n++;
      // Footings: concrete pedestals bridging slope to the base plane.
      const cs = Math.cos(t.yaw), sn = Math.sin(t.yaw);
      for (const ft of t.foots) {
        if (f >= MAX_TOWERS * 4) break;
        const top = t.y + 0.24;
        const bottom = ft.th - 0.9;
        const h = Math.max(0.6, top - bottom);
        tmpPos2.set(ft.x, (top + bottom) * 0.5, ft.z);
        tmpQuat.setFromAxisAngle(new THREE.Vector3(0, 1, 0), t.yaw);
        tmpScale.set(0.92, h, 0.92);
        tmpMat.compose(tmpPos2, tmpQuat, tmpScale);
        footMesh.setMatrixAt(f++, tmpMat);
      }
      void cs; void sn;
    }
    towerMesh.count = n;
    accMesh.count = n;
    footMesh.count = f;
    towerMesh.instanceMatrix.needsUpdate = true;
    accMesh.instanceMatrix.needsUpdate = true;
    footMesh.instanceMatrix.needsUpdate = true;
  }

  // Rebuild all visible cable spans into the shared dynamic buffer.
  function rebuildCables(playerZ) {
    const { kMin, kMax } = visibleRange(playerZ);
    const kSpanStart = kMin - 1;
    const kSpanEnd = kMax + 1;
    const { pos, nor, layout } = cables;
    const { vertsPerCable, vertsPerSpan } = layout;
    let spanCount = 0;
    const R = quality <= 0 ? 4 : CABLE_RADIAL;

    for (let k = kSpanStart; k <= kSpanEnd && spanCount < MAX_SPANS; k++) {
      const ta = getTower(k);
      const tb = getTower(k + 1);
      // Span chord length for sag scaling.
      const sx = tb.x - ta.x, sz = tb.z - ta.z;
      const spanLen = Math.hypot(sx, sz);
      const sagScale = spanLen / SPACING;
      let vo = spanCount * vertsPerSpan;
      for (let ci = 0; ci < CABLES.length; ci++) {
        const def = CABLES[ci];
        attachWorld(ta, def, p0);
        attachWorld(tb, def, p1);
        const h = hash2(k, ci * 37 + 5, 771);
        const sag = def.sag * sagScale * (0.88 + 0.24 * h);
        // Gentle lateral wind bow of the wire belly.
        const bow = 0.5 * def.bump * (0.4 + 0.6 * h);
        const baseAngle = (ci * 1.7 + k * 0.4) % 6.283;
        const bowX = Math.cos(baseAngle) * bow;
        const bowZ = Math.sin(baseAngle) * bow * 0.5;
        const radius = def.r * (quality <= 0 ? 1.15 : 1.0);

        // Sample centreline first.
        for (let s = 0; s <= CABLE_SEGS; s++) {
          const t = s / CABLE_SEGS;
          const u = 4 * t * (1 - t);
          const cx = p0[0] + (p1[0] - p0[0]) * t + bowX * u;
          const cy = p0[1] + (p1[1] - p0[1]) * t - sag * u;
          const cz = p0[2] + (p1[2] - p0[2]) * t + bowZ * u;

          // Tangent via analytic derivative.
          const tx = (p1[0] - p0[0]) + bowX * 4 * (1 - 2 * t);
          const ty = (p1[1] - p0[1]) - sag * 4 * (1 - 2 * t);
          const tz = (p1[2] - p0[2]) + bowZ * 4 * (1 - 2 * t);
          const tl = Math.hypot(tx, ty, tz) || 1;
          const ux = tx / tl, uy = ty / tl, uz = tz / tl;
          // side = normalize(cross(tangent, up)); up=(0,1,0) → (uz*?, ...)
          let sxx = uz * 1 - uy * 0;
          let syy = ux * 0 - uz * 0;
          let szz = ux * 0 - uy * 1;
          // cross(t, up) = (t.y*0 - t.z*1, t.z*0 - t.x*0, t.x*1 - t.y*0) = (-tz, 0, tx)
          sxx = -uz; syy = 0; szz = ux;
          let sl = Math.hypot(sxx, syy, szz);
          if (sl < 1e-3) { sxx = 1; syy = 0; szz = 0; sl = 1; }
          sxx /= sl; syy /= sl; szz /= sl;
          // up2 = cross(side, tangent)
          const ux2 = syy * uz - szz * uy;
          const uy2 = szz * ux - sxx * uz;
          const uz2 = sxx * uy - syy * ux;

          for (let r = 0; r < R; r++) {
            const ang = (r / R) * Math.PI * 2;
            const ca = Math.cos(ang), sa = Math.sin(ang);
            const nx = sxx * ca + ux2 * sa;
            const ny = syy * ca + uy2 * sa;
            const nz = szz * ca + uz2 * sa;
            const o = (vo + s * R + r) * 3;
            pos[o] = cx + nx * radius;
            pos[o + 1] = cy + ny * radius;
            pos[o + 2] = cz + nz * radius;
            nor[o] = nx; nor[o + 1] = ny; nor[o + 2] = nz;
          }
        }
        vo += vertsPerCable;
      }
      spanCount++;
    }
    cables.geo.attributes.position.needsUpdate = true;
    cables.geo.attributes.normal.needsUpdate = true;
    cables.geo.setDrawRange(0, spanCount * layout.indicesPerSpan);
  }

  function update(playerZ, elapsed, dt) {
    if (!Number.isFinite(playerZ)) return;
    updateTowers(playerZ);
    if (!Number.isFinite(lastCableZ) || Math.abs(playerZ - lastCableZ) > 9) {
      rebuildCables(playerZ);
      lastCableZ = playerZ;
    }
  }

  function setQuality(q) {
    quality = clamp(q | 0, 0, 2);
    towerMesh.castShadow = quality > 0;
    cables.mesh.castShadow = quality >= 2;
    lastCableZ = Infinity; // force cable rebuild for new tessellation
  }

  // First build so the module is ready even before the first update().
  update(0, 0, 0);

  return { update, setQuality, group, towerMesh, cables: cables.mesh };
}

export const POWERLINE_CONFIG = {
  FIRST_TOWER_Z,
  SPACING,
  LATERAL,
  height: APEX_Y,
};
