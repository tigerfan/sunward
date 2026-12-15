// SUNWARD — standalone rider/cape preview stage.
// Serves dev/rider.html: a slice of the real world (terrain + path + sunflowers +
// golden-hour sky) around the hero cyclist, so the model and cape can be judged
// from the real chase camera and from orbit beauty angles.
//
// URL params: ?view=chase|three|side|rear34|front  ?state=idle|ride|boost|turn|brake|hop
//             ?ui=0  ?elapsed=4  ?yaw=...
// Keys: 1-6 state · V cycle view · C chase/orbit · H hide UI · R reset cape.

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { THEME } from '../src/core/theme.js';
import { SUN_DIR, pathFrame, pathOffsetPoint, terrainHeight, sunflowerField, pathDistance, pathX, pathY } from '../src/core/world.js';
import { fbm2, valueNoise2, clamp, lerp, smoothstep, TAU } from '../src/core/noise.js';
import { createCyclist } from '../src/entities/cyclist.js';

const params = new URLSearchParams(location.search);
const $ = (id) => document.getElementById(id);

// ---------------------------------------------------------------------------
// Renderer / scene / camera
// ---------------------------------------------------------------------------
const canvas = $('stage');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;

const scene = new THREE.Scene();
scene.fog = new THREE.Fog(THEME.fogColor, 48, 240);

const camera = new THREE.PerspectiveCamera(57, window.innerWidth / window.innerHeight, 0.1, 1400);

// ---------------------------------------------------------------------------
// Hero anchor on the opening path
// ---------------------------------------------------------------------------
const zParam = params.get('z');
const Z0 = zParam !== null && Number.isFinite(+zParam) ? +zParam : -40;
const frame0 = pathFrame(Z0);
const RX = frame0.x, RZ = frame0.z;
const BASE_Y = pathY(Z0);
const BASE_YAW = frame0.yaw;
const BASE_SLOPE = frame0.slope;
const FWD = new THREE.Vector3(-Math.sin(BASE_YAW), 0, -Math.cos(BASE_YAW));
const RIGHT = new THREE.Vector3(Math.cos(BASE_YAW), 0, -Math.sin(BASE_YAW));
const ROOT_POS = new THREE.Vector3(RX, BASE_Y, RZ);

// ---------------------------------------------------------------------------
// Sky dome (golden-hour gradient + sun glow + soft clouds)
// ---------------------------------------------------------------------------
{
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    toneMapped: false,
    uniforms: {
      uSunDir: { value: new THREE.Vector3(SUN_DIR.x, SUN_DIR.y, SUN_DIR.z) },
    },
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() {
        vDir = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      varying vec3 vDir;
      uniform vec3 uSunDir;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
      float vnoise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
                   mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
      }
      float fbm(vec2 p) {
        float s = 0.0, a = 0.5;
        for (int i = 0; i < 4; i++) { s += a * vnoise(p); p = p * 2.03 + vec2(7.3, 3.1); a *= 0.5; }
        return s;
      }
      void main() {
        vec3 d = normalize(vDir);
        float h = d.y;
        vec3 hor = vec3(0.965, 0.86, 0.70);
        vec3 mid = vec3(0.60, 0.82, 0.925);
        vec3 zen = vec3(0.20, 0.52, 0.82);
        vec3 col = mix(hor, mid, smoothstep(0.0, 0.24, h));
        col = mix(col, zen, smoothstep(0.16, 0.78, h));
        col = mix(col, vec3(0.84, 0.80, 0.60), smoothstep(0.0, -0.14, h));
        float sd = max(dot(d, normalize(uSunDir)), 0.0);
        vec3 sunC = vec3(1.0, 0.90, 0.66);
        col += sunC * (pow(sd, 1400.0) * 1.8 + pow(sd, 90.0) * 0.6 + pow(sd, 7.0) * 0.24);
        // soft cumulus
        float cloud = 0.0;
        if (h > 0.012) {
          vec2 uv = d.xz / (d.y + 0.2);
          float n = fbm(uv * 1.15 + vec2(2.4, 1.1));
          float n2 = fbm(uv * 2.9 - vec2(1.2, 4.3));
          float shape = n * 0.74 + n2 * 0.26;
          cloud = smoothstep(0.50, 0.74, shape);
          cloud *= smoothstep(0.015, 0.13, h) * (1.0 - smoothstep(0.55, 0.92, h)) * 0.88;
          vec3 cc = mix(vec3(0.90, 0.87, 0.82), vec3(1.0, 0.965, 0.90), smoothstep(0.45, 0.85, shape));
          cc += sunC * pow(sd, 5.0) * 0.35;
          col = mix(col, cc, cloud);
        }
        gl_FragColor = vec4(col, 1.0);
      }`,
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(900, 32, 20), skyMat);
  sky.frustumCulled = false;
  sky.renderOrder = -10;
  scene.add(sky);
  sky.onBeforeRender = () => sky.position.copy(camera.position);
}

// ---------------------------------------------------------------------------
// Environment map for metals / clearcoat
// ---------------------------------------------------------------------------
{
  const c = document.createElement('canvas');
  c.width = 512; c.height = 256;
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#3f86cf');
  grad.addColorStop(0.38, '#9cc9ea');
  grad.addColorStop(0.49, '#f7e2ba');
  grad.addColorStop(0.53, '#a5a558');
  grad.addColorStop(1, '#3d5526');
  g.fillStyle = grad;
  g.fillRect(0, 0, 512, 256);
  // warm sun blob (SUN_DIR: ahead-right, so in equirect roughly u ~ 0.68)
  const sx = 512 * 0.7, sy = 256 * 0.38;
  const sg = g.createRadialGradient(sx, sy, 2, sx, sy, 90);
  sg.addColorStop(0, 'rgba(255,248,225,1)');
  sg.addColorStop(0.25, 'rgba(255,225,160,0.85)');
  sg.addColorStop(1, 'rgba(255,200,120,0)');
  g.fillStyle = sg;
  g.fillRect(0, 0, 512, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  const pmrem = new THREE.PMREMGenerator(renderer);
  const rt = pmrem.fromEquirectangular(tex);
  scene.environment = rt.texture;
  scene.environmentIntensity = 0.62;
  tex.dispose();
  pmrem.dispose();
}

// ---------------------------------------------------------------------------
// Lights (match THEME golden hour: sun ahead-right, warm key, cool sky fill)
// ---------------------------------------------------------------------------
const sun = new THREE.DirectionalLight(THEME.sunColor, 3.3);
sun.position.copy(ROOT_POS).addScaledVector(new THREE.Vector3(SUN_DIR.x, SUN_DIR.y, SUN_DIR.z), 26);
sun.target.position.copy(ROOT_POS).addScaledVector(FWD, 1.2);
scene.add(sun.target);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.near = 2;
sun.shadow.camera.far = 70;
sun.shadow.camera.left = -10;
sun.shadow.camera.right = 10;
sun.shadow.camera.top = 10;
sun.shadow.camera.bottom = -10;
sun.shadow.bias = -0.0004;
sun.shadow.normalBias = 0.025;
sun.shadow.radius = 2.5;
scene.add(sun);

const hemi = new THREE.HemisphereLight(THEME.hemiSkyColor, THEME.hemiGroundColor, THEME.hemiIntensity);
scene.add(hemi);
const ambient = new THREE.AmbientLight(THEME.ambientColor, THEME.ambientIntensity);
scene.add(ambient);
// gentle cool fill from behind-left so the chase-camera hero reads
const fill = new THREE.DirectionalLight(0xbfd9ff, 0.55);
fill.position.copy(ROOT_POS).add(new THREE.Vector3(-8, 9, 12));
scene.add(fill);

// ---------------------------------------------------------------------------
// Procedural textures for the stage
// ---------------------------------------------------------------------------
function canvasTex(size, draw) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  draw(c.getContext('2d'), size);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

const detailTex = canvasTex(256, (g, S) => {
  g.fillStyle = '#d6d6d2';
  g.fillRect(0, 0, S, S);
  // mottled brush strokes
  for (let i = 0; i < 2200; i++) {
    const x = (valueNoise2(i * 0.37, 1.2, 5) * 0.5 + 0.5) * S;
    const y = (valueNoise2(i * 0.51, 7.4, 9) * 0.5 + 0.5) * S;
    const len = 3 + Math.abs(valueNoise2(i * 0.23, 3.3, 2)) * 10;
    const a = valueNoise2(i * 0.11, 9.1, 12) * 1.2;
    const v = 150 + Math.floor(Math.abs(valueNoise2(i * 0.71, 2.2, 4)) * 105);
    g.strokeStyle = `rgba(${v},${v},${v - 8},0.5)`;
    g.lineWidth = 1 + Math.abs(valueNoise2(i * 0.31, 5.2, 8)) * 2;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len);
    g.stroke();
  }
  for (let i = 0; i < 900; i++) {
    const x = (valueNoise2(i * 0.41, 2.7, 15) * 0.5 + 0.5) * S;
    const y = (valueNoise2(i * 0.57, 6.3, 17) * 0.5 + 0.5) * S;
    const v = 110 + Math.floor(Math.abs(valueNoise2(i * 0.33, 8.2, 21)) * 140);
    g.fillStyle = `rgba(${v},${v},${v - 6},0.55)`;
    g.beginPath();
    g.arc(x, y, 1 + Math.abs(valueNoise2(i * 0.19, 1.4, 24)) * 2.4, 0, TAU);
    g.fill();
  }
});
detailTex.repeat.set(1, 1);

const dirtTex = canvasTex(256, (g, S) => {
  const base = g.createLinearGradient(0, 0, S, 0);
  base.addColorStop(0, '#a87e50');
  base.addColorStop(0.16, '#c0955f');
  base.addColorStop(0.32, '#a97f51');
  base.addColorStop(0.5, '#c69a63');
  base.addColorStop(0.68, '#a97f51');
  base.addColorStop(0.84, '#c0955f');
  base.addColorStop(1, '#a87e50');
  g.fillStyle = base;
  g.fillRect(0, 0, S, S);
  // mottling
  for (let i = 0; i < 1400; i++) {
    const x = (valueNoise2(i * 0.37, 0.7, 31) * 0.5 + 0.5) * S;
    const y = (valueNoise2(i * 0.59, 4.1, 37) * 0.5 + 0.5) * S;
    const r = 1 + Math.abs(valueNoise2(i * 0.29, 8.8, 41)) * 6;
    const bright = valueNoise2(i * 0.43, 2.9, 43);
    g.fillStyle = bright > 0 ? 'rgba(238,206,158,0.22)' : 'rgba(96,66,36,0.22)';
    g.beginPath();
    g.arc(x, y, r, 0, TAU);
    g.fill();
  }
  // pebbles
  for (let i = 0; i < 90; i++) {
    const x = (valueNoise2(i * 0.61, 3.3, 51) * 0.5 + 0.5) * S;
    const y = (valueNoise2(i * 0.47, 7.7, 53) * 0.5 + 0.5) * S;
    const r = 1.5 + Math.abs(valueNoise2(i * 0.23, 1.9, 57)) * 3.2;
    g.fillStyle = 'rgba(86,66,48,0.5)';
    g.beginPath(); g.arc(x + 1, y + 1.5, r, 0, TAU); g.fill();
    g.fillStyle = 'rgba(232,214,184,0.72)';
    g.beginPath(); g.arc(x, y, r * 0.8, 0, TAU); g.fill();
  }
  // dark wheel ruts
  for (const u of [0.34, 0.66]) {
    const rg = g.createLinearGradient((u - 0.07) * S, 0, (u + 0.07) * S, 0);
    rg.addColorStop(0, 'rgba(82,56,30,0)');
    rg.addColorStop(0.5, 'rgba(82,56,30,0.32)');
    rg.addColorStop(1, 'rgba(82,56,30,0)');
    g.fillStyle = rg;
    g.fillRect((u - 0.07) * S, 0, 0.14 * S, S);
  }
});

// ---------------------------------------------------------------------------
// Terrain (a real slice of the world around the rider)
// ---------------------------------------------------------------------------
{
  const X0 = RX - 78, X1 = RX + 78, Z0t = RZ + 34, Z1t = RZ - 100;
  const NX = 78, NZ = 68;
  const pos = [], col = [], uv = [], idx = [];
  const cGrassA = new THREE.Color(0x4c7a2e);
  const cGrassB = new THREE.Color(0x7f9a3f);
  const cGold = new THREE.Color(0xb3a244);
  const cDark = new THREE.Color(0x365a28);
  const cDirtA = new THREE.Color(0xa87f52);
  const cDirtB = new THREE.Color(0xc59a63);
  const tmp = new THREE.Color();
  const tmp2 = new THREE.Color();
  for (let j = 0; j <= NZ; j++) {
    for (let i = 0; i <= NX; i++) {
      const x = lerp(X0, X1, i / NX);
      const z = lerp(Z1t, Z0t, j / NZ);
      const y = terrainHeight(x, z);
      pos.push(x, y, z);
      uv.push((x - RX) / 5.2, (z - RZ) / 5.2);
      const n1 = fbm2(x * 0.045 + 3.1, z * 0.045 - 2.3, 3, 11);
      const n2 = fbm2(x * 0.14 + 1.7, z * 0.14 + 4.2, 2, 23);
      const field = sunflowerField(x, z);
      tmp.copy(cGrassA).lerp(cGrassB, clamp(0.5 + 0.5 * n1, 0, 1));
      tmp.lerp(cGold, clamp(field * 0.6 + 0.22 * n2 + 0.1, 0, 0.72));
      tmp.lerp(cDark, clamp(-n2 * 0.5, 0, 0.38));
      const d = pathDistance(x, z);
      const edgeN = fbm2(x * 0.3, z * 0.3, 2, 31) * 0.75;
      const dirtAmt = 1 - smoothstep(2.6, 5.6, d + edgeN);
      tmp2.copy(cDirtA).lerp(cDirtB, clamp(0.5 + 0.5 * n1, 0, 1));
      tmp.lerp(tmp2, dirtAmt);
      // subtle warm sun-side lift
      const lift = 0.9 + 0.16 * clamp(0.5 + 0.5 * n2, 0, 1);
      col.push(tmp.r * lift, tmp.g * lift, tmp.b * lift);
    }
  }
  for (let j = 0; j < NZ; j++) {
    for (let i = 0; i < NX; i++) {
      const a = j * (NX + 1) + i, b = a + 1, c = a + NX + 1, d = c + 1;
      idx.push(a, c, b, b, c, d);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, map: detailTex, roughness: 0.96, metalness: 0.0 });
  const terrain = new THREE.Mesh(geo, mat);
  terrain.receiveShadow = true;
  terrain.name = 'preview-terrain';
  scene.add(terrain);
}

// ---------------------------------------------------------------------------
// Dirt path ribbon (crisp, textured, slightly above terrain)
// ---------------------------------------------------------------------------
let pathSegs = 0;
{
  const ZA = Z0 - 78, ZB = Z0 + 30;
  const LATS = [-3.1, -2.2, -1.2, 0, 1.2, 2.2, 3.1];
  const step = 1.15;
  const rows = Math.ceil((ZB - ZA) / step);
  const pos = [], col = [], uv = [], idx = [];
  const tmp = new THREE.Color();
  const cA = new THREE.Color(0xffffff), cB = new THREE.Color(0xe2c9a2);
  let dist = 0;
  let prevX = 0, prevZ = 0;
  for (let r = 0; r <= rows; r++) {
    const z = ZA + (r / rows) * (ZB - ZA);
    const f = pathFrame(z);
    if (r > 0) dist += Math.hypot(f.x - prevX, f.z - prevZ);
    prevX = f.x; prevZ = f.z;
    for (let c = 0; c < LATS.length; c++) {
      const lat = LATS[c];
      const p = pathOffsetPoint(z, lat);
      const y = terrainHeight(p.x, p.z) + 0.055;
      pos.push(p.x, y, p.z);
      uv.push((lat + 3.1) / 6.2, dist / 4.2);
      const edge = Math.abs(lat) / 3.1;
      const n = valueNoise2(p.x * 0.7, p.z * 0.7, 77);
      tmp.copy(cA).lerp(cB, clamp(edge * 0.7 + 0.25 * n, 0, 1));
      col.push(tmp.r, tmp.g, tmp.b);
    }
  }
  pathSegs = LATS.length;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < LATS.length - 1; c++) {
      const a = r * LATS.length + c, b = a + 1, d = a + LATS.length, e = d + 1;
      idx.push(a, d, b, b, d, e);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  const mat = new THREE.MeshStandardMaterial({
    map: dirtTex, vertexColors: true, roughness: 0.93, metalness: 0.0, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
  });
  const ribbon = new THREE.Mesh(geo, mat);
  ribbon.receiveShadow = true;
  ribbon.name = 'preview-path';
  scene.add(ribbon);
}

// ---------------------------------------------------------------------------
// Sunflowers (instanced, simple stylized) + a few trees
// ---------------------------------------------------------------------------
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

{
  // merged unit sunflower with vertex colours (base at origin, ~1.6 m tall)
  const pos = [], col = [], uv = [], idx = [];
  const push = (geo, color) => {
    const g = geo.index ? geo.toNonIndexed() : geo;
    const p = g.attributes.position;
    const base = pos.length / 3;
    const c = new THREE.Color(color);
    for (let i = 0; i < p.count; i++) {
      pos.push(p.getX(i), p.getY(i), p.getZ(i));
      col.push(c.r, c.g, c.b);
      uv.push(0, 0);
    }
    return base;
  };
  // build parts and count vertices (non-indexed accumulation)
  const parts = [];
  const addPart = (geo, color) => {
    const g = geo.index ? geo.toNonIndexed() : geo;
    parts.push({ g, c: new THREE.Color(color) });
  };
  const stem = new THREE.CylinderGeometry(0.018, 0.028, 1.15, 6, 1);
  stem.translate(0, 0.575, 0);
  addPart(stem, 0x4d7f33);
  // leaves
  for (const [y, ang, s] of [[0.42, 0.6, 1.0], [0.7, 2.7, 0.85], [0.9, 4.6, 0.7]]) {
    const leaf = new THREE.SphereGeometry(1, 6, 4);
    leaf.scale(0.2 * s, 0.03, 0.085 * s);
    leaf.translate(0.17 * s, 0, 0);
    leaf.rotateZ(0.42);
    leaf.rotateY(ang);
    leaf.translate(0, y, 0);
    addPart(leaf, 0x5b8c38);
  }
  // head: petals around centre, tilted up and toward +Z (camera side)
  const head = new THREE.Group();
  const NP = 9;
  for (let i = 0; i < NP; i++) {
    const a = (i / NP) * TAU;
    const petal = new THREE.SphereGeometry(1, 6, 4);
    petal.scale(0.15, 0.055, 0.02);
    petal.translate(0.19, 0, 0);
    petal.rotateZ(a);
    petal.rotateX(-0.95);
    petal.translate(0, 1.2, 0.02);
    addPart(petal, i % 2 ? 0xf6b62a : 0xf9c63f);
  }
  const centre = new THREE.SphereGeometry(0.155, 9, 6);
  centre.scale(1, 1, 0.42);
  centre.rotateX(-0.95);
  centre.translate(0, 1.235, 0.07);
  addPart(centre, 0x4a2b12);
  // back calyx
  const calyx = new THREE.SphereGeometry(0.16, 8, 5);
  calyx.scale(1, 1, 0.4);
  calyx.rotateX(-0.95);
  calyx.translate(0, 1.215, 0.0);
  addPart(calyx, 0x3f6e2c);

  let total = 0;
  for (const p of parts) total += p.g.attributes.position.count;
  const P = new Float32Array(total * 3), C = new Float32Array(total * 3), U = new Float32Array(total * 2);
  let o = 0;
  for (const p of parts) {
    const pa = p.g.attributes.position;
    for (let i = 0; i < pa.count; i++) {
      P[o * 3] = pa.getX(i); P[o * 3 + 1] = pa.getY(i); P[o * 3 + 2] = pa.getZ(i);
      C[o * 3] = p.c.r; C[o * 3 + 1] = p.c.g; C[o * 3 + 2] = p.c.b;
      U[o * 2] = 0; U[o * 2 + 1] = 0;
      o++;
    }
    p.g.dispose();
  }
  const flowerGeo = new THREE.BufferGeometry();
  flowerGeo.setAttribute('position', new THREE.BufferAttribute(P, 3));
  flowerGeo.setAttribute('color', new THREE.BufferAttribute(C, 3));
  flowerGeo.setAttribute('uv', new THREE.BufferAttribute(U, 2));
  flowerGeo.computeVertexNormals();
  const flowerMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.82, metalness: 0.0, side: THREE.DoubleSide });
  const COUNT = 150;
  const inst = new THREE.InstancedMesh(flowerGeo, flowerMat, COUNT);
  inst.castShadow = true;
  inst.receiveShadow = true;
  const rnd = mulberry32(7731);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), ps = new THREE.Vector3();
  let placed = 0, tries = 0;
  while (placed < COUNT && tries < 6000) {
    tries++;
    const x = RX + (rnd() * 2 - 1) * 46;
    const z = RZ + 14 - rnd() * 74;
    const d = pathDistance(x, z);
    if (d < 5.4 || d > 46) continue;
    if (sunflowerField(x, z) < 0.32) continue;
    if (x < RX - 22 && rnd() < 0.55) continue;
    const y = terrainHeight(x, z) - 0.03;
    const s = 1.35 + rnd() * 1.15;
    ps.set(x, y, z);
    q.setFromEuler(new THREE.Euler(0.08 * (rnd() - 0.5), -0.55 + (rnd() - 0.5) * 1.0, 0.1 * (rnd() - 0.5)));
    sc.set(s * (0.85 + rnd() * 0.3), s, s * (0.85 + rnd() * 0.3));
    m.compose(ps, q, sc);
    inst.setMatrixAt(placed, m);
    placed++;
  }
  inst.count = placed;
  inst.instanceMatrix.needsUpdate = true;
  inst.name = 'preview-sunflowers';
  scene.add(inst);
}

{
  // a few soft broadleaf trees to frame the stage
  const parts = [];
  const addPart = (geo, color) => parts.push({ g: geo.index ? geo.toNonIndexed() : geo, c: new THREE.Color(color) });
  const rnd = mulberry32(4242);
  const treeSpots = [];
  for (let i = 0; i < 7; i++) {
    const lz = RZ - 12 - rnd() * 52;
    const f = pathFrame(lz);
    const side = i % 2 === 0 ? -1 : 1;
    const lat = side * (15 + rnd() * 15);
    const p = pathOffsetPoint(lz, lat);
    if (sunflowerField(p.x, p.z) > 0.6) continue;
    treeSpots.push({ x: p.x, z: p.z, s: 2.5 + rnd() * 2.2, rot: rnd() * TAU });
  }
  for (const t of treeSpots) {
    const y = terrainHeight(t.x, t.z);
    const tr = new THREE.CylinderGeometry(0.13 * t.s, 0.2 * t.s, 1.7 * t.s, 7, 1);
    tr.translate(t.x, y + 0.85 * t.s, t.z);
    addPart(tr, 0x6b4a2c);
    const blobs = [
      [0, 2.5, 0, 1.35], [0.9, 2.15, 0.2, 1.0], [-0.85, 2.2, -0.25, 1.05], [0.1, 3.15, -0.15, 0.95], [-0.2, 2.1, 0.9, 0.9],
    ];
    for (let k = 0; k < blobs.length; k++) {
      const [bx, by, bz, br] = blobs[k];
      const s = new THREE.SphereGeometry(br * t.s, 9, 7);
      s.scale(1, 0.86, 1);
      if (k === 0 || k === 4) {
        s.rotateY(t.rot);
        const s2 = s; // rotate around tree origin: translate before rotate would be nicer; keep simple
        void s2;
      }
      s.translate(t.x + bx * t.s, y + by * t.s, t.z + bz * t.s);
      addPart(s, k % 2 ? 0x4e7a31 : 0x628a39);
    }
  }
  let total = 0;
  for (const p of parts) total += p.g.attributes.position.count;
  const P = new Float32Array(total * 3), C = new Float32Array(total * 3), U = new Float32Array(total * 2);
  let o = 0;
  for (const p of parts) {
    const pa = p.g.attributes.position;
    for (let i = 0; i < pa.count; i++) {
      P[o * 3] = pa.getX(i); P[o * 3 + 1] = pa.getY(i); P[o * 3 + 2] = pa.getZ(i);
      C[o * 3] = p.c.r; C[o * 3 + 1] = p.c.g; C[o * 3 + 2] = p.c.b;
      U[o * 2] = 0; U[o * 2 + 1] = 0;
      o++;
    }
    p.g.dispose();
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(P, 3));
  g.setAttribute('color', new THREE.BufferAttribute(C, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(U, 2));
  g.computeVertexNormals();
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92, metalness: 0.0 });
  const trees = new THREE.Mesh(g, mat);
  trees.castShadow = true;
  trees.receiveShadow = true;
  trees.name = 'preview-trees';
  scene.add(trees);
}

// ---------------------------------------------------------------------------
// Cyclist + cape
// ---------------------------------------------------------------------------
const cyclist = createCyclist(scene);

// ---------------------------------------------------------------------------
// Camera rig
// ---------------------------------------------------------------------------
const VIEWS = ['chase', 'three', 'side', 'rear34', 'front'];
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.085;
controls.minDistance = 1.8;
controls.maxDistance = 16;
controls.maxPolarAngle = Math.PI * 0.495;
controls.enablePan = false;
controls.enabled = false;

let view = params.get('view') || 'chase';
if (!VIEWS.includes(view)) view = 'chase';
let freeOrbit = view !== 'chase';

function riderFocus(out) {
  out.copy(ROOT_POS);
  out.y = rootStateY + 1.12;
  return out;
}

function applyView(name) {
  view = name;
  const p = new THREE.Vector3(RX, BASE_Y, RZ);
  const look = new THREE.Vector3();
  if (name === 'chase') {
    freeOrbit = false;
    controls.enabled = false;
    const cy = BASE_Y + 4.0;
    camera.position.set(RX - FWD.x * 7.8, cy, RZ - FWD.z * 7.8);
    look.set(RX + FWD.x * 4, BASE_Y + 1.15, RZ + FWD.z * 4);
    camera.lookAt(look);
  } else {
    freeOrbit = true;
    controls.enabled = true;
    controls.target.copy(p).add(new THREE.Vector3(0, 1.12, 0));
    if (name === 'three') {
      camera.position.set(RX + FWD.x * 3.2 + RIGHT.x * 3.1, BASE_Y + 2.0, RZ + FWD.z * 3.2 + RIGHT.z * 3.1);
      controls.target.set(RX + FWD.x * 0.2, BASE_Y + 1.12, RZ + FWD.z * 0.2);
    } else if (name === 'side') {
      camera.position.set(RX + RIGHT.x * 5.9 + FWD.x * 0.3, BASE_Y + 1.6, RZ + RIGHT.z * 5.9 + FWD.z * 0.3);
      controls.target.set(RX + FWD.x * 0.35, BASE_Y + 1.06, RZ + FWD.z * 0.35);
    } else if (name === 'rear34') {
      camera.position.set(RX - FWD.x * 4.3 + RIGHT.x * 2.6, BASE_Y + 2.55, RZ - FWD.z * 4.3 + RIGHT.z * 2.6);
      controls.target.set(RX - FWD.x * 0.5, BASE_Y + 1.1, RZ - FWD.z * 0.5);
    } else if (name === 'front') {
      camera.position.set(RX + FWD.x * 5.2 + RIGHT.x * 0.8, BASE_Y + 1.7, RZ + FWD.z * 5.2 + RIGHT.z * 0.8);
      controls.target.set(RX + FWD.x * 0.1, BASE_Y + 1.12, RZ + FWD.z * 0.1);
    }
    if (name === 'three' || name === 'side' || name === 'front') {
      // orbit around the rider centre
      controls.target.set(RX + FWD.x * 0.25, BASE_Y + 1.12, RZ + FWD.z * 0.25);
    }
    controls.update();
  }
  camera.lookAt(name === 'chase' ? look : controls.target);
}

// ---------------------------------------------------------------------------
// Simulation states
// ---------------------------------------------------------------------------
const STATE_NAMES = ['idle', 'ride', 'boost', 'turn', 'brake', 'hop'];
const speedParam = params.get('speed');
const RIDE_SPEED = speedParam !== null && Number.isFinite(+speedParam) ? +speedParam : 10;
let stateName = params.get('state') || 'ride';
if (!STATE_NAMES.includes(stateName)) stateName = 'ride';
const sim = {
  pedal: Math.PI / 2,
  speed: 0,
  steer: 0,
  roll: 0,
  boosting: false,
  braking: false,
  grounded: true,
  airPitch: 0,
  hop: 0,
};
let rootStateY = BASE_Y;

function setState(name) {
  if (!STATE_NAMES.includes(name)) return;
  stateName = name;
  if (name === 'idle') {
    sim.pedal = Math.PI / 2;
  }
}

function stepSim(dt, elapsed) {
  const cadence = (v) => v / (0.36 * 3.3);
  sim.boosting = false;
  sim.braking = false;
  sim.grounded = true;
  sim.airPitch = 0;
  sim.hop = 0;
  sim.steer = 0;
  sim.roll = 0;
  switch (stateName) {
    case 'idle':
      sim.speed = 0;
      sim.pedal = Math.PI / 2;
      break;
    case 'ride':
      sim.speed = RIDE_SPEED;
      sim.pedal += cadence(RIDE_SPEED) * dt;
      break;
    case 'boost':
      sim.speed = 17;
      sim.boosting = true;
      sim.steer = 0.04;
      sim.roll = 0.03;
      sim.pedal += cadence(17) * dt;
      break;
    case 'turn':
      sim.speed = 9;
      sim.steer = 0.72;
      sim.roll = 0.36;
      sim.pedal += cadence(9) * dt;
      break;
    case 'brake':
      sim.speed = 5.2;
      sim.braking = true;
      // let the cranks settle level; keep the pedal angle frozen
      break;
    case 'hop': {
      sim.speed = 9.5;
      sim.grounded = false;
      sim.hop = 0.62 + 0.13 * Math.sin(elapsed * 2.4);
      sim.airPitch = 0.13 + 0.05 * Math.sin(elapsed * 2.4 + 0.6);
      sim.pedal += cadence(9.5) * dt;
      break;
    }
  }
  const y = BASE_Y + sim.hop;
  rootStateY = y;
  // small idle sway in the yaw to keep the idle scene alive
  const yaw = BASE_YAW + (stateName === 'idle' ? 0.012 * Math.sin(elapsed * 0.7) : 0);
  const state = {
    x: RX,
    y,
    z: RZ,
    yaw,
    slope: BASE_SLOPE,
    roll: sim.roll,
    speed: sim.speed,
    steer: sim.steer,
    pedal: sim.pedal,
    grounded: sim.grounded,
    boosting: sim.boosting,
    braking: sim.braking,
    airPitch: sim.airPitch,
  };
  cyclist.update(state, dt, elapsed);
  return state;
}

// ---------------------------------------------------------------------------
// UI
// ---------------------------------------------------------------------------
const uiRoot = $('ui');
if (params.get('ui') === '0') uiRoot.style.display = 'none';
function refreshUI() {
  const s = $('ui-state'), v = $('ui-view');
  if (s) s.textContent = stateName;
  if (v) v.textContent = view + (freeOrbit && view !== 'chase' ? ' · drag to orbit' : '');
}

window.addEventListener('keydown', (e) => {
  if (e.key >= '1' && e.key <= '6') {
    setState(STATE_NAMES[+e.key - 1]);
    refreshUI();
  } else if (e.key === 'v' || e.key === 'V') {
    applyView(VIEWS[(VIEWS.indexOf(view) + 1) % VIEWS.length]);
    refreshUI();
  } else if (e.key === 'c' || e.key === 'C') {
    applyView(freeOrbit || view !== 'chase' ? 'chase' : 'three');
    refreshUI();
  } else if (e.key === 'h' || e.key === 'H') {
    uiRoot.style.display = uiRoot.style.display === 'none' ? '' : 'none';
  } else if (e.key === 'r' || e.key === 'R') {
    cyclist.resetCape();
  }
});

// ---------------------------------------------------------------------------
// Stats for scripts/shot.mjs and debugging
// ---------------------------------------------------------------------------
function countTris(obj) {
  let tris = 0;
  obj.traverse((o) => {
    if (o.isMesh && o.geometry) {
      const g = o.geometry;
      const n = g.index ? g.index.count : g.attributes.position ? g.attributes.position.count : 0;
      tris += (n / 3) * (o.isInstancedMesh ? o.count : 1);
    }
  });
  return tris;
}
const riderTris = () => countTris(cyclist.root) + countTris(cyclist.cape.group);

const elapsedParam = params.get('elapsed');
const startElapsed = elapsedParam !== null && Number.isFinite(+elapsedParam) ? +elapsedParam : 0.6;
let elapsed = startElapsed;
let lastNow = performance.now();
let frames = 0, fpsT = 0, fps = 0;

applyView(view);
refreshUI();

window.__RIDER__ = {
  cyclist,
  scene,
  camera,
  renderer,
  setState: (n) => { setState(n); refreshUI(); },
  setView: (n) => { applyView(n); refreshUI(); },
  getState: () => stateName,
  getView: () => view,
  resetCape: () => cyclist.resetCape(),
  stats: () => ({
    state: stateName,
    view,
    riderTris: riderTris(),
    sceneTris: countTris(scene),
    drawCalls: renderer.info.render.calls,
    triangles: renderer.info.render.triangles,
    fps: Math.round(fps),
    capeBounds: cyclist.cape.getBounds(),
  }),
};
window.__SUNWARD__ = { stats: () => window.__RIDER__.stats() };

// initial warm-up: advance the sim a little so the cape is already flowing
{
  const target = startElapsed;
  const step = 1 / 60;
  let t = 0;
  while (t < target) {
    stepSim(Math.min(step, target - t), t);
    t += step;
  }
  elapsed = target;
  rootStateY = BASE_Y + sim.hop;
}

function frame(now) {
  const dt = Math.min((now - lastNow) / 1000, 0.05);
  lastNow = now;
  elapsed += dt;
  stepSim(Math.max(dt, 1 / 240), elapsed);

  if (view === 'chase') {
    // follow camera (camera rides behind the rider, looking 4 m ahead)
    const cy = rootStateY + 4.0;
    const targetPos = _camPos.set(RX - FWD.x * 7.8, cy, RZ - FWD.z * 7.8);
    camera.position.lerp(targetPos, 1 - Math.exp(-8 * Math.max(dt, 1 / 240)));
    _look.set(RX + FWD.x * 4, rootStateY + 1.15, RZ + FWD.z * 4);
    camera.lookAt(_look);
  } else {
    controls.update();
  }

  renderer.render(scene, camera);

  frames++;
  fpsT += dt;
  if (fpsT > 0.5) { fps = frames / fpsT; frames = 0; fpsT = 0; }
  requestAnimationFrame(frame);
}
const _camPos = new THREE.Vector3();
const _look = new THREE.Vector3();

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// snap chase camera before first frame
if (view === 'chase') {
  camera.position.set(RX - FWD.x * 7.8, BASE_Y + 4.0, RZ - FWD.z * 7.8);
  camera.lookAt(RX + FWD.x * 4, BASE_Y + 1.15, RZ + FWD.z * 4);
}
requestAnimationFrame((t) => { lastNow = t; frame(t); });
