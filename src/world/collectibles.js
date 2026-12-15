// Endless glowing "sunpetals" guiding the rider along the golden road.
// Deterministic sections along z: a friendly opening trail (first petal ~18 m
// ahead), then repeating groups of gently weaving trails, jump arcs, small
// clusters and occasional sunflower-field detours. O(active) streaming in both
// directions.
//
// Visuals: a crisp little golden sun-blossom (two rings of cupped petals around
// a warm core, ~0.5 m across) facing the approaching rider, with a small subtle
// halo and a few orbiting sparkles. Collecting pops the blossom, bursts golden
// sparkles and calls onCollect({ position, value: 1 }).

import * as THREE from 'three';
import { pathOffsetPoint, terrainHeight, sunflowerField } from '../core/world.js';
import { hash2, clamp } from '../core/noise.js';

// ---------------------------------------------------------------------------
// Layout
// ---------------------------------------------------------------------------
const FIRST_Z = -18; // first sunpetal, 18 m ahead of the start
const GROUP_PITCH = 56; // metres between deterministic groups
const AHEAD = 108; // streamed ahead of the rider
const BEHIND = 108; // symmetric, so turning around is consistent
const MAX_ACTIVE = 48;
const COLLECT_RADIUS = 2.38; // 2D distance
const COLLECT_Y_LOW = -0.7; // relative to player root
const COLLECT_Y_HIGH = 3.1;
const POP_TIME = 0.36;
const MAX_POINTS = MAX_ACTIVE * 4 + 160;

const _q = new THREE.Quaternion();
const _q2 = new THREE.Quaternion();
const _e = new THREE.Euler();
const _m = new THREE.Matrix4();
const _p = new THREE.Vector3();
const _s = new THREE.Vector3();
const Y_AXIS = new THREE.Vector3(0, 1, 0);

// ---------------------------------------------------------------------------
// Deterministic group layout: pure function of group index i.
// z0(i) = FIRST_Z - i * GROUP_PITCH; pickups sit at z0 - offset.
// Returns [{ id, x, y, z, phase }].
// ---------------------------------------------------------------------------
function groupSpecs(i) {
  const z0 = FIRST_Z - i * GROUP_PITCH;
  const out = [];
  let pattern;
  const h = hash2(i, 7, 2401);
  if (i === 0) pattern = 'opening';
  else if (h < 0.3) pattern = 'weave';
  else if (h < 0.54) pattern = 'arc';
  else if (h < 0.66) pattern = 'cluster';
  else if (h < 0.84) pattern = 'detour';
  else pattern = 'slalom';

  const add = (k, off, lateral, above) => {
    const zArg = z0 - off;
    const p = pathOffsetPoint(zArg, lateral);
    const ground = terrainHeight(p.x, p.z);
    out.push({
      id: i * 64 + k + 100000,
      x: p.x,
      y: ground + above,
      z: p.z,
      phase: hash2(i, k * 13 + 3, 2417) * Math.PI * 2,
    });
  };

  if (pattern === 'opening') {
    // Friendly wave along the road: first petal at z = -18, ~11 m apart.
    const offs = [0, 11, 22, 33.5, 45];
    const lats = [0, 1.35, -1.35, 1.45, -1.05];
    const hs = [1.55, 1.68, 1.72, 1.82, 1.7];
    for (let k = 0; k < offs.length; k++) add(k, offs[k], lats[k], hs[k]);
  } else if (pattern === 'weave') {
    const n = 4;
    const step = 10.6 + hash2(i, 13, 2413) * 1.9;
    const dir = hash2(i, 17, 2419) > 0.5 ? 1 : -1;
    const amp = 1.3 + hash2(i, 19, 2421) * 0.5;
    for (let k = 0; k < n; k++) {
      const lat = Math.sin(k * 1.2 + (dir > 0 ? 0 : Math.PI)) * amp + (hash2(i, k, 2423) - 0.5) * 0.25;
      add(k, k * step, clamp(lat, -1.85, 1.85), 1.52 + 0.16 * Math.sin(k * 0.8 + 1.0) + 0.12 * hash2(i, k + 9, 2429));
    }
  } else if (pattern === 'arc') {
    // A gentle hop arc of 4 petals, ~10 m apart.
    const step = 9.6 + hash2(i, 29, 2437) * 1.4;
    const latBase = (hash2(i, 31, 2439) - 0.5) * 1.2;
    const side = hash2(i, 37, 2441) > 0.5 ? 1 : -1;
    const hs = [1.34, 1.98, 2.32, 2.02];
    for (let k = 0; k < 4; k++) {
      const lat = latBase + Math.sin((k / 3) * Math.PI) * 0.85 * side;
      add(k, k * step, clamp(lat, -1.8, 1.8), hs[k]);
    }
  } else if (pattern === 'cluster') {
    // A small knot of 3 petals, ~9 m apart, plus sometimes one straggler.
    const baseLat = (hash2(i, 41, 2443) - 0.5) * 2.0;
    const h0 = 1.6 + hash2(i, 43, 2447) * 0.28;
    add(0, 0, clamp(baseLat, -1.6, 1.6), h0);
    add(1, 9.2, clamp(baseLat + 0.85, -1.8, 1.8), h0 + 0.38);
    add(2, 18.4, clamp(baseLat - 0.8, -1.8, 1.8), h0 + 0.16);
    if (hash2(i, 47, 2451) > 0.42) add(3, 33.5, clamp(baseLat + 0.3, -1.6, 1.6), 1.62 + hash2(i, 49, 2453) * 0.26);
  } else if (pattern === 'detour') {
    // Keep a gentle trail on the road while a tempting branch arcs out into
    // the sunflower field (for riders who fancy a detour).
    const zTry = z0 - 22;
    const pr = pathOffsetPoint(zTry, 9.5);
    const pl = pathOffsetPoint(zTry, -9.5);
    const sfR = sunflowerField(pr.x, pr.z);
    const sfL = sunflowerField(pl.x, pl.z);
    let side = sfR >= sfL ? 1 : -1;
    if (hash2(i, 61, 2467) > 0.8) side = -side;
    // Road trail.
    add(0, 0, 0.55, 1.58);
    add(1, 11.0, -1.05, 1.72);
    add(2, 22.0, 0.9, 1.66);
    add(3, 34.0, -0.8, 1.74);
    add(4, 45.5, 0.5, 1.64);
    // Field branch (starts near the road, arcs out and stops).
    const branch = [[12.5, 4.8, 2.35], [22.5, 8.8, 2.85], [32.5, 10.8, 3.05], [42.0, 8.4, 2.8]];
    for (let k = 0; k < branch.length; k++) {
      const [off, lat, above] = branch[k];
      add(5 + k, off, lat * side, above);
    }
  } else {
    // Slalom: crisp left-right weaving, 5 petals ~11 m apart.
    const step = 10.0 + hash2(i, 67, 2473) * 1.6;
    const amp = 1.45 + hash2(i, 71, 2477) * 0.35;
    for (let k = 0; k < 5; k++) {
      const lat = (k % 2 === 0 ? 1 : -1) * amp * (0.82 + 0.18 * ((k * 7 + i) % 3) / 2);
      add(k, k * step, clamp(lat, -1.85, 1.85), 1.55 + 0.15 * Math.sin(k * 1.3 + hash2(i, 73, 2479) * 3));
    }
  }
  return out;
}

// ---------------------------------------------------------------------------
// Geometry: a crisp little golden sun-blossom facing +Z (two petal rings).
// Overall diameter ≈ 0.51 m; warm amber roots → luminous gold tips.
// ---------------------------------------------------------------------------
function buildBlossomGeometry() {
  const pos = [];
  const col = [];
  const idx = [];
  const c = new THREE.Color();

  const addRing = (count, rBase, len, wMax, zOff, bright, angleOffset) => {
    const segU = 5;
    const segV = 2;
    const cols = segV + 1;
    for (let p = 0; p < count; p++) {
      const ang = angleOffset + (p / count) * Math.PI * 2;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const base = pos.length / 3;
      for (let u = 0; u <= segU; u++) {
        const t = u / segU;
        const w = Math.pow(Math.sin(Math.PI * Math.pow(t, 0.68)), 0.82) * wMax;
        const r = rBase + t * len;
        for (let v = 0; v <= segV; v++) {
          const s = (v / segV) * 2 - 1;
          const lat = s * w;
          const px = ca * r - sa * lat;
          const py = sa * r + ca * lat;
          // Cupped petal: ridge lifted, edges tucked back, tip swept back a little.
          const pz = zOff + 0.045 * Math.sin(Math.PI * t) * (1 - 0.55 * s * s) - 0.045 * t * t;
          pos.push(px, py, pz);
          const tip = Math.pow(t, 1.25);
          const ridge = 1 - 0.4 * s * s;
          const k = bright * (0.74 + 0.26 * ridge);
          c.setRGB(
            (0.5 + 0.98 * tip) * k,
            (0.18 + 0.62 * tip) * k,
            (0.02 + 0.11 * tip) * k,
            THREE.LinearSRGBColorSpace
          );
          col.push(c.r, c.g, c.b);
        }
      }
      for (let u = 0; u < segU; u++) {
        for (let v = 0; v < segV; v++) {
          const a = base + u * cols + v;
          const b = a + 1;
          const d = a + cols;
          const e = d + 1;
          idx.push(a, d, b, b, d, e);
        }
      }
    }
  };

  addRing(8, 0.055, 0.2, 0.115, 0.0, 1.0, 0.0); // outer petals: tip radius ≈ 0.255 m
  addRing(5, 0.028, 0.125, 0.074, 0.036, 1.1, Math.PI / 5); // inner petals

  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

// ---------------------------------------------------------------------------
// Soft additive glow points (subtle halo + sparkles + collect burst).
// ---------------------------------------------------------------------------
function makeGlowPoints(maxPoints) {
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
      varying float vFade;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        float dist = max(0.5, -mv.z);
        gl_PointSize = clamp(aSize * uPx / dist, 1.0, 260.0);
        vColor = aColor;
        vFade = smoothstep(0.8, 4.2, dist);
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
        float halo = exp(-d * d * 4.8) * (1.0 - d);
        float core = exp(-d * d * 30.0);
        float a = clamp(halo * 0.68 + core * 0.55, 0.0, 1.0) * vFade;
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
  points.renderOrder = 12;
  points.name = 'sunpetal-glow';
  return { points, geo, mat, pos, col, size, maxPoints };
}

// ---------------------------------------------------------------------------
// Factory
// ---------------------------------------------------------------------------
export function createCollectibles(scene) {
  const group = new THREE.Group();
  group.name = 'collectibles';
  scene.add(group);

  // Blossoms (vertex-coloured HDR basic → glowing gold petals, mild bloom).
  const blossomGeo = buildBlossomGeometry();
  const blossomMat = new THREE.MeshBasicMaterial({
    vertexColors: true,
    toneMapped: false,
    side: THREE.DoubleSide,
    fog: true,
  });
  const blossomMesh = new THREE.InstancedMesh(blossomGeo, blossomMat, MAX_ACTIVE);
  blossomMesh.name = 'sunpetal-blossoms';
  blossomMesh.frustumCulled = false;
  blossomMesh.castShadow = false;
  blossomMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  blossomMesh.count = 0;
  group.add(blossomMesh);

  // Warm core orb sitting just in front of the petals.
  const coreGeo = new THREE.SphereGeometry(0.072, 10, 8);
  coreGeo.translate(0, 0, 0.062);
  const coreMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.05, 1.15, 0.32), toneMapped: false, fog: true });
  const coreMesh = new THREE.InstancedMesh(coreGeo, coreMat, MAX_ACTIVE);
  coreMesh.name = 'sunpetal-cores';
  coreMesh.frustumCulled = false;
  coreMesh.castShadow = false;
  coreMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  coreMesh.count = 0;
  group.add(coreMesh);

  const glow = makeGlowPoints(MAX_POINTS);
  group.add(glow.points);

  // --- State ---
  let quality = 2;
  let sparkleCount = 3;
  let burstCount = 14;
  const collectedIds = new Set();
  const popping = new Map(); // id -> { x, y, z, t, phase }
  const bursts = [];
  const groupCache = new Map();
  let activeCount = 0;

  function getGroup(i) {
    let g = groupCache.get(i);
    if (!g) {
      g = groupSpecs(i);
      if (groupCache.size > 48) groupCache.clear();
      groupCache.set(i, g);
    }
    return g;
  }

  function spawnBurst(x, y, z, count) {
    // Quick expanding flash.
    bursts.push({ x, y, z, vx: 0, vy: 0.35, vz: 0, life: 0.26, maxLife: 0.26, s0: 0.9, s1: 3.0, r: 1.55, g: 1.0, b: 0.36 });
    for (let i = 0; i < count; i++) {
      const h1 = Math.random(), h2 = Math.random(), h3 = Math.random();
      const ang = h1 * Math.PI * 2;
      const up = 0.22 + h2 * 0.9;
      const spd = 1.3 + h3 * 3.8;
      const rad = Math.sqrt(Math.max(0.05, 1 - up * up * 0.6));
      bursts.push({
        x, y, z,
        vx: Math.cos(ang) * spd * rad,
        vy: up * spd + 0.85,
        vz: Math.sin(ang) * spd * rad,
        life: 0.44 + h2 * 0.32,
        maxLife: 0.76,
        s0: 0.3 + h3 * 0.22,
        s1: 0.09,
        r: 1.75 + h1 * 0.6,
        g: 1.12 + h2 * 0.45,
        b: 0.36 + h3 * 0.45,
      });
    }
    if (bursts.length > 140) bursts.splice(0, bursts.length - 140);
  }

  function collectAt(spec, onCollect) {
    collectedIds.add(spec.id);
    popping.set(spec.id, { x: spec.x, y: spec.y, z: spec.z, t: 0, phase: spec.phase });
    spawnBurst(spec.x, spec.y, spec.z, burstCount);
    if (onCollect) {
      onCollect({ position: new THREE.Vector3(spec.x, spec.y, spec.z), value: 1 });
    }
  }

  function update(dt, elapsed, playerPos, onCollect) {
    if (!playerPos) return;
    dt = clamp(dt || 0, 0, 0.06);
    const px = playerPos.x, py = playerPos.y, pz = playerPos.z;

    // ---- Collect animation timers / bursts ----
    for (const [id, pop] of popping) {
      pop.t += dt;
      if (pop.t >= POP_TIME) popping.delete(id);
    }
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
      b.vx *= 1 - 1.2 * dt;
      b.vz *= 1 - 1.2 * dt;
    }

    // ---- Visible group range ----
    const zWinLo = pz - AHEAD;
    const zWinHi = pz + BEHIND;
    const iMin = Math.ceil((FIRST_Z - (zWinHi + 46)) / GROUP_PITCH);
    const iMax = Math.floor((FIRST_Z - zWinLo) / GROUP_PITCH);

    let renderCount = 0;
    let pointCount = 0;
    const gPos = glow.pos, gCol = glow.col, gSize = glow.size;
    const t = elapsed;

    const writePickup = (x, y, z, phase, popT) => {
      if (renderCount >= MAX_ACTIVE) return;
      const pop = popT >= 0 ? clamp(popT / POP_TIME, 0, 1) : -1;
      const pp = pop >= 0 ? pop : 0;
      const bob = 0.12 * Math.sin(t * 1.65 + phase);
      const baseScale = 1.0 + 0.14 * Math.sin(phase * 3.7);
      const scale = baseScale * (pop >= 0 ? (1 + 0.8 * pp) * (1 - pp * pp) : 1);
      const yy = y + bob + (pop >= 0 ? 0.85 * pp : 0);
      // Blossom faces the approaching rider (+Z), canted toward the sun and up,
      // spinning slowly like a little pinwheel.
      const roll = t * 0.55 + phase + pp * 5.0;
      const yaw = 0.24 + 0.36 * Math.sin(t * 0.52 + phase * 1.3);
      const pitch = -0.22 + 0.09 * Math.sin(t * 1.05 + phase * 2.0);
      _e.set(pitch, yaw, roll, 'YXZ');
      _q.setFromEuler(_e);
      _p.set(x, yy, z);
      _s.set(scale, scale, scale);
      _m.compose(_p, _q, _s);
      blossomMesh.setMatrixAt(renderCount, _m);
      coreMesh.setMatrixAt(renderCount, _m);

      if (pointCount < MAX_POINTS) {
        const pulse = 0.5 + 0.5 * Math.sin(t * 2.4 + phase * 2.0);
        // Subtle warm halo, about the blossom's own size.
        const haloSize = (1.12 + 0.26 * pulse) * (pop >= 0 ? 1 + 1.5 * pp : 1);
        const fade = pop >= 0 ? Math.pow(1 - pp, 1.35) : 1;
        const o = pointCount * 3;
        gPos[o] = x; gPos[o + 1] = yy; gPos[o + 2] = z;
        const k = (0.5 + 0.18 * pulse) * fade;
        gCol[o] = 1.2 * k; gCol[o + 1] = 0.64 * k; gCol[o + 2] = 0.18 * k;
        gSize[pointCount] = haloSize;
        pointCount++;
        // A few small orbiting sparkles.
        for (let s = 0; s < sparkleCount; s++) {
          if (pointCount >= MAX_POINTS) break;
          const a = t * 1.9 + phase + s * 2.094;
          const rad = (0.36 + 0.07 * Math.sin(t * 2.1 + s * 1.3 + phase)) * (pop >= 0 ? 1 + 2.4 * pp : 1);
          const sy = yy + 0.24 * Math.sin(t * 2.7 + s * 2.1 + phase) + (pop >= 0 ? 0.55 * pp : 0);
          const o2 = pointCount * 3;
          gPos[o2] = x + Math.cos(a) * rad;
          gPos[o2 + 1] = sy;
          gPos[o2 + 2] = z + Math.sin(a) * rad * 0.8;
          const tw = (0.5 + 0.5 * Math.sin(t * 5.2 + s * 2.7 + phase * 3.0)) * fade;
          gCol[o2] = 1.9 * tw; gCol[o2 + 1] = 1.28 * tw; gCol[o2 + 2] = 0.55 * tw;
          gSize[pointCount] = 0.11 + 0.05 * Math.sin(t * 3.3 + s * 1.7 + phase);
          pointCount++;
        }
      }
      renderCount++;
    };

    for (let gi = iMin; gi <= iMax; gi++) {
      const specs = getGroup(gi);
      for (let k = 0; k < specs.length; k++) {
        const sp = specs[k];
        if (collectedIds.has(sp.id)) continue;
        if (Math.abs(sp.z - pz) < 6.5) {
          const dx = sp.x - px, dz = sp.z - pz;
          if (dx * dx + dz * dz <= COLLECT_RADIUS * COLLECT_RADIUS && sp.y - py >= COLLECT_Y_LOW && sp.y - py <= COLLECT_Y_HIGH) {
            collectAt(sp, onCollect);
            continue;
          }
        }
        writePickup(sp.x, sp.y, sp.z, sp.phase, -1);
      }
    }
    for (const pop of popping.values()) {
      writePickup(pop.x, pop.y, pop.z, pop.phase, pop.t);
    }

    activeCount = renderCount;
    blossomMesh.count = renderCount;
    coreMesh.count = renderCount;
    blossomMesh.instanceMatrix.needsUpdate = true;
    coreMesh.instanceMatrix.needsUpdate = true;

    // ---- Burst particles into glow points ----
    for (let i = 0; i < bursts.length && pointCount < MAX_POINTS; i++) {
      const b = bursts[i];
      const a = clamp(b.life / b.maxLife, 0, 1);
      const fade = a * a * (3 - 2 * a) * 0.55 + a * 0.45;
      const o = pointCount * 3;
      gPos[o] = b.x; gPos[o + 1] = b.y; gPos[o + 2] = b.z;
      gCol[o] = b.r * fade; gCol[o + 1] = b.g * fade; gCol[o + 2] = b.b * fade;
      gSize[pointCount] = b.s1 + (b.s0 - b.s1) * a;
      pointCount++;
    }

    glow.geo.setDrawRange(0, pointCount);
    glow.geo.attributes.position.needsUpdate = true;
    glow.geo.attributes.aColor.needsUpdate = true;
    glow.geo.attributes.aSize.needsUpdate = true;
    const vh = (typeof window !== 'undefined' ? window.innerHeight || 900 : 900) * Math.min(typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1, 1.5);
    glow.mat.uniforms.uPx.value = vh * 0.93;
  }

  function reset() {
    collectedIds.clear();
    popping.clear();
    bursts.length = 0;
    activeCount = 0;
    blossomMesh.count = 0;
    coreMesh.count = 0;
    glow.geo.setDrawRange(0, 0);
  }

  function setQuality(q) {
    quality = clamp(q | 0, 0, 2);
    sparkleCount = quality === 0 ? 0 : quality === 1 ? 2 : 3;
    burstCount = quality === 0 ? 7 : quality === 1 ? 11 : 14;
  }
  setQuality(2);

  return {
    update,
    reset,
    setQuality,
    group,
    get activeCount() { return activeCount; },
    get collectedCount() { return collectedIds.size; },
  };
}
