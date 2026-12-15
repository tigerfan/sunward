// SUNWARD dev preview for sky + mountains + floating castle.
// URL params:
//   ?q=0|1|2       quality (default 2)
//   ?cam=ride|chase|sun|left|back|high|wide|castle
//   ?pz=0          player z along the path (tests castle follow)
//   ?fov=60        vertical fov
//   ?castle=0      disable castle
//   ?fog=0         disable fog
//   ?fixed=1       freeze elapsed at ?t= (default 8)
//   ?hint=1        show hint overlay
//   ?pitch=deg     override camera pitch for ride cameras

import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';

import { THEME } from '../src/core/theme.js';
import {
  SUN_DIR,
  pathX,
  pathY,
  pathFrame,
  pathOffsetPoint,
  pathDistance,
  terrainHeight,
  sunflowerField,
  treeMask,
} from '../src/core/world.js';
import { fbm2, smoothstep, clamp, lerp } from '../src/core/noise.js';
import { createSky } from '../src/world/sky.js';
import { createMountains } from '../src/world/mountains.js';

const params = new URLSearchParams(location.search);
const num = (k, d) => (params.has(k) ? parseFloat(params.get(k)) : d);
const Q = Math.round(num('q', 2));
const camName = params.get('cam') || 'title';
const PZ = num('pz', 0);
const FOV = num('fov', 53);
const USE_CASTLE = params.get('castle') !== '0';
const USE_FOG = params.get('fog') !== '0';
const FIXED = params.get('fixed') === '1';
const FIXED_T = num('t', 8);
const SHOW_HINT = params.get('hint') === '1';
const PITCH_OVERRIDE = params.has('pitch') ? num('pitch', 0) : null;
const USE_BLOOM = params.get('bloom') !== '0';
const USE_GRADE = params.get('grade') !== '0';

const canvas = document.getElementById('scene');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.toneMapping = THREE.NoToneMapping;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
if (USE_FOG) scene.fog = new THREE.Fog(THEME.fogColor, THEME.fogNear, THEME.fogFar);

const camera = new THREE.PerspectiveCamera(FOV, window.innerWidth / window.innerHeight, 0.1, 6000);

// --- Lights matching lead's global setup ------------------------------------
const sunDir = new THREE.Vector3(SUN_DIR.x, SUN_DIR.y, SUN_DIR.z).normalize();
const sun = new THREE.DirectionalLight(THEME.sunColor, THEME.sunIntensity);
sun.position.copy(sunDir).multiplyScalar(120);
sun.target.position.set(0, 0, 0);
scene.add(sun, sun.target);
const hemi = new THREE.HemisphereLight(THEME.hemiSkyColor, THEME.hemiGroundColor, THEME.hemiIntensity);
scene.add(hemi);
const amb = new THREE.AmbientLight(THEME.ambientColor, THEME.ambientIntensity);
scene.add(amb);

// --- World modules -----------------------------------------------------------
const sky = createSky(scene, renderer);
sky.setQuality(Q);
const mountains = createMountains(scene);
mountains.setQuality(Q);

let castle = null;
let castleError = null;

// --- Player / camera presets -------------------------------------------------
const playerStart = { x: pathX(PZ), y: pathY(PZ), z: PZ };
const playerYaw = pathFrame(PZ).yaw;
const forward = new THREE.Vector3(-Math.sin(playerYaw), 0, -Math.cos(playerYaw));
const playerPos = new THREE.Vector3(playerStart.x, playerStart.y, playerStart.z);

function setCameraFor(name) {
  const camPos = new THREE.Vector3();
  const lookAt = new THREE.Vector3();
  let fov = FOV;
  const p = playerPos;
  const fwdX = -Math.sin(playerYaw);
  const fwdZ = -Math.cos(playerYaw);
  const rx = Math.cos(playerYaw);
  const rz = -Math.sin(playerYaw);
  const tOrbit = num('tt', 6.0);
  switch (name) {
    case 'chase': {
      // Mirrors camera.js Chase mode.
      const elev = 0.255, dist = 7.5, baseUp = 1.65, lookAhead = 6.2, lookUp = 2.35;
      camPos.set(p.x - fwdX * dist * Math.cos(elev), p.y + baseUp + dist * Math.sin(elev), p.z - fwdZ * dist * Math.cos(elev));
      lookAt.set(p.x + fwdX * lookAhead, p.y + lookUp, p.z + fwdZ * lookAhead);
      fov = 55;
      break;
    }
    case 'cinematic': {
      const elev = 0.295, dist = 10.4, baseUp = 1.82, lookAhead = 7.4, lookUp = 2.75, lookSide = 0.6, side = -2.3;
      const camYaw = playerYaw + 0.12 * Math.sin((num('tt', 6)) * 0.11);
      const bx = Math.sin(camYaw), bz = Math.cos(camYaw);
      camPos.set(p.x + bx * dist * Math.cos(elev) + rx * side, p.y + baseUp + dist * Math.sin(elev), p.z + bz * dist * Math.cos(elev) + rz * side);
      lookAt.set(p.x + fwdX * lookAhead + rx * lookSide, p.y + lookUp, p.z + fwdZ * lookAhead + rz * lookSide);
      fov = 47;
      break;
    }
    case 'low': {
      const elev = 0.16, dist = 5.25, baseUp = 1.38, lookAhead = 5.2, lookUp = 1.9, side = 0.8;
      camPos.set(p.x - fwdX * dist * Math.cos(elev) + rx * side, p.y + baseUp + dist * Math.sin(elev), p.z - fwdZ * dist * Math.cos(elev) + rz * side);
      lookAt.set(p.x + fwdX * lookAhead, p.y + lookUp, p.z + fwdZ * lookAhead);
      fov = 63;
      break;
    }
    case 'vista': {
      const elev = 0.45, dist = 13.0, baseUp = 1.8, lookAhead = 8.0, lookUp = 2.85, side = 0.5;
      camPos.set(p.x - fwdX * dist * Math.cos(elev) + rx * side, p.y + baseUp + dist * Math.sin(elev), p.z - fwdZ * dist * Math.cos(elev) + rz * side);
      lookAt.set(p.x + fwdX * lookAhead, p.y + lookUp, p.z + fwdZ * lookAhead);
      fov = 50;
      break;
    }
    case 'sun': {
      camPos.set(p.x, p.y + 4.0, p.z);
      const az = Math.atan2(SUN_DIR.x, -SUN_DIR.z);
      const el = Math.asin(SUN_DIR.y);
      const d = 10;
      lookAt.set(camPos.x + Math.sin(az) * Math.cos(el) * d, camPos.y + Math.sin(el) * d - 1.0, camPos.z - Math.cos(az) * Math.cos(el) * d);
      fov = 65;
      break;
    }
    case 'left': {
      camPos.set(p.x, p.y + 4.2, p.z + 2);
      lookAt.set(p.x - 26, p.y + 9, p.z - 18);
      break;
    }
    case 'back': {
      camPos.set(p.x + 2, p.y + 4.4, p.z - 8);
      lookAt.set(p.x - 4, p.y + 9, p.z + 22);
      break;
    }
    case 'castle': {
      // Close-up on the island (for inspecting sculpt / lighting).
      const zA = p.z - 330;
      const off = pathOffsetPoint(zA, 65);
      const aY = pathY(zA) + 61;
      camPos.set(off.x + 14, aY + 22, off.z + 128);
      lookAt.set(off.x + 2, aY + 22, off.z);
      fov = 46;
      break;
    }
    case 'title':
    default: {
      // Mirrors camera.js title orbit.
      const t = tOrbit;
      const orbit = -0.20 + 0.10 * Math.sin(t * 0.085);
      const baseYaw = playerYaw + orbit;
      const elev = 0.205 + 0.025 * Math.sin(t * 0.11);
      const dist = 9.2 + 0.55 * Math.sin(t * 0.06);
      const bx = Math.sin(baseYaw), bz = Math.cos(baseYaw);
      camPos.set(p.x + bx * dist * Math.cos(elev) + rx * 0.25, p.y + 1.85 + dist * Math.sin(elev), p.z + bz * dist * Math.cos(elev) + rz * 0.25);
      lookAt.set(p.x + fwdX * 5.6 + rx * -1.35, p.y + 2.35 + 0.12 * Math.sin(t * 0.13), p.z + fwdZ * 5.6 + rz * -1.35);
      fov = 53;
      break;
    }
  }
  if (PITCH_OVERRIDE !== null) {
    const dx = lookAt.x - camPos.x;
    const dz = lookAt.z - camPos.z;
    const dist = Math.hypot(dx, dz);
    lookAt.y = camPos.y + Math.tan((PITCH_OVERRIDE * Math.PI) / 180) * dist;
  }
  camera.fov = fov;
  camera.updateProjectionMatrix();
  camera.position.copy(camPos);
  camera.lookAt(lookAt);
}

// --- Terrain / horizon proxy (stand-in for flora's terrain) ------------------
function buildTerrainProxy() {
  const rings = 58;
  const segs = 128;
  const R = 460;
  const cx = pathX(0);
  const positions = [];
  const colors = [];
  const indices = [];
  const cDeep = new THREE.Color(0x355e24);
  const cLush = new THREE.Color(0x5f9434);
  const cGold = new THREE.Color(0xb79233);
  const cDirt = new THREE.Color(0x9b7c4b);
  const cRock = new THREE.Color(0x6f7d5a);
  const col = new THREE.Color();
  for (let i = 0; i <= rings; i++) {
    const r = 0.6 + (R - 0.6) * Math.pow(i / rings, 1.25);
    for (let j = 0; j <= segs; j++) {
      const a = (j / segs) * Math.PI * 2;
      const x = cx + Math.cos(a) * r;
      const z = Math.sin(a) * r;
      const y = terrainHeight(x, z);
      positions.push(x, y, z);
      const d = pathDistance(x, z);
      const n = fbm2(x * 0.03 + 3, z * 0.03 - 7, 3, 11) * 0.5 + 0.5;
      const n2 = fbm2(x * 0.11 - 2, z * 0.11 + 4, 2, 23) * 0.5 + 0.5;
      col.copy(cDeep).lerp(cLush, clamp(n * 1.15 + n2 * 0.25, 0, 1));
      const sf = sunflowerField(x, z);
      const gold = smoothstep(0.15, 0.75, sf) * (0.6 + 0.4 * n2);
      col.lerp(cGold, gold * 0.72);
      // dirt near the path
      const dirt = 1 - smoothstep(2.6, 6.5, d);
      col.lerp(cDirt, dirt * 0.85);
      // hazy far slopes: lift slightly toward fog (real terrain will be fogged by scene.fog)
      colors.push(col.r, col.g, col.b);
    }
  }
  for (let i = 0; i < rings; i++) {
    for (let j = 0; j < segs; j++) {
      const a = i * (segs + 1) + j;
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
  const mat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.96,
    metalness: 0.0,
    fog: USE_FOG,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = 'TerrainProxy';
  mesh.receiveShadow = true;
  return mesh;
}

function buildPathProxy() {
  const from = 80;
  const to = -470;
  const n = 220;
  const half = 2.7;
  const positions = [];
  const colors = [];
  const indices = [];
  const cA = new THREE.Color(0xb3925a);
  const cB = new THREE.Color(0xc7a56b);
  const cRut = new THREE.Color(0x8f7042);
  const col = new THREE.Color();
  for (let i = 0; i <= n; i++) {
    const z = lerp(from, to, i / n);
    const f = pathFrame(z);
    const y = f.y + 0.06;
    for (let s = 0; s <= 4; s++) {
      const lat = lerp(-half, half, s / 4);
      positions.push(f.x + f.rightX * lat, y, z + f.rightZ * lat);
      const rut = Math.exp(-Math.pow((Math.abs(lat) - 1.15) / 0.45, 2));
      col.copy(cA).lerp(cB, 0.5 + 0.5 * Math.sin(z * 0.35 + lat * 1.7));
      col.lerp(cRut, rut * 0.4);
      colors.push(col.r, col.g, col.b);
    }
  }
  for (let i = 0; i < n; i++) {
    for (let s = 0; s < 4; s++) {
      const a = i * 5 + s;
      const b = a + 1;
      const c = a + 5;
      const d = c + 1;
      indices.push(a, b, c, b, d, c);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  const mat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.95,
    metalness: 0,
    fog: USE_FOG,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
  });
  return new THREE.Mesh(geo, mat);
}

function buildTreeProxy() {
  const group = new THREE.Group();
  const count = 34;
  const trunkGeo = new THREE.CylinderGeometry(0.24, 0.42, 3.4, 6);
  trunkGeo.translate(0, 1.7, 0);
  const canopyGeo = new THREE.IcosahedronGeometry(2.4, 1);
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5a4227, roughness: 0.95, fog: USE_FOG });
  const canopyMat = new THREE.MeshStandardMaterial({ color: 0x3f7a2a, roughness: 0.92, fog: USE_FOG });
  const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, count);
  const canopies = new THREE.InstancedMesh(canopyGeo, canopyMat, count);
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const s = new THREE.Vector3();
  const p = new THREE.Vector3();
  const c = new THREE.Color();
  let placed = 0;
  let k = 0;
  let tries = 0;
  while (placed < count && tries < 900) {
    tries++;
    const ang = k * 2.39996 + 0.6;
    k++;
    const r = 26 + (k * 37.7) % 230;
    const x = pathX(0) + Math.cos(ang) * r * 0.7;
    const z = -40 + Math.sin(ang) * r * 1.25;
    const pd = pathDistance(x, z);
    if (pd < 12) continue;
    const tm = treeMask(x, z);
    if (tm < 0.18 && tries < 600) continue;
    const y = terrainHeight(x, z);
    const sc = 0.8 + ((k * 29) % 13) * 0.09;
    p.set(x, y, z);
    s.set(sc * 0.9, sc, sc * 0.9);
    m.compose(p, q, s);
    trunks.setMatrixAt(placed, m);
    p.set(x, y + 3.2 * sc, z);
    s.set(sc * 1.25, sc * 1.35, sc * 1.25);
    m.compose(p, q, s);
    canopies.setMatrixAt(placed, m);
    c.setHSL(0.26 + ((k * 7) % 10) * 0.006, 0.48, 0.24 + ((k * 13) % 7) * 0.012);
    canopies.setColorAt(placed, c);
    placed++;
  }
  trunks.count = placed;
  canopies.count = placed;
  trunks.instanceMatrix.needsUpdate = true;
  canopies.instanceMatrix.needsUpdate = true;
  if (canopies.instanceColor) canopies.instanceColor.needsUpdate = true;
  group.add(trunks, canopies);
  return group;
}

const terrainProxy = buildTerrainProxy();
scene.add(terrainProxy);
scene.add(buildPathProxy());
scene.add(buildTreeProxy());

// --- Post pipeline approximating the lead's integration ----------------------
const composer = new EffectComposer(
  renderer,
  new THREE.WebGLRenderTarget(window.innerWidth, window.innerHeight, {
    type: THREE.HalfFloatType,
    samples: 4,
  })
);
composer.setPixelRatio(renderer.getPixelRatio());
composer.setSize(window.innerWidth, window.innerHeight);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(
  new THREE.Vector2(window.innerWidth, window.innerHeight),
  THEME.bloomStrength,
  THEME.bloomRadius,
  THEME.bloomThreshold
);
bloom.enabled = USE_BLOOM;
composer.addPass(bloom);

// Final pass mirroring src/render/post.js (Narkowicz ACES + storybook grade).
const EXPOSURE = params.has('exp') ? num('exp', THEME.exposure) : THEME.exposure;
const gradePass = new ShaderPass({
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uExposure: { value: EXPOSURE },
    uSaturation: { value: THEME.saturation },
    uVignette: { value: THEME.vignette },
    uGrain: { value: THEME.grain },
    uChroma: { value: 0.55 },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
  `,
  fragmentShader: /* glsl */ `
    precision highp float;
    uniform sampler2D tDiffuse;
    uniform float uTime, uExposure, uSaturation, uVignette, uGrain, uChroma;
    varying vec2 vUv;
    vec3 aces(vec3 x) {
      const float a = 2.51, b = 0.03, c = 2.43, d = 0.59, e = 0.14;
      return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
    }
    vec3 linearToSRGB(vec3 c) {
      return mix(1.055 * pow(max(c, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055, c * 12.92, step(c, vec3(0.0031308)));
    }
    float hash12(vec2 p) {
      vec3 p3 = fract(vec3(p.xyx) * 0.1031);
      p3 += dot(p3, p3.yzx + 33.33);
      return fract((p3.x + p3.y) * p3.z);
    }
    void main() {
      vec2 uv = vUv;
      vec2 c = uv - 0.5;
      float r2 = dot(c, c);
      vec2 ca = c * r2 * (0.0030 * uChroma);
      vec3 col;
      col.r = texture2D(tDiffuse, uv + ca).r;
      col.g = texture2D(tDiffuse, uv).g;
      col.b = texture2D(tDiffuse, uv - ca).b;
      col = max(col, vec3(0.0));
      col *= uExposure;
      col = aces(col);
      col = linearToSRGB(col);
      float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
      vec3 shadowTint = vec3(0.90, 0.97, 1.07);
      vec3 highlightTint = vec3(1.055, 1.012, 0.935);
      col *= mix(shadowTint, highlightTint, smoothstep(0.08, 0.78, luma));
      float l2 = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(vec3(l2), col, uSaturation);
      col = clamp(col, 0.0, 1.0);
      col = mix(col, col * col * (3.0 - 2.0 * col), 0.14);
      col = col * 0.975 + vec3(0.018, 0.020, 0.022);
      float vig = smoothstep(0.28, 0.92, length(c * vec2(1.0, 0.92)) * 1.25);
      col *= 1.0 - uVignette * vig;
      float n = hash12(gl_FragCoord.xy + floor(uTime * 24.0) * 17.0);
      col += (n - 0.5) * uGrain;
      col += (hash12(gl_FragCoord.xy * 1.7) - 0.5) * (1.0 / 255.0);
      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
    }
  `,
});
gradePass.enabled = USE_GRADE;
composer.addPass(gradePass);

// Debug handle for screenshot --eval probing.
window.__PREVIEW__ = { THREE, renderer, scene, camera, sky, mountains, composer, bloom, gradePass, get castle() { return castle; }, terrainProxy };

// GPU timing helper: renders N frames back-to-back, syncs with gl.finish().
window.__PREVIEW__.bench = async (n = 20) => {
  const gl = renderer.getContext();
  // warmup
  for (let i = 0; i < 3; i++) {
    sky.update(0.016, 1 + i * 0.016, camera);
    mountains.update(camera.position, 1);
    if (castle) castle.update(0.016, 1, playerPos, playerYaw);
    composer.render(0.016);
  }
  gl.finish();
  const t0 = performance.now();
  for (let i = 0; i < n; i++) {
    const t = 1 + i * 0.016;
    sky.update(0.016, t, camera);
    mountains.update(camera.position, t);
    if (castle) castle.update(0.016, t, playerPos, playerYaw);
    composer.render(0.016);
  }
  gl.finish();
  // Force full GPU sync with a 1px readback.
  const px = new Uint8Array(4);
  gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
  const ms = (performance.now() - t0) / n;
  return { msPerFrame: +ms.toFixed(2), fpsEquiv: +(1000 / ms).toFixed(1), cloudRT: sky.cloudSize };
};

// --- Camera + castle init ----------------------------------------------------
setCameraFor(camName);

async function initCastle() {
  if (!USE_CASTLE) return;
  try {
    const mod = await import('../src/world/castle.js');
    castle = mod.createFloatingCastle(scene);
    castle.setQuality(Q);
    if (castle.update) castle.update(0, 0, playerPos, playerYaw);
  } catch (e) {
    castleError = e && e.message ? e.message : String(e);
    console.warn('castle module not loaded:', castleError);
  }
}

// --- Resize ------------------------------------------------------------------
function onResize() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  renderer.setSize(w, h);
  composer.setSize(w, h);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
window.addEventListener('resize', onResize);

// --- Stats / loop ------------------------------------------------------------
let elapsed = 0;
let last = performance.now();
const frameTimes = [];
let frameCount = 0;
const hintEl = document.getElementById('hint');
if (SHOW_HINT) {
  hintEl.textContent =
    `cam=${camName}  q=${Q}  fov=${FOV}\n` +
    `keys: 1 ride · 2 chase · 3 sun · 4 left · 5 back · 6 high · 7 wide · 8 castle`;
  const keys = { Digit1: 'ride', Digit2: 'chase', Digit3: 'sun', Digit4: 'left', Digit5: 'back', Digit6: 'high', Digit7: 'wide', Digit8: 'castle' };
  window.addEventListener('keydown', (e) => {
    if (keys[e.code]) setCameraFor(keys[e.code]);
  });
}

let castleFocus = null;

function animate(now) {
  requestAnimationFrame(animate);
  const rawDt = (now - last) / 1000;
  last = now;
  const dt = Math.min(0.05, Math.max(0.0001, rawDt));
  elapsed = FIXED ? FIXED_T : elapsed + dt;
  frameCount++;

  // update castle follow (player is static in this preview unless pz set)
  if (castle) {
    castle.update(dt, elapsed, playerPos, playerYaw);
  }
  sky.update(dt, elapsed, camera);
  mountains.update(camera.position, elapsed);
  gradePass.uniforms.uTime.value = elapsed;

  renderer.info.autoReset = false;
  renderer.info.reset();
  composer.render(dt);
  const info = renderer.info.render;

  if (rawDt < 0.5) {
    frameTimes.push(rawDt * 1000);
    if (frameTimes.length > 120) frameTimes.shift();
  }
  if (frameCount % 30 === 0) {
    const avg = frameTimes.reduce((a, b) => a + b, 0) / Math.max(1, frameTimes.length);
    const cs = sky.cloudSize;
    window.__SUNWARD__ = {
      stats: () => ({
        fps: +(1000 / avg).toFixed(1),
        frameMs: +avg.toFixed(2),
        calls: info.calls,
        tris: info.triangles,
        quality: Q,
        cloudRT: `${cs.w}x${cs.h}`,
        cam: camName,
        castle: castle ? 'ok' : castleError || 'off',
      }),
    };
  }
}

initCastle();
requestAnimationFrame(animate);
