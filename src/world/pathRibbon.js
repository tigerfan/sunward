// SUNWARD — winding dirt path ribbon.
// A world-anchored, dynamic strip mesh following the analytic path centreline
// (z = playerZ + 150 … playerZ - 430, sampled every 2 m).  Its procedural
// painterly dirt texture carries two wheel ruts, pebbles, sunlit dust and a
// ragged grass-feathered alpha border; geometry hugs terrainHeight + 0.07 with
// a slight crown and polygon offset so it never floats or z-fights.
//
// export function createPathRibbon(scene) -> { update(playerZ, dt), setQuality(q) }

import * as THREE from 'three';
import {
  pathX,
  pathY,
  pathXDeriv,
  terrainHeight,
} from '../core/world.js';
import { TAU, hash2 } from '../core/noise.js';

const WIDTH = 6.8; // geometry width (m); visible dirt is ~5.2–6.2 m after alpha edge
const COLS = 11;
const ROW_STEP = 2.0;
const ROWS = 291; // 580 m of ribbon
const Z_BEHIND = 150;
const V_TILE = 9.0; // metres per vertical texture repeat
const LIFT = 0.07;

// ---------------------------------------------------------------------------
// Small deterministic PRNG for the texture painter.
// ---------------------------------------------------------------------------
function mulberry32(a) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rr = (rng, a, b) => a + (b - a) * rng();
const pick = (rng, arr) => arr[(rng() * arr.length) | 0];
const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;

const DIRT_PAL = {
  sandLight: [232, 204, 152],
  sand: [214, 180, 124],
  ochre: [196, 156, 98],
  earth: [168, 128, 80],
  darkEarth: [134, 98, 62],
  deepEarth: [104, 74, 46],
  rust: [186, 140, 92],
  dust: [255, 236, 196],
};
const STONE_PAL = [
  [188, 168, 136],
  [164, 144, 112],
  [142, 124, 98],
  [120, 104, 82],
  [176, 156, 122],
  [102, 88, 70],
];
const GRASS_PAL = [
  [96, 138, 58],
  [120, 158, 66],
  [76, 116, 50],
  [148, 170, 78],
  [164, 166, 84],
  [62, 98, 44],
];

// ---------------------------------------------------------------------------
// Procedural tileable dirt texture (1024², wraps vertically, clamps across u).
// ---------------------------------------------------------------------------
function makeDirtTexture() {
  const S = 1024;
  const cv = document.createElement('canvas');
  cv.width = S;
  cv.height = S;
  const ctx = cv.getContext('2d');
  const rng = mulberry32(20240607);

  const wrapY = (fn) => {
    for (const oy of [-S, 0, S]) fn(oy);
  };

  // --- 1. base wash -------------------------------------------------------
  ctx.fillStyle = rgba(DIRT_PAL.sand, 1);
  ctx.fillRect(0, 0, S, S);

  // Large painterly patches.
  for (let i = 0; i < 90; i++) {
    const x = rr(rng, -60, S + 60);
    const y = rr(rng, 0, S);
    const rx = rr(rng, 70, 230);
    const ry = rr(rng, 60, 200);
    const c = pick(rng, [DIRT_PAL.sandLight, DIRT_PAL.sand, DIRT_PAL.ochre, DIRT_PAL.earth, DIRT_PAL.rust]);
    const a = rr(rng, 0.16, 0.4);
    const c0 = rgba(c, a);
    const c1 = rgba(c, 0);
    wrapY((oy) => {
      ctx.save();
      ctx.translate(x, y + oy);
      ctx.scale(1, ry / rx);
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
      g.addColorStop(0, c0);
      g.addColorStop(0.6, rgba(c, a * 0.55));
      g.addColorStop(1, c1);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, rx, 0, TAU);
      ctx.fill();
      ctx.restore();
    });
  }

  // Fine mottling.
  for (let i = 0; i < 950; i++) {
    const x = rr(rng, 0, S);
    const y = rr(rng, 0, S);
    const rx = rr(rng, 5, 30);
    const ry = rr(rng, 4, 22);
    const c = pick(
      rng,
      i % 3 === 0
        ? [DIRT_PAL.darkEarth, DIRT_PAL.deepEarth, DIRT_PAL.earth]
        : [DIRT_PAL.sandLight, DIRT_PAL.sand, DIRT_PAL.dust]
    );
    const a = rr(rng, 0.05, 0.17);
    wrapY((oy) => {
      ctx.save();
      ctx.translate(x, y + oy);
      ctx.scale(1, ry / rx);
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
      g.addColorStop(0, rgba(c, a));
      g.addColorStop(1, rgba(c, 0));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, rx, 0, TAU);
      ctx.fill();
      ctx.restore();
    });
  }

  // --- 2. wheel ruts ------------------------------------------------------
  // Wavy vertical tracks at u ≈ 0.32 and 0.68, periodic over the tile height.
  function rutX(xc, phase, y) {
    const a = (y / S) * TAU;
    return (
      xc +
      15 * Math.sin(a * 2 + phase) +
      8 * Math.sin(a * 5 + phase * 1.7 + 0.6) +
      4.5 * Math.sin(a * 9 + phase * 2.3 + 1.9)
    );
  }
  function strokeRut(xc, phase, width, color, alpha, y0 = -40, y1 = S + 40) {
    ctx.strokeStyle = rgba(color, alpha);
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    for (let y = y0; y <= y1; y += 6) {
      const x = rutX(xc, phase, y);
      if (y === y0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  const ruts = [
    { xc: S * 0.32, phase: 0.7 },
    { xc: S * 0.68, phase: 2.4 },
  ];
  for (const r of ruts) {
    // sunlit shoulder ridges either side of the rut
    strokeRut(r.xc, r.phase, 108, DIRT_PAL.sandLight, 0.26);
    // soft compaction band
    strokeRut(r.xc + 2, r.phase, 78, DIRT_PAL.earth, 0.42);
    strokeRut(r.xc, r.phase, 50, DIRT_PAL.darkEarth, 0.58);
    // darker damp core, slightly broken
    strokeRut(r.xc - 3, r.phase, 22, DIRT_PAL.deepEarth, 0.56);
    // crisp thin drag line / compacted edge
    strokeRut(r.xc + 15, r.phase, 5, DIRT_PAL.sandLight, 0.32);
    strokeRut(r.xc - 17, r.phase, 6, DIRT_PAL.deepEarth, 0.26);
  }

  // Break the ruts up with sandy/dusty patches so they feel trodden, not drawn.
  for (let i = 0; i < 120; i++) {
    const side = rng() < 0.5 ? ruts[0] : ruts[1];
    const y = rr(rng, 0, S);
    const x = rutX(side.xc, side.phase, y) + rr(rng, -36, 36);
    const rx = rr(rng, 18, 62);
    const ry = rr(rng, 12, 44);
    const c = pick(rng, [DIRT_PAL.sand, DIRT_PAL.sandLight, DIRT_PAL.earth, DIRT_PAL.dust]);
    const a = rr(rng, 0.1, 0.32);
    wrapY((oy) => {
      ctx.save();
      ctx.translate(x, y + oy);
      ctx.scale(1, ry / rx);
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
      g.addColorStop(0, rgba(c, a));
      g.addColorStop(1, rgba(c, 0));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, rx, 0, TAU);
      ctx.fill();
      ctx.restore();
    });
  }

  // Centre strip: softer, lightly worn sunlit dust down the middle.
  wrapY((oy) => {
    ctx.save();
    ctx.translate(S * 0.5, oy);
    const g = ctx.createLinearGradient(-150, 0, 150, 0);
    g.addColorStop(0, rgba(DIRT_PAL.sandLight, 0));
    g.addColorStop(0.5, rgba(DIRT_PAL.sandLight, 0.22));
    g.addColorStop(1, rgba(DIRT_PAL.sandLight, 0));
    ctx.fillStyle = g;
    ctx.fillRect(-150, 0, 300, S);
    ctx.restore();
  });

  // --- 3. pebbles & stones -------------------------------------------------
  function stoneShape(x, y, r) {
    const n = 6 + ((rng() * 3) | 0);
    const pts = [];
    const sq = rr(rng, 0.62, 0.9);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * TAU + rr(rng, -0.18, 0.18);
      const rad = r * rr(rng, 0.72, 1.12);
      pts.push([Math.cos(a) * rad, Math.sin(a) * rad * sq]);
    }
    return pts;
  }
  function drawStone(x, y, r, col, alpha) {
    const pts = stoneShape(x, y, r);
    const shadow = pts.map(([px, py]) => [px + r * 0.24, py + r * 0.34]);
    wrapY((oy) => {
      // contact shadow
      ctx.beginPath();
      shadow.forEach(([px, py], i) => (i ? ctx.lineTo(x + px, y + oy + py) : ctx.moveTo(x + px, y + oy + py)));
      ctx.closePath();
      ctx.fillStyle = `rgba(64,46,28,${0.26 * alpha})`;
      ctx.fill();
      // body
      ctx.beginPath();
      pts.forEach(([px, py], i) => (i ? ctx.lineTo(x + px, y + oy + py) : ctx.moveTo(x + px, y + oy + py)));
      ctx.closePath();
      ctx.fillStyle = rgba(col, alpha);
      ctx.fill();
      // sunlit cap
      ctx.save();
      ctx.clip();
      ctx.beginPath();
      ctx.ellipse(x - r * 0.26, y + oy - r * 0.32, r * 0.62, r * 0.42, -0.5, 0, TAU);
      ctx.fillStyle = rgba([255, 240, 208], 0.24 * alpha);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(x + r * 0.3, y + oy + r * 0.36, r * 0.8, r * 0.36, -0.2, 0, TAU);
      ctx.fillStyle = `rgba(60,42,24,${0.2 * alpha})`;
      ctx.fill();
      ctx.restore();
    });
  }

  // Larger embedded stones, biased toward ruts and edges.
  for (let i = 0; i < 150; i++) {
    const zone = rng();
    let x;
    let y = rr(rng, 0, S);
    let r = rr(rng, 1.9, 6.8);
    if (zone < 0.34) {
      const r0 = ruts[0];
      x = rutX(r0.xc, r0.phase, y) + rr(rng, -46, 46);
    } else if (zone < 0.7) {
      const r1 = ruts[1];
      x = rutX(r1.xc, r1.phase, y) + rr(rng, -46, 46);
    } else {
      x = rr(rng, 40, S - 40);
    }
    const col = pick(rng, STONE_PAL);
    drawStone(x, y, r, col, rr(rng, 0.62, 0.88));
  }
  for (let i = 0; i < 95; i++) {
    const x = rr(rng, 30, S - 30);
    const y = rr(rng, 0, S);
    drawStone(x, y, rr(rng, 7, 13), pick(rng, STONE_PAL), rr(rng, 0.68, 0.9));
  }
  // Dense gravel / grit scatter.
  for (let i = 0; i < 950; i++) {
    const y = rr(rng, 0, S);
    let x;
    const zone = rng();
    if (zone < 0.42) {
      const r0 = ruts[0];
      x = rutX(r0.xc, r0.phase, y) + rr(rng, -55, 55);
    } else if (zone < 0.84) {
      const r1 = ruts[1];
      x = rutX(r1.xc, r1.phase, y) + rr(rng, -55, 55);
    } else x = rr(rng, 20, S - 20);
    const r = rr(rng, 0.8, 2.4);
    const c = pick(rng, STONE_PAL);
    wrapY((oy) => {
      ctx.fillStyle = rgba(c, rr(rng, 0.3, 0.68));
      ctx.beginPath();
      ctx.ellipse(x, y + oy, r * rr(rng, 0.9, 1.5), r * rr(rng, 0.6, 1.0), rr(rng, 0, 3), 0, TAU);
      ctx.fill();
    });
  }

  // --- 4. sunlit dust highlights & dry straw ------------------------------
  for (let i = 0; i < 38; i++) {
    const x = rr(rng, 140, S - 140);
    const y = rr(rng, 0, S);
    const rx = rr(rng, 40, 130);
    const ry = rr(rng, 20, 70);
    const a = rr(rng, 0.1, 0.26);
    wrapY((oy) => {
      ctx.save();
      ctx.translate(x, y + oy);
      ctx.scale(1, ry / rx);
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
      g.addColorStop(0, rgba(DIRT_PAL.dust, a));
      g.addColorStop(1, rgba(DIRT_PAL.dust, 0));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, rx, 0, TAU);
      ctx.fill();
      ctx.restore();
    });
  }
  // Scattered straw / twig bits lying on the dirt.
  for (let i = 0; i < 170; i++) {
    const x = rr(rng, 70, S - 70);
    const y = rr(rng, 0, S);
    const len = rr(rng, 8, 24);
    const ang = rr(rng, -0.8, 0.8) + (rng() < 0.2 ? Math.PI * 0.5 : 0);
    const c = rng() < 0.5 ? [176, 148, 92] : [122, 98, 58];
    const a = rr(rng, 0.35, 0.7);
    wrapY((oy) => {
      ctx.strokeStyle = rgba(c, a);
      ctx.lineWidth = rr(rng, 1, 2.2);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x, y + oy);
      ctx.lineTo(x + Math.cos(ang) * len, y + oy + Math.sin(ang) * len * 0.6);
      ctx.stroke();
    });
  }

  // --- 5. grass-feathered border ------------------------------------------
  // Blades of grass grow in over both edges, so the dirt melts into the meadow.
  function blade(x, y, len, lean, width, color, alpha) {
    const tx = x + lean;
    const ty = y - len;
    const mx = x + lean * 0.38;
    const my = y - len * 0.56;
    ctx.beginPath();
    ctx.moveTo(x - width, y);
    ctx.quadraticCurveTo(mx - width * 0.55, my, tx, ty);
    ctx.quadraticCurveTo(mx + width * 0.55, my, x + width, y);
    ctx.closePath();
    ctx.fillStyle = rgba(color, alpha);
    ctx.fill();
  }
  for (const side of [0, 1]) {
    const edge = side === 0 ? 0 : S;
    const dir = side === 0 ? 1 : -1;
    for (let i = 0; i < 420; i++) {
      const y = rr(rng, 0, S);
      // deeper into the dirt toward the outer feather, denser at the edge
      const depth = Math.pow(rng(), 1.9) * 175 + 4;
      const x = edge + dir * depth;
      const len = rr(rng, 16, 66) * (0.65 + depth / 260);
      const lean = dir * rr(rng, -14, 26) + rr(rng, -10, 10);
      const w = rr(rng, 1.6, 4.2);
      const c = pick(rng, GRASS_PAL);
      const a = rr(rng, 0.55, 0.95);
      wrapY((oy) => blade(x, y + oy, len, lean, w, c, a));
    }
    // tiny edge flowers / seed heads
    for (let i = 0; i < 26; i++) {
      const y = rr(rng, 0, S);
      const x = edge + dir * rr(rng, 18, 140);
      const h = rr(rng, 16, 42);
      const c = rng() < 0.55 ? [250, 244, 218] : [250, 214, 104];
      wrapY((oy) => {
        blade(x, y + oy, h, rr(rng, -6, 6), 1.3, [104, 138, 60], 0.85);
        ctx.fillStyle = rgba(c, 0.95);
        ctx.beginPath();
        ctx.arc(x + rr(rng, -4, 4), y + oy - h, rr(rng, 2.2, 4.0), 0, TAU);
        ctx.fill();
      });
    }
  }

  // --- 6. pixel pass: ragged alpha border + fine grain ---------------------
  // Periodic 1-D edge noise keeps the left/right border organic and tileable.
  const pn = (v, freq, seed) => {
    const x = v * freq;
    const ix = Math.floor(x);
    const fx = x - ix;
    const ux = fx * fx * (3 - 2 * fx);
    const a = hash2(((ix % freq) + freq) % freq, seed, 7);
    const b = hash2(((ix + 1) % freq) + freq, freq, seed + 3);
    return a + (b - a) * ux;
  };
  const edgeInner = new Float32Array(S);
  const edgeOuter = new Float32Array(S);
  const edgeInnerR = new Float32Array(S);
  const edgeOuterR = new Float32Array(S);
  for (let y = 0; y < S; y++) {
    const v = y / S;
    // slow + fast wobble, periodic over the tile
    const n1 = pn(v, 5, 11) * 0.6 + pn(v, 13, 17) * 0.4;
    const n2 = pn(v, 7, 23) * 0.55 + pn(v, 19, 29) * 0.45;
    const n3 = pn(v + 0.37, 6, 31) * 0.6 + pn(v + 0.37, 17, 37) * 0.4;
    const n4 = pn(v + 0.37, 9, 41) * 0.55 + pn(v + 0.37, 23, 43) * 0.45;
    edgeInner[y] = 0.142 + (n1 - 0.5) * 0.055;
    edgeOuter[y] = 0.036 + (n2 - 0.5) * 0.04;
    edgeInnerR[y] = 0.142 + (n3 - 0.5) * 0.055;
    edgeOuterR[y] = 0.036 + (n4 - 0.5) * 0.04;
  }
  const img = ctx.getImageData(0, 0, S, S);
  const d = img.data;
  for (let y = 0; y < S; y++) {
    const inL = edgeInner[y];
    const outL = edgeOuter[y];
    const inR = edgeInnerR[y];
    const outR = edgeOuterR[y];
    const row = y * S * 4;
    for (let x = 0; x < S; x++) {
      const u = x / S;
      let aL = (u - outL) / (inL - outL);
      aL = aL <= 0 ? 0 : aL >= 1 ? 1 : aL * aL * (3 - 2 * aL);
      // aR: 1 inside, 0 at u = 1 - outR
      let aR = u <= 1 - inR ? 1 : u >= 1 - outR ? 0 : 1 - (u - (1 - inR)) / (inR - outR);
      aR = aR * aR * (3 - 2 * aR);
      const a = aL * aR;
      const idx = row + x * 4;
      // fine grain
      const g = 0.93 + 0.14 * hash2(x, y, 5);
      d[idx] = Math.min(255, d[idx] * g);
      d[idx + 1] = Math.min(255, d[idx + 1] * g);
      d[idx + 2] = Math.min(255, d[idx + 2] * g);
      d[idx + 3] = a * 255;
    }
  }
  ctx.putImageData(img, 0, 0);

  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

// ---------------------------------------------------------------------------
// Factory
// ---------------------------------------------------------------------------
export function createPathRibbon(scene) {
  const tex = makeDirtTexture();

  const material = new THREE.MeshStandardMaterial({
    map: tex,
    transparent: true,
    depthWrite: true,
    roughness: 0.94,
    metalness: 0.0,
    color: 0xffffff,
    alphaTest: 0.015,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
    bumpMap: tex,
    bumpScale: 0.35,
  });

  // Shared uniform objects so fade bounds can be updated before/after the
  // shader compiles (onBeforeCompile runs lazily on first render).
  const uZTop = { value: 0 };
  const uZBottom = { value: -580 };
  material.userData.uZTop = uZTop;
  material.userData.uZBottom = uZBottom;

  material.onBeforeCompile = (shader) => {
    shader.uniforms.uZTop = uZTop;
    shader.uniforms.uZBottom = uZBottom;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying float vRibbonZ;')
      .replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\n\tvRibbonZ = ( modelMatrix * vec4( transformed, 1.0 ) ).z;'
      );
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        '#include <common>\nuniform float uZTop;\nuniform float uZBottom;\nvarying float vRibbonZ;'
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
	{
		float endFade = ( 1.0 - smoothstep( uZTop - 48.0, uZTop, vRibbonZ ) ) * smoothstep( uZBottom, uZBottom + 60.0, vRibbonZ );
		diffuseColor.a *= endFade;
	}`
      );
    material.userData.shader = shader;
    uZTop.value = zTop;
    uZBottom.value = zBottom;
  };
  material.customProgramCacheKey = () => 'sunward-ribbon-v1';

  // Geometry: world-anchored grid rebuilt whenever the rider advances ~11 m.
  const vcount = ROWS * COLS;
  const positions = new Float32Array(vcount * 3);
  const uvs = new Float32Array(vcount * 2);
  const indices = new Uint32Array((ROWS - 1) * (COLS - 1) * 6);
  {
    let p = 0;
    for (let r = 0; r < ROWS - 1; r++) {
      for (let c = 0; c < COLS - 1; c++) {
        const a = r * COLS + c;
        const b = a + 1;
        const c2 = a + COLS;
        const d = c2 + 1;
        indices[p++] = a;
        indices[p++] = b;
        indices[p++] = c2;
        indices[p++] = b;
        indices[p++] = d;
        indices[p++] = c2;
      }
    }
  }
  const geo = new THREE.BufferGeometry();
  const posAttr = new THREE.BufferAttribute(positions, 3);
  posAttr.setUsage(THREE.DynamicDrawUsage);
  const uvAttr = new THREE.BufferAttribute(uvs, 2);
  uvAttr.setUsage(THREE.DynamicDrawUsage);
  geo.setAttribute('position', posAttr);
  geo.setAttribute('uv', uvAttr);
  geo.setIndex(new THREE.BufferAttribute(indices, 1));

  const mesh = new THREE.Mesh(geo, material);
  mesh.name = 'path-ribbon';
  mesh.receiveShadow = true;
  mesh.castShadow = false;
  mesh.frustumCulled = false;
  mesh.renderOrder = 2;
  mesh.matrixAutoUpdate = false;
  scene.add(mesh);

  let builtZ = NaN;
  let zTop = 0;
  let zBottom = -580;
  let _first = true;

  function rebuild(playerZ) {
    // Snap the far end just beyond the requested range; 2 m row grid is world-anchored.
    zTop = Math.ceil((playerZ + Z_BEHIND) / ROW_STEP) * ROW_STEP;
    zBottom = zTop - (ROWS - 1) * ROW_STEP;
    builtZ = playerZ;

    let pi = 0;
    let ui = 0;
    for (let r = 0; r < ROWS; r++) {
      const z = zTop - r * ROW_STEP;
      const a = pathXDeriv(z);
      const invL = 1 / Math.sqrt(1 + a * a);
      const rx = invL;
      const rz = -a * invL;
      const cx = pathX(z);
      for (let c = 0; c < COLS; c++) {
        const lat = (c / (COLS - 1) - 0.5) * WIDTH;
        const x = cx + rx * lat;
        const zz = z + rz * lat;
        const crown = 0.045 * (1 - Math.pow(lat / (WIDTH * 0.5), 2));
        const y = terrainHeight(x, zz) + LIFT + crown;
        positions[pi++] = x;
        positions[pi++] = y;
        positions[pi++] = zz;
        uvs[ui++] = c / (COLS - 1);
        uvs[ui++] = zz / V_TILE;
      }
    }
    posAttr.needsUpdate = true;
    uvAttr.needsUpdate = true;
    geo.computeVertexNormals();
    geo.attributes.normal.needsUpdate = true;
    uZTop.value = zTop;
    uZBottom.value = zBottom;
    // Keep geometry metadata for debugging / shadow bounds.
    geo.boundingSphere = new THREE.Sphere(
      new THREE.Vector3(pathX((zTop + zBottom) * 0.5), (pathY(zTop) + pathY(zBottom)) * 0.5, (zTop + zBottom) * 0.5),
      320
    );
  }

  function update(playerZ, dt) {
    if (_first || Math.abs(playerZ - builtZ) > 11.0) {
      rebuild(playerZ);
      _first = false;
    }
  }

  function setQuality(q) {
    // Texture resolution is fixed; low quality drops the bump layer.
    if (material.bumpMap && q === 0) {
      material.bumpMap = null;
      material.needsUpdate = true;
    } else if (!material.bumpMap && q !== 0) {
      material.bumpMap = tex;
      material.bumpScale = 0.35;
      material.needsUpdate = true;
    }
  }

  function debug() {
    return { builtZ: +builtZ.toFixed(1), zTop, zBottom, rows: ROWS, cols: COLS };
  }

  return { update, setQuality, mesh, material, texture: tex, debug };
}
