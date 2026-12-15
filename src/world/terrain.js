// SUNWARD — streaming terrain.
// 9×9 chunks (90 m each, radius 4) around the rider, built from the shared
// analytic world in src/core/world.js.  Vertices carry painterly colours
// (lush greens, golden fields, dark hollows, rocky slopes, soil corridor) and
// the material multiplies in a tileable procedural grass detail mask sampled in
// world space, so the ground stays rich up close and never shows chunk seams.
//
// export function createTerrain(scene) -> { group, update(playerPos, dt), setQuality(q) }

import * as THREE from 'three';
import {
  terrainHeight,
  pathDistance,
  sunflowerField,
  SUN_DIR,
} from '../core/world.js';
import { fbm2, hash2, smoothstep, clamp, TAU } from '../core/noise.js';

export const CHUNK_SIZE = 90;
export const CHUNK_RADIUS = 4;
// Bias the streaming grid slightly ahead (forward is -Z) so the terrain edge
// ahead stays beyond the fog far plane even when the rider is at the front of
// the centre chunk.
const BIAS_AHEAD = 26;

const QUALITY_CFG = {
  0: { res: 28, radius: 4 },
  1: { res: 36, radius: 4 },
  2: { res: 44, radius: 4 },
};

// --- sRGB -> linear LUT (vertex colours are expected in linear working space) ---
const LUT = new Float32Array(256);
for (let i = 0; i < 256; i++) {
  const c = i / 255;
  LUT[i] = c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

// Palette (sRGB 0..255) — warm Ghibli high-summer greens with golden accents.
const PAL = {
  deepGreen: [48, 100, 42],
  lushGreen: [88, 150, 52],
  freshGreen: [116, 170, 58],
  warmGreen: [152, 180, 68],
  goldenOlive: [184, 172, 78],
  dryGold: [203, 178, 92],
  hollowDark: [38, 82, 46],
  ridgeLight: [152, 184, 76],
  soilDark: [110, 82, 52],
  soilMid: [148, 112, 70],
  soilLight: [184, 148, 96],
  rockLight: [136, 126, 106],
  rockDark: [102, 96, 84],
  wildWhite: [238, 232, 206],
  wildGold: [246, 214, 110],
  wildViolet: [190, 172, 230],
};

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
// Periodic noise helpers for the tileable detail mask (all in 0..1 tile space).
// ---------------------------------------------------------------------------
function pnoise(u, v, px, py, seed, ox = 0, oy = 0) {
  const x = u * px + ox;
  const y = v * py + oy;
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  let fx = x - ix;
  let fy = y - iy;
  fx = fx * fx * (3 - 2 * fx);
  fy = fy * fy * (3 - 2 * fy);
  const x0 = ((ix % px) + px) % px;
  const x1 = (x0 + 1) % px;
  const y0 = ((iy % py) + py) % py;
  const y1 = (y0 + 1) % py;
  const a = hash2(x0, y0, seed);
  const b = hash2(x1, y0, seed);
  const c = hash2(x0, y1, seed);
  const d = hash2(x1, y1, seed);
  return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
}

function pfbm(u, v, px, py, oct, seed) {
  let sum = 0;
  let amp = 0.5;
  let norm = 0;
  let fx = px;
  let fy = py;
  for (let i = 0; i < oct; i++) {
    sum += pnoise(u, v, fx, fy, seed + i * 31, i * 5.3, i * 2.7) * amp;
    norm += amp;
    amp *= 0.5;
    fx *= 2;
    fy *= 2;
  }
  return sum / norm;
}

// 512² RGBA data mask (tileable):
//   R = grass blade strokes painted with Canvas2D (painterly light/dark streaks)
//   G = clump mottling (medium blobs)
//   B = dry / golden tone patches
//   A = tiny wildflower specks
function makeGrassDetailTexture() {
  const S = 512;
  const data = new Uint8Array(S * S * 4);
  const rng = mulberry32(9182);

  // --- R channel: tileable grass-blade strokes on a soft mid base -----------
  const cv = document.createElement('canvas');
  cv.width = S;
  cv.height = S;
  const ctx = cv.getContext('2d');
  ctx.fillStyle = 'rgb(122,122,122)';
  ctx.fillRect(0, 0, S, S);

  // soft clumps of slightly lighter / darker grass
  for (let i = 0; i < 90; i++) {
    const x = rng() * S;
    const y = rng() * S;
    const r = 22 + rng() * 62;
    const v = rng() < 0.52 ? 86 : 158;
    for (const ox of [-S, 0, S]) {
      for (const oy of [-S, 0, S]) {
        if (x + ox + r < 0 || x + ox - r > S || y + oy + r < 0 || y + oy - r > S) continue;
        const g = ctx.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, r);
        g.addColorStop(0, `rgba(${v},${v},${v},0.34)`);
        g.addColorStop(1, `rgba(${v},${v},${v},0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x + ox, y + oy, r, 0, TAU);
        ctx.fill();
      }
    }
  }
  // blade strokes: mostly upright, varied length/width/brightness
  const strokes = 8600;
  for (let i = 0; i < strokes; i++) {
    const x = rng() * S;
    const y = rng() * S;
    let ang;
    if (rng() < 0.84) ang = -Math.PI * 0.5 + (rng() - 0.5) * 1.25;
    else ang = rng() * TAU;
    const len = 5 + rng() * 17;
    const w = 0.65 + rng() * 1.5;
    const bright = rng();
    let v;
    let a;
    if (bright < 0.5) {
      v = 34 + rng() * 66;
      a = 0.26 + rng() * 0.34;
    } else {
      v = 158 + rng() * 92;
      a = 0.24 + rng() * 0.38;
    }
    const x2 = x + Math.cos(ang) * len;
    const y2 = y + Math.sin(ang) * len;
    ctx.strokeStyle = `rgba(${v | 0},${v | 0},${v | 0},${a.toFixed(2)})`;
    ctx.lineWidth = w;
    ctx.lineCap = 'round';
    const xs = x < 26 || x > S - 26 || x2 < 26 || x2 > S - 26 ? [-S, 0, S] : [0];
    const ys = y < 26 || y > S - 26 || y2 < 26 || y2 > S - 26 ? [-S, 0, S] : [0];
    for (const ox of xs) {
      for (const oy of ys) {
        ctx.beginPath();
        ctx.moveTo(x + ox, y + oy);
        ctx.lineTo(x2 + ox, y2 + oy);
        ctx.stroke();
      }
    }
  }
  // tiny bright seed-head dots
  for (let i = 0; i < 240; i++) {
    const x = rng() * S;
    const y = rng() * S;
    const r = 0.8 + rng() * 1.3;
    const v = 206 + rng() * 42;
    for (const ox of [-S, 0, S]) {
      for (const oy of [-S, 0, S]) {
        ctx.fillStyle = `rgba(${v | 0},${v | 0},${v | 0},0.55)`;
        ctx.beginPath();
        ctx.arc(x + ox, y + oy, r, 0, TAU);
        ctx.fill();
      }
    }
  }
  const rdata = ctx.getImageData(0, 0, S, S).data;

  // --- G (clump), B (dry tone) from periodic noise ---------------------------
  for (let y = 0; y < S; y++) {
    const v = y / S;
    for (let x = 0; x < S; x++) {
      const u = x / S;
      const idx = (y * S + x) * 4;
      const clump = smoothstep(0.26, 0.76, pfbm(u, v, 9, 9, 3, 61));
      const dryB = smoothstep(0.28, 0.76, pfbm(u, v, 3, 3, 3, 71));
      const dry = clamp(dryB + (hash2(x, y, 97) - 0.5) * 0.1, 0, 1);
      data[idx] = rdata[idx];
      data[idx + 1] = (clump * 255) | 0;
      data[idx + 2] = (dry * 255) | 0;
      data[idx + 3] = 0;
    }
  }

  // --- A: wildflower specks in loose clusters, wrapping over the edges ------
  for (let cy = 0; cy < 21; cy++) {
    for (let cx = 0; cx < 21; cx++) {
      const clumpN = pfbm((cx + 0.5) / 21, (cy + 0.5) / 21, 4, 4, 2, 131);
      if (hash2(cx, cy, 151) > 0.1 + 0.5 * clumpN) continue;
      const n = 1 + ((hash2(cx, cy, 163) * 3) | 0);
      for (let k = 0; k < n; k++) {
        const px = ((cx + hash2(cx * 7 + k, cy * 3 + k, 173)) / 21) * S;
        const py = ((cy + hash2(cx * 5 + k, cy * 11 + k, 181)) / 21) * S;
        const rad = 0.95 + hash2(cx + k, cy - k, 191) * 1.25;
        const r = Math.ceil(rad + 1);
        for (let dy = -r; dy <= r; dy++) {
          for (let dx = -r; dx <= r; dx++) {
            const d2 = (dx * dx + dy * dy) / (rad * rad);
            if (d2 >= 1) continue;
            const x = (((Math.round(px) + dx) % S) + S) % S;
            const y = (((Math.round(py) + dy) % S) + S) % S;
            const idx = (y * S + x) * 4 + 3;
            data[idx] = Math.min(255, data[idx] + (1 - d2) * 255);
          }
        }
      }
    }
  }

  const tex = new THREE.DataTexture(data, S, S, THREE.RGBAFormat, THREE.UnsignedByteType);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.anisotropy = 8;
  tex.colorSpace = THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

// ---------------------------------------------------------------------------
// Chunk geometry: heights on a (res+1)² grid with a 2-cell halo so normals and
// curvature are identical on shared edges (no seams, no shading cracks).
// ---------------------------------------------------------------------------
function createChunkSlot(res) {
  const n = res + 1;
  const vcount = n * n;
  const idxCount = res * res * 6;
  const pos = new Float32Array(vcount * 3);
  const nrm = new Float32Array(vcount * 3);
  const col = new Float32Array(vcount * 4);
  const index = new Uint16Array(idxCount);
  let p = 0;
  for (let j = 0; j < res; j++) {
    for (let i = 0; i < res; i++) {
      const a = j * n + i;
      const b = a + 1;
      const c = a + n;
      const d = c + 1;
      index[p++] = a;
      index[p++] = c;
      index[p++] = b;
      index[p++] = b;
      index[p++] = c;
      index[p++] = d;
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(nrm, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(col, 4));
  geo.setIndex(new THREE.BufferAttribute(index, 1));
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 80);
  return { geo, pos, nrm, col, res };
}

let heightScratch = null;

function fillChunk(slot, cx, cz) {
  const res = slot.res;
  const step = CHUNK_SIZE / res;
  const ox = cx * CHUNK_SIZE - CHUNK_SIZE * 0.5;
  const oz = cz * CHUNK_SIZE - CHUNK_SIZE * 0.5;
  const hn = res + 5;
  let H = heightScratch;
  if (!H || H.length !== hn * hn) {
    H = new Float32Array(hn * hn);
    heightScratch = H;
  }
  // Heights with 2-cell halo.
  for (let j = -2; j <= res + 2; j++) {
    const z = oz + j * step;
    const row = (j + 2) * hn;
    for (let i = -2; i <= res + 2; i++) {
      H[row + i + 2] = terrainHeight(ox + i * step, z);
    }
  }

  const { pos, nrm, col } = slot;
  const inv2s = 1 / (2 * step);
  const inv4s2 = 1 / (4 * step * step);
  let vi = 0;
  let ci = 0;
  let minY = 1e9;
  let maxY = -1e9;

  for (let j = 0; j <= res; j++) {
    const z = oz + j * step;
    const row = (j + 2) * hn;
    for (let i = 0; i <= res; i++) {
      const x = ox + i * step;
      const h = H[row + i + 2];
      if (h < minY) minY = h;
      if (h > maxY) maxY = h;

      // Normal from ±1 neighbours.
      const hx = (H[row + i + 3] - H[row + i + 1]) * inv2s;
      const hz = (H[row + hn + i + 2] - H[row - hn + i + 2]) * inv2s;
      const nx = -hx;
      const nz = -hz;
      const invLen = 1 / Math.sqrt(nx * nx + 1 + nz * nz);
      const ny = invLen;
      nrm[vi] = nx * invLen;
      nrm[vi + 1] = ny;
      nrm[vi + 2] = nz * invLen;

      // Curvature from ±2 neighbours: lap > 0 = hollow, lap < 0 = ridge.
      const lap =
        (H[row + i + 4] + H[row + i] + H[row + 2 * hn + i + 2] + H[row - 2 * hn + i + 2] - 4 * h) *
        inv4s2;

      // --- terrain colour ---------------------------------------------------
      const d = pathDistance(x, z);
      const sf = sunflowerField(x, z);
      const slope = 1 - ny;

      const nLush = fbm2(x * 0.024 + 3.1, z * 0.024 - 7.3, 3, 401);
      const nGold = fbm2(x * 0.0115 + 50.0, z * 0.0115 - 20.0, 3, 409);
      const nFine = fbm2(x * 0.085 + 13.0, z * 0.085 + 4.0, 2, 419);
      const nHue = fbm2(x * 0.045 - 11.0, z * 0.045 + 17.0, 2, 431);
      const nEdge = fbm2(x * 0.11 + 5.0, z * 0.11 - 9.0, 2, 433);

      // Base: deep → lush → fresh green.
      const tLush = smoothstep(-0.45, 0.5, nLush);
      let r = PAL.deepGreen[0] + (PAL.lushGreen[0] - PAL.deepGreen[0]) * tLush;
      let g = PAL.deepGreen[1] + (PAL.lushGreen[1] - PAL.deepGreen[1]) * tLush;
      let b = PAL.deepGreen[2] + (PAL.lushGreen[2] - PAL.deepGreen[2]) * tLush;
      const tFresh = smoothstep(0.0, 0.8, nFine * 0.6 + nLush * 0.5);
      r += (PAL.freshGreen[0] - r) * tFresh * 0.55;
      g += (PAL.freshGreen[1] - g) * tFresh * 0.55;
      b += (PAL.freshGreen[2] - b) * tFresh * 0.55;

      // Warm golden / olive patches, stronger inside sunflower fields.
      const goldDrive = nGold * 0.72 + nFine * 0.16 + sf * 0.42 + 0.12;
      const tGold = smoothstep(0.06, 0.78, goldDrive) * 0.72;
      const goldR = PAL.warmGreen[0] + (PAL.goldenOlive[0] - PAL.warmGreen[0]) * smoothstep(0.15, 0.9, sf);
      const goldG = PAL.warmGreen[1] + (PAL.goldenOlive[1] - PAL.warmGreen[1]) * smoothstep(0.15, 0.9, sf);
      const goldB = PAL.warmGreen[2] + (PAL.goldenOlive[2] - PAL.warmGreen[2]) * smoothstep(0.15, 0.9, sf);
      r += (goldR - r) * tGold;
      g += (goldG - g) * tGold;
      b += (goldB - b) * tGold;

      // Hue drift: some swathes cooler / deeper, others warmer.
      const hueT = clamp(nHue * 0.5 + 0.5, 0, 1);
      r *= 0.94 + 0.12 * hueT;
      g *= 0.97 + 0.06 * hueT;
      b *= 1.02 - 0.1 * hueT;

      // Hollows darker & cooler, ridges/sunlit rises lighter & warmer.
      const curv = clamp(lap * 8.2 + nGold * 0.2, -1, 1);
      if (curv > 0) {
        const t = curv * 0.58;
        r += (PAL.hollowDark[0] - r) * t;
        g += (PAL.hollowDark[1] - g) * t;
        b += (PAL.hollowDark[2] - b) * t;
      } else {
        const t = -curv * 0.36;
        r += (PAL.ridgeLight[0] - r) * t;
        g += (PAL.ridgeLight[1] - g) * t;
        b += (PAL.ridgeLight[2] - b) * t;
      }

      // Rocky tint on steeper faces (world is gentle, so thresholds are low).
      const rockT = smoothstep(0.105, 0.27, slope + nFine * 0.02);
      if (rockT > 0.001) {
        const rr = PAL.rockDark[0] + (PAL.rockLight[0] - PAL.rockDark[0]) * (nFine * 0.5 + 0.5);
        const rg = PAL.rockDark[1] + (PAL.rockLight[1] - PAL.rockDark[1]) * (nFine * 0.5 + 0.5);
        const rb = PAL.rockDark[2] + (PAL.rockLight[2] - PAL.rockDark[2]) * (nFine * 0.5 + 0.5);
        r += (rr - r) * rockT * 0.62;
        g += (rg - g) * rockT * 0.62;
        b += (rb - b) * rockT * 0.62;
      }

      // Soil corridor under the road; ragged organic edge.
      const dirt = 1 - smoothstep(2.85, 4.7, d + nEdge * 0.85);
      let grassMask = 1;
      if (dirt > 0.001) {
        const soilT = clamp(0.5 + nFine * 0.55 + nGold * 0.25, 0, 1);
        const sr = PAL.soilDark[0] + (PAL.soilMid[0] - PAL.soilDark[0]) * soilT;
        const sg = PAL.soilDark[1] + (PAL.soilMid[1] - PAL.soilDark[1]) * soilT;
        const sb = PAL.soilDark[2] + (PAL.soilMid[2] - PAL.soilDark[2]) * soilT;
        const hl = clamp(0.5 + nEdge * 0.6, 0, 1);
        r += ((sr + (PAL.soilLight[0] - sr) * hl * 0.6) - r) * dirt;
        g += ((sg + (PAL.soilLight[1] - sg) * hl * 0.6) - g) * dirt;
        b += ((sb + (PAL.soilLight[2] - sb) * hl * 0.6) - b) * dirt;
        grassMask = 1 - dirt;
      }

      // Slightly dry, worn verge ring just outside the dirt.
      const verge = smoothstep(3.2, 4.6, d) * (1 - smoothstep(5.0, 8.5, d)) * smoothstep(-0.4, 0.4, nFine);
      r += (PAL.dryGold[0] - r) * verge * 0.24;
      g += (PAL.dryGold[1] - g) * verge * 0.24;
      b += (PAL.dryGold[2] - b) * verge * 0.24;

      // Sparse wildflower tint flecks on meadows.
      if (grassMask > 0.75) {
        const cxm = Math.floor(x / 2.3);
        const czm = Math.floor(z / 2.3);
        const h1 = hash2(cxm, czm, 811);
        if (h1 > 0.955) {
          const h2 = hash2(cxm, czm, 823);
          const wp = h2 < 0.45 ? PAL.wildWhite : h2 < 0.8 ? PAL.wildGold : PAL.wildViolet;
          const t = 0.34 * grassMask;
          r += (wp[0] - r) * t;
          g += (wp[1] - g) * t;
          b += (wp[2] - b) * t;
        }
      }

      // Warm sun-facing lift so slopes catch the low golden sun.
      const sunDot = clamp(nrm[vi] * SUN_DIR.x + ny * SUN_DIR.y + nrm[vi + 2] * SUN_DIR.z, 0, 1);
      const lift = sunDot * 0.14 * grassMask;
      r += 26 * lift;
      g += 22 * lift;
      b += 4 * lift;

      // Write linear RGBA (A = grass mask used by the detail shader).
      col[ci] = LUT[clamp(r, 0, 255) | 0];
      col[ci + 1] = LUT[clamp(g, 0, 255) | 0];
      col[ci + 2] = LUT[clamp(b, 0, 255) | 0];
      col[ci + 3] = grassMask;
      ci += 4;

      pos[vi] = x;
      pos[vi + 1] = h;
      pos[vi + 2] = z;
      vi += 3;
    }
  }

  slot.geo.attributes.position.needsUpdate = true;
  slot.geo.attributes.normal.needsUpdate = true;
  slot.geo.attributes.color.needsUpdate = true;
  const cy = (minY + maxY) * 0.5;
  slot.geo.boundingSphere.center.set(cx * CHUNK_SIZE, cy, cz * CHUNK_SIZE);
  slot.geo.boundingSphere.radius = Math.hypot(CHUNK_SIZE * 0.5, (maxY - minY) * 0.5, CHUNK_SIZE * 0.5) + 1.5;
}

// ---------------------------------------------------------------------------
// Factory
// ---------------------------------------------------------------------------
export function createTerrain(scene) {
  const group = new THREE.Group();
  group.name = 'terrain';
  scene.add(group);

  const detailTex = makeGrassDetailTexture();

  const material = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.96,
    metalness: 0.0,
    color: 0xffffff,
    dithering: true,
  });
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uDetail = { value: detailTex };
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWPosT;')
      .replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\n\tvWPosT = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;'
      );
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        '#include <common>\nuniform sampler2D uDetail;\nvarying vec3 vWPosT;'
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
	{
		vec3 tw = vWPosT;
		vec4 dA = texture2D( uDetail, tw.xz * 0.1720 );
		vec2 ub = vec2( tw.x * 0.86 - tw.z * 0.5, tw.x * 0.5 + tw.z * 0.86 ) * 0.0500 + vec2( 0.31, 0.57 );
		vec4 dB = texture2D( uDetail, ub );
		float grassMask = vColor.a;
		float stroke = dA.r * 0.7 + dB.r * 0.3;
		float clump = dB.g;
		float tone = dB.b * 0.62 + dA.b * 0.38;
		float bright = ( 0.72 + 0.56 * stroke ) * ( 0.88 + 0.24 * clump );
		bright = mix( 1.0, bright, 0.25 + 0.75 * grassMask );
		vec3 hueMul = mix( vec3( 0.94, 1.0, 0.94 ), vec3( 1.12, 1.05, 0.82 ), tone );
		hueMul = mix( vec3( 1.0 ), hueMul, 0.3 + 0.7 * grassMask );
		diffuseColor.rgb *= bright * hueMul;
		float camDist = length( vWPosT - cameraPosition );
		float nearF = 1.0 - smoothstep( 20.0, 50.0, camDist );
		float speck = dA.a * grassMask * nearF;
		vec3 speckCol = mix( vec3( 1.0, 0.95, 0.8 ), vec3( 1.0, 0.82, 0.34 ), smoothstep( 0.42, 0.68, dB.b ) );
		diffuseColor.rgb = mix( diffuseColor.rgb, diffuseColor.rgb * 0.35 + speckCol * 0.8, speck * 0.85 );
	}`
      );
  };
  material.customProgramCacheKey = () => 'sunward-terrain-v1';

  const slots = new Map(); // res -> slot[]
  const active = new Map(); // key -> { mesh, slot, cx, cz }
  let _pending = [];
  let _cfg = QUALITY_CFG[2];
  let _lastKey = '';
  let _lastPlayer = new THREE.Vector3(11.8, 10.9, 0);
  let _first = true;
  let _frame = 0;

  function takeSlot(res) {
    let arr = slots.get(res);
    if (!arr) {
      arr = [];
      slots.set(res, arr);
    }
    return arr.pop() || createChunkSlot(res);
  }
  function releaseSlot(res, slot) {
    let arr = slots.get(res);
    if (!arr) {
      arr = [];
      slots.set(res, arr);
    }
    if (arr.length < 100) arr.push(slot);
  }

  function addChunk(cx, cz) {
    const key = cx + ',' + cz;
    if (active.has(key)) return;
    const slot = takeSlot(_cfg.res);
    fillChunk(slot, cx, cz);
    const mesh = new THREE.Mesh(slot.geo, material);
    mesh.receiveShadow = true;
    mesh.castShadow = false;
    mesh.matrixAutoUpdate = false;
    mesh.frustumCulled = true;
    mesh.name = 'terrain-chunk';
    group.add(mesh);
    active.set(key, { mesh, slot, cx, cz, res: _cfg.res });
  }

  function removeChunk(key) {
    const rec = active.get(key);
    if (!rec) return;
    group.remove(rec.mesh);
    releaseSlot(rec.res, rec.slot);
    active.delete(key);
  }

  function clearAll() {
    for (const key of [...active.keys()]) removeChunk(key);
    _pending = [];
    _lastKey = '';
  }

  function refresh(playerX, playerZ, allowSync) {
    const radius = _cfg.radius;
    const cx0 = Math.round(playerX / CHUNK_SIZE);
    const cz0 = Math.round((playerZ - BIAS_AHEAD) / CHUNK_SIZE);
    const key = cx0 + '|' + cz0;
    if (key !== _lastKey) {
      _lastKey = key;
      // Drop chunks outside the radius.
      for (const [k, rec] of active) {
        const dx = rec.cx - cx0;
        const dz = rec.cz - cz0;
        if (Math.max(Math.abs(dx), Math.abs(dz)) > radius) removeChunk(k);
      }
      const want = [];
      for (let dz = -radius; dz <= radius; dz++) {
        for (let dx = -radius; dx <= radius; dx++) {
          const cx = cx0 + dx;
          const cz = cz0 + dz;
          const k = cx + ',' + cz;
          if (!active.has(k)) {
            want.push({ cx, cz, d: dx * dx + dz * dz, cheb: Math.max(Math.abs(dx), Math.abs(dz)) });
          }
        }
      }
      want.sort((a, b) => a.d - b.d);
      // Sync-fill the closest ring so the first frame already has ground.
      let idx = 0;
      if (allowSync) {
        while (idx < want.length && want[idx].cheb <= 1) {
          addChunk(want[idx].cx, want[idx].cz);
          idx++;
        }
      }
      _pending = want.slice(idx);
    }
  }

  function processQueue(budgetMs) {
    if (!_pending.length) return;
    const t0 = performance.now();
    const maxCount = 4;
    let n = 0;
    while (_pending.length && n < maxCount && (n === 0 || performance.now() - t0 < budgetMs)) {
      const c = _pending.shift();
      if (!active.has(c.cx + ',' + c.cz)) addChunk(c.cx, c.cz);
      n++;
    }
  }

  function update(playerPos, dt) {
    if (playerPos) _lastPlayer.set(playerPos.x, playerPos.y ?? 0, playerPos.z);
    const px = _lastPlayer.x;
    const pz = _lastPlayer.z;
    const prevKey = _lastKey;
    refresh(px, pz, _first);
    if (_first) {
      _first = false;
      // Fill the rest of the visible world over the next few frames.
      processQueue(5);
    } else if (prevKey !== _lastKey) {
      processQueue(3);
    } else {
      // First frames after start: keep the budget generous-ish so terrain
      // reaches the fog line quickly (< ~0.7 s), then settle to 1 chunk/frame.
      const budget = _frame < 24 ? 6.5 : 3.2;
      processQueue(budget);
    }
    _frame++;
  }

  function setQuality(q) {
    const cfg = QUALITY_CFG[q] || QUALITY_CFG[2];
    if (cfg === _cfg) return;
    _cfg = cfg;
    clearAll();
    slots.clear();
    _first = true;
    refresh(_lastPlayer.x, _lastPlayer.z, true);
    processQueue(5);
  }

  return { group, update, setQuality, material, detailTex };
}
