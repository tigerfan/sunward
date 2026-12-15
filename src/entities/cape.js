// Flowing crimson hero cape — real-time Verlet cloth for SUNWARD.
//
// An 11 x 16 particle grid anchored at the rider's two collarbones + centre
// back, simulated in world space. Forces: gravity, speed-scaled relative wind
// with quadratic drag, an updraft over the rider's back, gusty turbulence,
// speed lift, centrifugal swing in turns, collision spheres against the
// rider/saddle/rear wheel and terrain collision.
//
// API:
//   const cape = createCape(scene);
//   cape.update({ dt, elapsed, anchors: { left, center, right }, spheres: [...],
//                 speed, steer, roll, yaw, boosting, grounded, baseY });
//   cape.reset(anchors, yaw);   cape.setQuality(q);   cape.dispose();
//
// The cloth mesh lives in world space (identity transform) and is added
// directly to the scene by createCape(scene).

import * as THREE from 'three';
import { terrainHeight } from '../core/world.js';
import { THEME } from '../core/theme.js';
import { clamp, lerp, smoothstep, fbm2 } from '../core/noise.js';

const COLS = 11;
const ROWS = 16;
const COUNT = COLS * ROWS;

// Rest geometry (metres) — a long, broad hero cape.
const TOP_WIDTH = 0.47;
const HEM_WIDTH = 1.5;
const LENGTH = 1.5;
const ROW_SEG = LENGTH / (ROWS - 1);
const TRIM_HEM = 0.086;
const TRIM_SIDE = 0.036;
const STEP = 1 / 120;

function rowRestH(r) {
  const rn = r / (ROWS - 1);
  return (TOP_WIDTH + (HEM_WIDTH - TOP_WIDTH) * Math.pow(rn, 1.16)) / (COLS - 1);
}
function rowRestV(r) {
  const rn = r / (ROWS - 1);
  return ROW_SEG * (0.93 + 0.14 * rn);
}
const REST_H = new Float32Array(ROWS);
const REST_V = new Float32Array(ROWS - 1);
for (let r = 0; r < ROWS; r++) REST_H[r] = rowRestH(r);
for (let r = 0; r < ROWS - 1; r++) REST_V[r] = rowRestV(r);

// ---- Constraint graph ------------------------------------------------------
const cA = [];
const cB = [];
const cRest = [];
const cStiff = [];
function addConstraint(a, b, rest, stiff) {
  cA.push(a);
  cB.push(b);
  cRest.push(rest);
  cStiff.push(stiff);
}
for (let r = 0; r < ROWS; r++) {
  for (let c = 0; c < COLS; c++) {
    const i = r * COLS + c;
    if (c < COLS - 1) addConstraint(i, i + 1, REST_H[r], 1.0);
    if (r < ROWS - 1) addConstraint(i, i + COLS, REST_V[r], 0.98);
    if (r < ROWS - 1 && c < COLS - 1) {
      const diag = Math.hypot(REST_H[r], REST_V[r]);
      addConstraint(i, i + COLS + 1, diag, 0.44);
      addConstraint(i + 1, i + COLS, diag, 0.44);
    }
    // Weak bending constraints for large, soft folds.
    if (c < COLS - 2) addConstraint(i, i + 2, REST_H[r] * 2, 0.22);
    if (r < ROWS - 2) addConstraint(i, i + COLS * 2, REST_V[r] + REST_V[r + 1], 0.1);
  }
}
const N_CONSTRAINTS = cA.length;
const CA = new Int16Array(cA);
const CB = new Int16Array(cB);
const CR = new Float32Array(cRest);
const CS = new Float32Array(cStiff);

// ---- Palette (linear working space via sRGB hex) ---------------------------
// Deep saturated crimson: the warm 3.3-intensity sun lifts it to a rich red,
// while folds fall into wine shadow.
const C_TOP = new THREE.Color(0x8a0c14);
const C_MID = new THREE.Color(0xbc121b);
const C_LOW = new THREE.Color(0xd4181e);
const C_EDGE = new THREE.Color(0xe62425);
const C_CREASE = new THREE.Color(0x43060c);
const C_GOLD_HI = new THREE.Color(0xffd67a);
const C_GOLD_MID = new THREE.Color(0xe5a632);
const C_GOLD_LO = new THREE.Color(0xa5641a);
const C_GOLD_DEEP = new THREE.Color(0x6f410d);

// Scratch
const _tL = new THREE.Vector3();
const _tC = new THREE.Vector3();
const _tR = new THREE.Vector3();

export function createCape(scene, options = {}) {
  const quality = { level: 2 };
  const group = new THREE.Group();
  group.name = 'cape';
  group.frustumCulled = false;

  // ---- Cloth mesh ---------------------------------------------------------
  const positions = new Float32Array(COUNT * 3);
  const colors = new Float32Array(COUNT * 3);
  const uvs = new Float32Array(COUNT * 2);
  const indices = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const i = r * COLS + c;
      uvs[i * 2] = c / (COLS - 1);
      uvs[i * 2 + 1] = 1 - r / (ROWS - 1);
      if (r < ROWS - 1 && c < COLS - 1) {
        const a = i, b = i + 1, d = i + COLS, e = i + COLS + 1;
        indices.push(a, d, b, b, d, e);
      }
    }
  }

  const clothGeo = new THREE.BufferGeometry();
  const posAttr = new THREE.BufferAttribute(positions, 3);
  posAttr.setUsage(THREE.DynamicDrawUsage);
  clothGeo.setAttribute('position', posAttr);
  const colAttr = new THREE.BufferAttribute(colors, 3);
  colAttr.setUsage(THREE.DynamicDrawUsage);
  clothGeo.setAttribute('color', colAttr);
  clothGeo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  clothGeo.setIndex(indices);

  const clothMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    vertexColors: true,
    roughness: 0.86,
    metalness: 0.0,
    sheen: 0.12,
    sheenColor: new THREE.Color(0xff4a22),
    sheenRoughness: 0.7,
    side: THREE.DoubleSide,
    envMapIntensity: 0.25,
  });
  clothMat.shadowSide = THREE.DoubleSide;
  const clothMesh = new THREE.Mesh(clothGeo, clothMat);
  clothMesh.name = 'cape-cloth';
  clothMesh.frustumCulled = false;
  clothMesh.castShadow = true;
  clothMesh.receiveShadow = true;
  clothMesh.renderOrder = 1;

  // ---- Gold trim: hem band + both side borders -----------------------------
  // Built as three strips: hem (COLS pts), left edge (ROWS pts), right edge (ROWS pts).
  const HEM_BASE = 0;
  const LEFT_BASE = COLS * 2;
  const RIGHT_BASE = COLS * 2 + ROWS * 2;
  const TRIM_VERTS = COLS * 2 + ROWS * 2 + ROWS * 2;
  const trimPos = new Float32Array(TRIM_VERTS * 3);
  const trimCol = new Float32Array(TRIM_VERTS * 3);
  const trimUv = new Float32Array(TRIM_VERTS * 2);
  const trimIdx = [];
  function addStrip(base, n) {
    for (let i = 0; i < n; i++) {
      const a = base + i * 2;
      trimUv[a * 2] = 0; trimUv[a * 2 + 1] = i / (n - 1);
      trimUv[(a + 1) * 2] = 1; trimUv[(a + 1) * 2 + 1] = i / (n - 1);
      if (i < n - 1) {
        const b = a + 1, c = a + 2, d = a + 3;
        trimIdx.push(a, c, b, b, c, d);
      }
    }
  }
  addStrip(HEM_BASE, COLS);
  addStrip(LEFT_BASE, ROWS);
  addStrip(RIGHT_BASE, ROWS);
  const trimGeo = new THREE.BufferGeometry();
  trimGeo.setAttribute('position', new THREE.BufferAttribute(trimPos, 3).setUsage(THREE.DynamicDrawUsage));
  trimGeo.setAttribute('color', new THREE.BufferAttribute(trimCol, 3).setUsage(THREE.DynamicDrawUsage));
  trimGeo.setAttribute('uv', new THREE.BufferAttribute(trimUv, 2));
  trimGeo.setIndex(trimIdx);
  const trimMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    vertexColors: true,
    metalness: 0.62,
    roughness: 0.36,
    side: THREE.DoubleSide,
    emissive: new THREE.Color(0x5a3408),
    emissiveIntensity: 0.42,
    envMapIntensity: 1.2,
  });
  trimMat.shadowSide = THREE.DoubleSide;
  const trimMesh = new THREE.Mesh(trimGeo, trimMat);
  trimMesh.name = 'cape-trim';
  trimMesh.frustumCulled = false;
  trimMesh.castShadow = true;
  trimMesh.receiveShadow = true;
  trimMesh.renderOrder = 2;

  group.add(clothMesh, trimMesh);
  scene.add(group);

  // ---- Simulation state ---------------------------------------------------
  const p = positions;
  const pv = new Float32Array(COUNT * 3);
  const anchors = {
    left: new THREE.Vector3(-0.2, 1.5, 0),
    center: new THREE.Vector3(0, 1.55, 0.1),
    right: new THREE.Vector3(0.2, 1.5, 0),
  };
  const anchorsPrev = {
    left: new THREE.Vector3(-0.2, 1.5, 0),
    center: new THREE.Vector3(0, 1.55, 0.1),
    right: new THREE.Vector3(0.2, 1.5, 0),
  };
  let haveAnchors = false;
  let needsReset = true;
  let accumulated = 0;
  const spheres = [];
  let warmSteps = 0;
  let prevSpeed = 0;
  let smoothAccel = 0;
  let smoothSteer = 0;
  let smoothRoll = 0;
  let haveKinematics = false;
  let lastElapsed = 0;
  const ctx = {
    h: STEP,
    t: 0,
    airX: 0,
    airY: 0,
    airZ: 0,
    rightX: 1,
    rightZ: 0,
    dragK: 0.32,
    gravity: -9.8,
    lift: 0,
    swing: 0,
    swirl: 1,
    spread: 0,
    flutter: 0,
    floorY: 0,
    yaw: 0,
    guideK: 0,
    gRise: 0.92,
    gBack: 0.5,
    boostLat: 1,
    gTurn: 0,
  };
  // world positions of the pinned top row (per column), filled each step
  const TOP = new Float32Array(COLS * 3);

  function setAnchorTargets(a) {
    anchors.left.copy(a.left);
    anchors.center.copy(a.center);
    anchors.right.copy(a.right);
  }

  function sampleTop(c, out, al, ac, ar) {
    const t = c / (COLS - 1);
    if (t <= 0.5) {
      const u = t * 2;
      out.x = al.x + (ac.x - al.x) * u;
      out.y = al.y + (ac.y - al.y) * u;
      out.z = al.z + (ac.z - al.z) * u;
    } else {
      const u = (t - 0.5) * 2;
      out.x = ac.x + (ar.x - ac.x) * u;
      out.y = ac.y + (ar.y - ac.y) * u;
      out.z = ac.z + (ar.z - ac.z) * u;
    }
  }

  // Build a relaxed initial drape hanging from the current anchors.
  function initDrape(yaw) {
    const al = anchorsPrev.left;
    const ac = anchorsPrev.center;
    const ar = anchorsPrev.right;
    const sinY = Math.sin(yaw || 0);
    const cosY = Math.cos(yaw || 0);
    const bX = sinY, bZ = cosY; // rider local +Z (backward)
    const rX = cosY, rZ = -sinY; // rider local +X
    const cx = ac.x, cy = ac.y, cz = ac.z;
    const top = { x: 0, y: 0, z: 0 };
    for (let r = 0; r < ROWS; r++) {
      const rn = r / (ROWS - 1);
      const halfW = lerp(TOP_WIDTH / 2, HEM_WIDTH / 2, Math.pow(rn, 1.16));
      const back = 0.07 + 0.5 * Math.pow(rn, 1.35);
      const drop = 1.2 * rn;
      const arc = 0.04 * Math.sin(rn * Math.PI);
      for (let c = 0; c < COLS; c++) {
        const i = r * COLS + c;
        const t = c / (COLS - 1);
        if (r === 0) {
          sampleTop(c, top, al, ac, ar);
          p[i * 3] = top.x;
          p[i * 3 + 1] = top.y;
          p[i * 3 + 2] = top.z;
        } else {
          const offX = (t - 0.5) * 2 * halfW;
          p[i * 3] = cx + rX * offX + bX * back;
          p[i * 3 + 1] = cy - drop + arc + 0.02 * Math.sin(t * Math.PI * 3 + rn * 4);
          p[i * 3 + 2] = cz + rZ * offX + bZ * back;
        }
        pv[i * 3] = p[i * 3];
        pv[i * 3 + 1] = p[i * 3 + 1];
        pv[i * 3 + 2] = p[i * 3 + 2];
      }
    }
    haveAnchors = true;
    needsReset = false;
  }

  function reset(a, yaw) {
    if (a) {
      anchors.left.copy(a.left);
      anchors.center.copy(a.center);
      anchors.right.copy(a.right);
    }
    anchorsPrev.left.copy(anchors.left);
    anchorsPrev.center.copy(anchors.center);
    anchorsPrev.right.copy(anchors.right);
    initDrape(yaw ?? ctx.yaw ?? 0);
    warmSteps = 40;
    accumulated = 0;
  }

  // Read rider kinematics & derive frame forces.
  function applyKinematics(speed, steer, roll, dt, yaw, boosting, grounded) {
    const sinY = Math.sin(yaw);
    const cosY = Math.cos(yaw);
    const fwdX = -sinY, fwdZ = -cosY;
    const rightX = cosY, rightZ = -sinY;
    if (dt > 1e-4) {
      const accel = clamp((speed - prevSpeed) / dt, -22, 22);
      smoothAccel = lerp(smoothAccel, accel, 1 - Math.exp(-6 * dt));
    }
    prevSpeed = speed;
    smoothSteer = lerp(smoothSteer, steer, 1 - Math.exp(-5 * dt));
    smoothRoll = lerp(smoothRoll, roll, 1 - Math.exp(-5 * dt));

    const windX = options.windX ?? THEME.windX;
    const windZ = options.windZ ?? THEME.windZ;
    const t = ctx.t;
    const g1 = fbm2(t * 0.33, 2.7, 2, 91);
    const g2 = fbm2(t * 0.47 + 11.3, 8.1, 2, 37);
    const gustX = g1 * THEME.windGustX * 2.1 + g2 * 1.1;
    const gustZ = g1 * THEME.windGustZ * 2.0 - g2 * 0.9;

    // Ambient wind matters when slow; at speed the apparent wind is dominated
    // by the rider's own velocity (mostly straight back, with a gentle drift).
    const windScale = lerp(1.0, 0.32, smoothstep(2.0, 11.0, speed));
    // Relative wind = wind − rider velocity, plus a little acceleration.
    const relWX = windX * windScale - fwdX * (speed + smoothAccel * 0.3);
    const relWZ = windZ * windScale - fwdZ * (speed + smoothAccel * 0.3);
    const relMag = Math.hypot(relWX, relWZ);
    // Calm breeze barely moves the cape; above walking pace the wind takes over.
    const ramp = 0.16 + 0.84 * smoothstep(3.0, 8.0, relMag);
    ctx.airX = (relWX + gustX) * ramp;
    ctx.airZ = (relWZ + gustZ) * ramp;
    // Hero sweep: the gusty crosswind catches the cape and sweeps it up-left
    // behind the rider, so it reads as a broad banner instead of a foreshortened
    // strip from the chase camera.
    const sweepK = 0.3 + 0.12 * clamp(speed / 17, 0, 1) + 0.44 * smoothstep(10.5, 15.5, speed);
    const sweep = -sweepK * speed * smoothstep(1.5, 7.0, speed);
    ctx.airX += rightX * sweep * ramp;
    ctx.airZ += rightZ * sweep * ramp;

    // Updraft over the rider's back + speed lift: the cape rises like a wing.
    const speedF = clamp(speed / 17, 0, 1);
    const fly = smoothstep(1.5, 7.0, speed);
    const boostK = boosting ? 1 : 0;
    ctx.airY = ((0.16 + 0.08 * speedF) * speed * fly + boostK * 1.5) * ramp + (0.6 * g1 - 0.4 * g2) * ramp;
    ctx.lift = (2.2 * fly + boostK * 2.5) * (0.9 + 0.1 * speedF);
    ctx.gravity = -9.8 + 8.2 * fly; // effective gravity eases as the cape starts flying
    // Centrifugal / lean swing: turning right pushes the cloth left (outward).
    const turn = clamp(smoothSteer * 0.85 + smoothRoll * 1.55, -1.6, 1.6);
    ctx.swing = -turn * clamp(speed, 0, 18) * 2.0;
    // Wing/sail guide: a soft spring toward a broad, cambered, wind-blown
    // banner shape that sweeps up-left behind the rider. This keeps the cape
    // reading as a big folded wing from the chase camera instead of rolling
    // into a cone, while wind, turbulence and collisions supply the life.
    ctx.guideK = 62 * fly;
    ctx.gRise = 1.0 + 0.16 * boostK;
    ctx.gBack = 0.52 - 0.08 * boostK;
    ctx.boostLat = 1 + 0.16 * boostK;
    ctx.gTurn = -turn * 0.34;
    // Edge spread & flutter grow with speed.
    ctx.spread = 8 * smoothstep(3.0, 11, speed) + boostK * 3;
    ctx.flutter = 0.95 + speed * 0.16;
    ctx.swirl = 0.62 + clamp(speed, 0, 20) * 0.13;
    ctx.rightX = rightX;
    ctx.rightZ = rightZ;
    ctx.yaw = yaw;
  }

  // One fixed-size Verlet step.
  function step(h) {
    const t = ctx.t;
    const steps = ctx._steps || 1;
    const stepIndex = ctx._stepIndex || 0;
    const frac = (stepIndex + 1) / steps;

    _tL.lerpVectors(anchorsPrev.left, anchors.left, frac);
    _tC.lerpVectors(anchorsPrev.center, anchors.center, frac);
    _tR.lerpVectors(anchorsPrev.right, anchors.right, frac);

    // Pin top row exactly to the collar line.
    {
      const tx = anchors.center.x - anchorsPrev.center.x;
      const ty = anchors.center.y - anchorsPrev.center.y;
      const tz = anchors.center.z - anchorsPrev.center.z;
      const tmp = { x: 0, y: 0, z: 0 };
      for (let c = 0; c < COLS; c++) {
        const i = c * 3;
        sampleTop(c, tmp, _tL, _tC, _tR);
        TOP[i] = tmp.x; TOP[i + 1] = tmp.y; TOP[i + 2] = tmp.z;
        p[i] = tmp.x; p[i + 1] = tmp.y; p[i + 2] = tmp.z;
        pv[i] = tmp.x - tx * frac * 0.5;
        pv[i + 1] = tmp.y - ty * frac * 0.5;
        pv[i + 2] = tmp.z - tz * frac * 0.5;
      }
    }

    const invH = 1 / h;
    const hh = h * h;
    const damp = 0.9945;
    const airX = ctx.airX, airY = ctx.airY, airZ = ctx.airZ;
    const dragK = ctx.dragK;
    const grav = ctx.gravity;
    const lift = ctx.lift;
    const swing = ctx.swing;
    const swirl = ctx.swirl;
    const spread = ctx.spread;
    const flutter = ctx.flutter;
    const rX = ctx.rightX, rZ = ctx.rightZ;
    const bX = Math.sin(ctx.yaw), bZ = Math.cos(ctx.yaw);
    const guideK = ctx.guideK;
    const gRise = ctx.gRise, gBack = ctx.gBack, boostLat = ctx.boostLat, gTurn = ctx.gTurn;
    const ph = t * 5.0;
    const ph2 = t * 2.3;

    for (let r = 1; r < ROWS; r++) {
      const rn = r / (ROWS - 1);
      const rowLift = 0.2 + 0.8 * rn;
      const rowSpread = Math.pow(rn, 1.15);
      const rnRise = Math.pow(rn, 1.1);
      const rnBack = Math.pow(rn, 1.08);
      for (let c = 0; c < COLS; c++) {
        const i = (r * COLS + c) * 3;
        const edgeC = (c / (COLS - 1)) * 2 - 1;
        const edgeLift = 1 + 0.12 * edgeC * edgeC;
        // windward (right) side stays calm over the back; leeward side flies
        const sideW = 0.5 + 0.5 * ((1 - edgeC) * 0.5);
        const x = p[i], y = p[i + 1], z = p[i + 2];
        const vx = (x - pv[i]) * invH;
        const vy = (y - pv[i + 1]) * invH;
        const vz = (z - pv[i + 2]) * invH;

        // Turbulent air: travelling waves down the cloth grow with speed.
        const swX = (Math.sin(ph - r * 0.7 + c * 0.5) * 0.75 + Math.sin(ph * 0.43 + c * 1.25 + 1.1) * 0.5) * swirl;
        const swY = (Math.sin(ph * 1.07 - r * 0.62 + c * 0.42 + 2.1) * 0.9 + Math.sin(ph * 0.57 + r * 0.45 + 0.5) * 0.45) * swirl;
        const swZ = Math.cos(ph * 0.91 - r * 0.55 + c * 0.58) * 0.6 * swirl;
        let rx = airX + swX - vx;
        let ry = airY * (0.45 + 0.55 * sideW) + swY - vy;
        let rz = airZ + swZ - vz;
        const rmag = Math.sqrt(rx * rx + ry * ry + rz * rz + 1e-8);
        const rclamp = rmag > 28 ? 28 / rmag : 1;
        const k = dragK * rmag * rclamp;
        let ax = rx * k;
        let ay = ry * k + grav + lift * rowLift * edgeLift * (0.35 + 0.65 * sideW);
        let az = rz * k;

        // Big soft billow across the width + flaring edges.
        const edge = edgeC;
        const billow = Math.sin(rn * 3.4 - ph2 * 1.3 + edge * 1.4) * 1.6 * flutter * rowSpread;
        const lat = swing * rowLift + spread * rowSpread * edge * (0.55 + 0.45 * Math.abs(edge)) + billow;
        ax += rX * lat;
        az += rZ * lat;
        // broad pleats across the width + flutter along the trailing direction
        const pleat = Math.sin(edge * 3.9 + rn * 2.4 - ph2 * 1.65 + 0.6) * 2.8 * flutter * rowSpread * (0.3 + 0.7 * sideW);
        const flap = Math.sin(ph * 1.37 - r * 0.85 + c * 0.62) * 1.9 * flutter * rowSpread * (0.35 + 0.65 * sideW);
        ay += pleat + flap;

        // Soft sail guide toward the wind-blown banner shape.
        if (guideK > 0.01) {
          const ti = c * 3;
          const edgeSq = edge * edge;
          const wave = Math.sin(ph2 * 1.7 - rn * 3.1 + edge * 2.2);
          // asymmetric wing: the leeward (left) side lifts high and sweeps out
          // like a banner; the windward (right) side stays low over the back so
          // the hat and shoulders stay readable from the chase camera.
          const sideL = (1 - edge) * 0.5;
          const rippleW = 0.3 + 0.7 * sideL;
          const latOff = (-0.56 + 0.42 * edge + 0.18 * edge * edge) * boostLat * Math.pow(rn, 1.05) + gTurn;
          const riseG = gRise * (0.3 + 1.02 * sideL) * rnRise * (1 + 0.04 * wave)
            + 0.1 * (1 - edgeSq) * rn * rippleW
            + 0.085 * Math.sin(edge * 5.0 + rn * 2.3 - ph2 * 2.1 + 0.8) * rn * rippleW;
          const backG = gBack * rnBack
            + 0.24 * (1 - edgeSq) * Math.pow(rn, 1.5)
            + 0.075 * Math.cos(edge * 4.2 - rn * 2.9 + ph2 * 1.9) * rn * rippleW;
          const gxT = TOP[ti] + rX * latOff + bX * backG;
          const gyT = TOP[ti + 1] + riseG + 0.05 * Math.sin(ph * 1.1 - rn * 4.2 + edge * 1.8) * rn;
          const gzT = TOP[ti + 2] + rZ * latOff + bZ * backG;
          ax += (gxT - x) * guideK;
          ay += (gyT - y) * guideK;
          az += (gzT - z) * guideK;
        }

        const amag = Math.sqrt(ax * ax + ay * ay + az * az);
        if (amag > 210) {
          const s = 210 / amag;
          ax *= s; ay *= s; az *= s;
        }

        const nx = x + (x - pv[i]) * damp + ax * hh;
        const ny = y + (y - pv[i + 1]) * damp + ay * hh;
        const nz = z + (z - pv[i + 2]) * damp + az * hh;
        pv[i] = x; pv[i + 1] = y; pv[i + 2] = z;
        p[i] = nx; p[i + 1] = ny; p[i + 2] = nz;
      }
    }

    // Constraint iterations (Gauss-Seidel).
    const iters = quality.level <= 0 ? 3 : quality.level === 1 ? 5 : 6;
    const pinned = COLS * 3;
    for (let it = 0; it < iters; it++) {
      for (let ci = 0; ci < N_CONSTRAINTS; ci++) {
        const a = CA[ci] * 3;
        const b = CB[ci] * 3;
        const dx = p[b] - p[a];
        const dy = p[b + 1] - p[a + 1];
        const dz = p[b + 2] - p[a + 2];
        const d2 = dx * dx + dy * dy + dz * dz;
        if (d2 < 1e-10) continue;
        const d = Math.sqrt(d2);
        const rest = CR[ci];
        const diff = ((d - rest) / d) * CS[ci];
        const ra = a < pinned;
        const rb = b < pinned;
        if (ra && rb) continue;
        if (ra) {
          p[b] -= dx * diff; p[b + 1] -= dy * diff; p[b + 2] -= dz * diff;
        } else if (rb) {
          p[a] += dx * diff; p[a + 1] += dy * diff; p[a + 2] += dz * diff;
        } else {
          const hx = dx * diff * 0.5, hy = dy * diff * 0.5, hz = dz * diff * 0.5;
          p[a] += hx; p[a + 1] += hy; p[a + 2] += hz;
          p[b] -= hx; p[b + 1] -= hy; p[b + 2] -= hz;
        }
      }
    }

    // Collisions: rider / saddle / wheel spheres.
    for (let r = 1; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const i = (r * COLS + c) * 3;
        for (let s = 0; s < spheres.length; s++) {
          const sp = spheres[s];
          const dx = p[i] - sp.x, dy = p[i + 1] - sp.y, dz = p[i + 2] - sp.z;
          const rr = sp.r + 0.025;
          const d2 = dx * dx + dy * dy + dz * dz;
          if (d2 < rr * rr && d2 > 1e-8) {
            const d = Math.sqrt(d2);
            const push = (rr - d) / d;
            p[i] += dx * push; p[i + 1] += dy * push; p[i + 2] += dz * push;
            pv[i] += dx * push * 0.55; pv[i + 1] += dy * push * 0.55; pv[i + 2] += dz * push * 0.55;
          }
        }
      }
    }

    // Terrain collision: keep the hem above the ground (+0.14 m).
    const floorBase = ctx.floorY;
    for (let r = 1; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const i = (r * COLS + c) * 3;
        if (p[i + 1] < floorBase + 1.2) {
          const hh2 = terrainHeight(p[i], p[i + 2]);
          const floor = hh2 + 0.14;
          if (p[i + 1] < floor) {
            const pen = floor - p[i + 1];
            p[i + 1] = floor;
            pv[i] += (p[i] - pv[i]) * 0.35 * Math.min(1, pen * 30);
            pv[i + 2] += (p[i + 2] - pv[i + 2]) * 0.35 * Math.min(1, pen * 30);
            pv[i + 1] = p[i + 1] - (p[i + 1] - pv[i + 1]) * 0.2;
          }
        }
      }
    }
  }

  function simulateFrame(dt) {
    accumulated += dt;
    const maxSteps = 6;
    let steps = Math.floor(accumulated / STEP);
    if (steps < 1) steps = 1;
    if (steps > maxSteps) steps = maxSteps;
    accumulated -= steps * STEP;
    if (accumulated > STEP * 2) accumulated = 0;
    ctx._steps = steps;
    for (let s = 0; s < steps; s++) {
      ctx._stepIndex = s;
      ctx.t += STEP;
      step(STEP);
    }
  }

  // ---- Visual update: colours, trim, normals ------------------------------
  const tmpColor = new THREE.Color();
  const tmpColor2 = new THREE.Color();

  function updateColors() {
    for (let r = 0; r < ROWS; r++) {
      const rn = r / (ROWS - 1);
      for (let c = 0; c < COLS; c++) {
        const i = r * COLS + c;
        const i3 = i * 3;
        const x = p[i3], y = p[i3 + 1], z = p[i3 + 2];
        let compH = 0, nH = 0;
        if (c > 0) {
          const j = i3 - 3;
          compH += (REST_H[r] - Math.hypot(x - p[j], y - p[j + 1], z - p[j + 2])) / REST_H[r]; nH++;
        }
        if (c < COLS - 1) {
          const j = i3 + 3;
          compH += (REST_H[r] - Math.hypot(x - p[j], y - p[j + 1], z - p[j + 2])) / REST_H[r]; nH++;
        }
        compH /= nH || 1;
        let compV = 0, nV = 0;
        if (r > 0) {
          const j = i3 - COLS * 3;
          compV += (REST_V[r - 1] - Math.hypot(x - p[j], y - p[j + 1], z - p[j + 2])) / REST_V[r - 1]; nV++;
        }
        if (r < ROWS - 1) {
          const j = i3 + COLS * 3;
          compV += (REST_V[r] - Math.hypot(x - p[j], y - p[j + 1], z - p[j + 2])) / REST_V[r]; nV++;
        }
        compV /= nV || 1;
        const t = c / (COLS - 1);
        const edge = Math.abs(t - 0.5) * 2;
        const fold = clamp(compV * 2.1 + compH * 1.1, 0, 1);
        const mottle = fbm2(c * 0.55 + 3.1, r * 0.4 - 1.7, 2, 77);

        if (rn < 0.4) tmpColor.copy(C_TOP).lerp(C_MID, smoothstep(0.0, 0.4, rn));
        else tmpColor.copy(C_MID).lerp(C_LOW, smoothstep(0.4, 0.95, rn));

        // sun-warmed outer edges and hem
        tmpColor.lerp(C_EDGE, smoothstep(0.72, 1.0, edge) * 0.34 + smoothstep(0.82, 1.0, rn) * 0.2);
        // creases → deep wine shadow
        tmpColor2.copy(C_CREASE);
        tmpColor.lerp(tmpColor2, clamp(fold * 1.0 + 0.04, 0, 0.86));
        let shade = 0.76 + 0.24 * smoothstep(0.0, 0.2, rn);
        shade *= 1 + mottle * 0.11;
        shade *= 0.94 + 0.06 * edge;
        tmpColor.multiplyScalar(shade);

        colors[i3] = tmpColor.r;
        colors[i3 + 1] = tmpColor.g;
        colors[i3 + 2] = tmpColor.b;
      }
    }
    colAttr.needsUpdate = true;
  }

  // Gold trim: hem band + side borders following the cloth edge.
  function updateTrim() {
    // --- hem band (follows the bottom row, extending beyond the cloth) ---
    const rLast = ROWS - 1;
    const rPrev = ROWS - 2;
    for (let c = 0; c < COLS; c++) {
      const i = (rLast * COLS + c) * 3;
      const j = (rPrev * COLS + c) * 3;
      let dx = p[i] - p[j], dy = p[i + 1] - p[j + 1], dz = p[i + 2] - p[j + 2];
      const len = Math.hypot(dx, dy, dz) || 1;
      dx /= len; dy /= len; dz /= len;
      const o = (HEM_BASE + c * 2) * 3;
      trimPos[o] = p[i]; trimPos[o + 1] = p[i + 1]; trimPos[o + 2] = p[i + 2];
      trimPos[o + 3] = p[i] + dx * TRIM_HEM;
      trimPos[o + 4] = p[i + 1] + dy * TRIM_HEM;
      trimPos[o + 5] = p[i + 2] + dz * TRIM_HEM;
      const t = c / (COLS - 1);
      const edge = Math.abs(t - 0.5) * 2;
      tmpColor.copy(C_GOLD_MID).lerp(C_GOLD_HI, 0.35 + 0.4 * (1 - edge));
      tmpColor2.copy(C_GOLD_DEEP).lerp(C_GOLD_LO, 0.6 + 0.4 * (1 - edge));
      const oc = (HEM_BASE + c * 2) * 3;
      trimCol[oc] = tmpColor2.r; trimCol[oc + 1] = tmpColor2.g; trimCol[oc + 2] = tmpColor2.b;
      trimCol[oc + 3] = tmpColor.r; trimCol[oc + 4] = tmpColor.g; trimCol[oc + 5] = tmpColor.b;
    }
    // --- side borders (row 0..ROWS-1, extending outward from the edge) ---
    for (let side = 0; side < 2; side++) {
      const base = side === 0 ? LEFT_BASE : RIGHT_BASE;
      for (let r = 0; r < ROWS; r++) {
        const cEdge = side === 0 ? 0 : COLS - 1;
        const cIn = side === 0 ? 1 : COLS - 2;
        const i = (r * COLS + cEdge) * 3;
        const j = (r * COLS + cIn) * 3;
        let dx = p[i] - p[j], dy = p[i + 1] - p[j + 1], dz = p[i + 2] - p[j + 2];
        const len = Math.hypot(dx, dy, dz) || 1;
        dx /= len; dy /= len; dz /= len;
        // taper slightly at the collar
        const rn = r / (ROWS - 1);
        const w = TRIM_SIDE * (0.55 + 0.45 * smoothstep(0.0, 0.25, rn));
        const o = (base + r * 2) * 3;
        trimPos[o] = p[i]; trimPos[o + 1] = p[i + 1]; trimPos[o + 2] = p[i + 2];
        trimPos[o + 3] = p[i] + dx * w;
        trimPos[o + 4] = p[i + 1] + dy * w;
        trimPos[o + 5] = p[i + 2] + dz * w;
        tmpColor.copy(C_GOLD_MID).lerp(C_GOLD_HI, 0.3 + 0.45 * rn);
        tmpColor2.copy(C_GOLD_DEEP).lerp(C_GOLD_LO, 0.5 + 0.4 * rn);
        const oc = (base + r * 2) * 3;
        trimCol[oc] = tmpColor2.r; trimCol[oc + 1] = tmpColor2.g; trimCol[oc + 2] = tmpColor2.b;
        trimCol[oc + 3] = tmpColor.r; trimCol[oc + 4] = tmpColor.g; trimCol[oc + 5] = tmpColor.b;
      }
    }
    trimGeo.attributes.position.needsUpdate = true;
    trimGeo.attributes.color.needsUpdate = true;
    trimGeo.computeVertexNormals();
  }

  // ---- Public update ------------------------------------------------------
  function update(params) {
    const dtRaw = params.dt;
    const dt = Number.isFinite(dtRaw) ? clamp(dtRaw, 0, 0.05) : 1 / 60;
    const elapsed = Number.isFinite(params.elapsed) ? params.elapsed : lastElapsed + dt;
    lastElapsed = elapsed;
    ctx.t = elapsed;

    const speed = Number.isFinite(params.speed) ? params.speed : 0;
    const steer = Number.isFinite(params.steer) ? params.steer : 0;
    const roll = Number.isFinite(params.roll) ? params.roll : 0;
    const yaw = Number.isFinite(params.yaw) ? params.yaw : 0;
    const grounded = params.grounded !== false;
    ctx.floorY = Number.isFinite(params.baseY) ? params.baseY : 0;

    const a = params.anchors;
    const teleported =
      haveAnchors && a &&
      (anchors.center.distanceToSquared(a.center) > 9.0 ||
        Math.abs(anchors.center.y - a.center.y) > 2.4);
    if (a) {
      anchorsPrev.left.copy(anchors.left);
      anchorsPrev.center.copy(anchors.center);
      anchorsPrev.right.copy(anchors.right);
      setAnchorTargets(a);
    }

    if (params.spheres) {
      spheres.length = 0;
      for (let i = 0; i < params.spheres.length; i++) {
        const s = params.spheres[i];
        spheres.push({ x: s.x, y: s.y, z: s.z, r: s.r });
      }
    }

    applyKinematics(speed, steer, roll, dt, yaw, !!params.boosting, grounded);

    if (needsReset || teleported || !haveAnchors) {
      reset(anchors, yaw);
    }

    // Warm-up after a reset so the first rendered frame already billows nicely.
    if (warmSteps > 0) {
      const n = Math.min(warmSteps, 44);
      ctx._steps = 1;
      for (let s = 0; s < n; s++) {
        ctx._stepIndex = 0;
        ctx.t += STEP;
        step(STEP);
      }
      warmSteps -= n;
      accumulated = 0;
    } else if (dt > 0) {
      simulateFrame(dt);
    }

    // Safety: recover from any NaN / runaway.
    let bad = false;
    for (let i = 0; i < COUNT * 3; i++) {
      if (!Number.isFinite(p[i])) { bad = true; break; }
    }
    if (bad || anchors.center.distanceToSquared(_tC.set(p[5 * 3], p[5 * 3 + 1], p[5 * 3 + 2])) > 64) {
      reset(anchors, yaw);
    }

    posAttr.needsUpdate = true;
    clothGeo.computeVertexNormals();
    updateColors();
    updateTrim();
  }

  function setQuality(q) {
    quality.level = clamp(Math.round(q ?? 2), 0, 2);
  }

  function dispose() {
    scene.remove(group);
    clothGeo.dispose();
    clothMat.dispose();
    trimGeo.dispose();
    trimMat.dispose();
  }

  return {
    group,
    mesh: clothMesh,
    trim: trimMesh,
    update,
    reset,
    setQuality,
    dispose,
    getParticleCount: () => COUNT,
    getBounds: () => {
      let minY = Infinity, maxY = -Infinity, minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
      for (let i = 0; i < COUNT; i++) {
        const x = p[i * 3], y = p[i * 3 + 1], z = p[i * 3 + 2];
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (z < minZ) minZ = z;
        if (z > maxZ) maxZ = z;
      }
      return { minY, maxY, minX, maxX, minZ, maxZ };
    },
  };
}

export default createCape;
