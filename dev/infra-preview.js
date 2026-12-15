// Standalone visual preview for the infra modules:
// power lines, sunpetal collectibles, ambient life & landmarks.
// Preview-only scaffolding (terrain, path, sunflowers, sky, rider proxy) so the
// real game's look can be approximated before integration.

import * as THREE from 'three';
import {
  pathX, pathY, pathFrame, pathOffsetPoint, terrainHeight, terrainNormal,
  sunflowerField, pathDistance, treeMask, SUN_DIR, TAU,
} from '../src/core/world.js';
import { THEME } from '../src/core/theme.js';
import { fbm2, hash2, clamp, lerp, smoothstep } from '../src/core/noise.js';

const params = new URLSearchParams(location.search);
const qParam = clamp(+(params.get('q') ?? 2), 0, 2);
const badge = document.getElementById('badge');
const errEl = document.getElementById('err');
function showErr(msg) {
  errEl.style.display = 'block';
  errEl.textContent = String(msg);
}
window.addEventListener('error', (e) => showErr(e.message));
window.addEventListener('unhandledrejection', (e) => showErr(e.reason?.message || e.reason));

// ---------------------------------------------------------------------------
// Renderer / scene / camera
// ---------------------------------------------------------------------------
const canvas = document.getElementById('scene');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', stencil: false });
renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));
renderer.setSize(innerWidth, innerHeight, false);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.NoToneMapping;
renderer.info.autoReset = false;

const scene = new THREE.Scene();
scene.fog = new THREE.Fog(THEME.fogColor, THEME.fogNear, THEME.fogFar);

const camera = new THREE.PerspectiveCamera(53, innerWidth / innerHeight, 0.12, 9000);
camera.position.set(8.8, 14.7, 9.2);

// ---------------------------------------------------------------------------
// Sky dome (preview approximation of the real volumetric sky)
// ---------------------------------------------------------------------------
const sunDir = new THREE.Vector3(SUN_DIR.x, SUN_DIR.y, SUN_DIR.z).normalize();
const skyMat = new THREE.ShaderMaterial({
  side: THREE.BackSide,
  depthWrite: false,
  fog: false,
  uniforms: {
    uSunDir: { value: sunDir },
    uTime: { value: 0 },
  },
  vertexShader: /* glsl */ `
    varying vec3 vDir;
    void main() {
      vDir = position;
      vec4 wp = modelMatrix * vec4(position, 1.0);
      gl_Position = projectionMatrix * viewMatrix * wp;
    }
  `,
  fragmentShader: /* glsl */ `
    precision highp float;
    varying vec3 vDir;
    uniform vec3 uSunDir;
    uniform float uTime;
    float hash21(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }
    float noise21(vec2 p) {
      vec2 i = floor(p), f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      float a = hash21(i), b = hash21(i + vec2(1.0, 0.0)), c = hash21(i + vec2(0.0, 1.0)), d = hash21(i + vec2(1.0, 1.0));
      return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
    }
    float fbm(vec2 p) {
      float s = 0.0, a = 0.5;
      for (int i = 0; i < 5; i++) { s += a * noise21(p); p = p * 2.03 + vec2(13.7, -7.1); a *= 0.5; }
      return s;
    }
    void main() {
      vec3 dir = normalize(vDir);
      float h = dir.y;
      vec3 zen = vec3(0.020, 0.10, 0.36);
      vec3 mid = vec3(0.09, 0.27, 0.58);
      vec3 hor = vec3(0.62, 0.42, 0.24);
      vec3 col = mix(hor, mid, smoothstep(-0.02, 0.22, h));
      col = mix(col, zen, smoothstep(0.12, 0.72, h));
      float sd = max(dot(dir, normalize(uSunDir)), 0.0);
      // Warm scattering around the low sun.
      col += vec3(0.9, 0.42, 0.16) * pow(sd, 5.0) * 0.16;
      col += vec3(0.95, 0.68, 0.36) * pow(sd, 44.0) * 0.34;
      col += vec3(1.0, 0.86, 0.62) * pow(sd, 400.0) * 1.1;
      col += vec3(1.2, 1.05, 0.8) * smoothstep(0.9994, 0.9999, sd) * 3.0;
      // Luminous cumulus band.
      if (h > 0.012) {
        vec2 uv = dir.xz / (h + 0.16);
        uv = uv * 0.52 + vec2(uTime * 0.0035, 0.0);
        float base = fbm(uv + 0.8 * fbm(uv * 0.62 + 3.1));
        float cover = smoothstep(0.47, 0.76, base + 0.13);
        float shade = fbm(uv * 1.9 + vec2(7.0, 2.0));
        vec3 lit = vec3(0.78, 0.64, 0.48);
        vec3 dark = vec3(0.28, 0.32, 0.44);
        vec3 cc = mix(dark, lit, smoothstep(0.28, 0.72, shade + pow(sd, 3.0) * 0.45));
        cc += vec3(1.0, 0.62, 0.28) * pow(sd, 5.0) * 0.30;
        cover *= smoothstep(0.012, 0.13, h);
        col = mix(col, cc, cover * 0.85);
      }
      col = mix(col, hor * 0.9, smoothstep(0.0, -0.1, h));
      gl_FragColor = vec4(col, 1.0);
    }
  `,
});
const sky = new THREE.Mesh(new THREE.SphereGeometry(4200, 40, 24), skyMat);
sky.frustumCulled = false;
sky.renderOrder = -20;
scene.add(sky);

// ---------------------------------------------------------------------------
// Distant hazy ridges (preview stand-in for mountains.js)
// ---------------------------------------------------------------------------
function makeRidge(radius, baseH, amp, seed, color, order) {
  const segs = 220;
  const pos = [];
  const idx = [];
  for (let i = 0; i <= segs; i++) {
    const a = (i / segs) * TAU;
    const x = Math.cos(a), z = Math.sin(a);
    const n = fbm2(x * 2.1 + seed, z * 2.1 - seed, 4, seed * 17);
    const n2 = fbm2(x * 6.3 + seed * 2, z * 6.3 + seed, 3, seed * 31);
    const h = baseH + amp * (0.55 + 0.5 * n + 0.18 * n2);
    pos.push(x * radius, -40, z * radius);
    pos.push(x * radius, h, z * radius);
  }
  for (let i = 0; i < segs; i++) {
    const a = i * 2, b = a + 1, c = a + 2, d = a + 3;
    idx.push(a, c, b, b, c, d);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  const m = new THREE.MeshBasicMaterial({ color, fog: false, side: THREE.DoubleSide, depthWrite: true });
  const mesh = new THREE.Mesh(g, m);
  mesh.renderOrder = order;
  mesh.frustumCulled = false;
  return mesh;
}
const ridgeFar = makeRidge(2600, 120, 200, 3, 0xb9b3c8, -15);
const ridgeMid = makeRidge(1700, 55, 135, 8, 0x8fa0c2, -12);
const ridgeNear = makeRidge(1150, 18, 80, 13, 0x7d94ac, -9);
scene.add(ridgeFar, ridgeMid, ridgeNear);

// ---------------------------------------------------------------------------
// Terrain (preview-only coarse mesh using world.js heights)
// ---------------------------------------------------------------------------
const T_X0 = -150, T_X1 = 140, T_Z0 = -340, T_Z1 = 36, T_STEP = 4;
function buildTerrain() {
  const nx = Math.round((T_X1 - T_X0) / T_STEP) + 1;
  const nz = Math.round((T_Z1 - T_Z0) / T_STEP) + 1;
  const pos = new Float32Array(nx * nz * 3);
  const col = new Float32Array(nx * nz * 3);
  const idx = new Uint32Array((nx - 1) * (nz - 1) * 6);
  const c = new THREE.Color();
  let p = 0, ci = 0;
  for (let j = 0; j < nz; j++) {
    const z = T_Z0 + j * T_STEP;
    for (let i = 0; i < nx; i++) {
      const x = T_X0 + i * T_STEP;
      const h = terrainHeight(x, z);
      pos[p++] = x; pos[p++] = h; pos[p++] = z;
      const sf = sunflowerField(x, z);
      const d = pathDistance(x, z);
      const n = fbm2(x * 0.055 + 3, z * 0.055 - 2, 3, 5);
      const n2 = fbm2(x * 0.017 + 7, z * 0.017 - 3, 2, 9);
      let r = 0.34 + 0.10 * n + 0.07 * n2;
      let g = 0.46 + 0.11 * n + 0.06 * n2;
      let b = 0.14 + 0.04 * n;
      const gold = smoothstep(0.22, 0.8, sf) * 0.62;
      r = lerp(r, 0.64 + 0.08 * n, gold);
      g = lerp(g, 0.53 + 0.07 * n, gold);
      b = lerp(b, 0.16, gold);
      // darken hollows slightly for depth
      const shade = clamp(0.86 + (h - 8) * 0.025, 0.78, 1.08);
      const dirt = (1 - smoothstep(2.2, 6.8, d)) * 0.8;
      r = lerp(r, 0.58, dirt); g = lerp(g, 0.44, dirt); b = lerp(b, 0.26, dirt);
      c.setRGB(r * shade, g * shade, b * shade, THREE.SRGBColorSpace);
      col[ci++] = c.r; col[ci++] = c.g; col[ci++] = c.b;
    }
  }
  let k = 0;
  for (let j = 0; j < nz - 1; j++) {
    for (let i = 0; i < nx - 1; i++) {
      const a = j * nx + i, b = a + 1, d = a + nx, e = d + 1;
      idx[k++] = a; idx[k++] = d; idx[k++] = b;
      idx[k++] = b; idx[k++] = d; idx[k++] = e;
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.setIndex(new THREE.BufferAttribute(idx, 1));
  g.computeVertexNormals();
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.96, metalness: 0 });
  const mesh = new THREE.Mesh(g, m);
  mesh.receiveShadow = true;
  mesh.castShadow = false;
  mesh.name = 'preview-terrain';
  return mesh;
}
scene.add(buildTerrain());

// ---------------------------------------------------------------------------
// Path ribbon (simple version of pathRibbon.js)
// ---------------------------------------------------------------------------
function buildPathRibbon() {
  const zs = [];
  for (let z = T_Z1; z >= T_Z0; z -= 2) zs.push(z);
  const across = 7;
  const halfW = 2.75;
  const pos = [], col = [], idx = [];
  const c = new THREE.Color();
  zs.forEach((z, zi) => {
    const f = pathFrame(z);
    for (let a = 0; a < across; a++) {
      const u = a / (across - 1);
      const lat = (u * 2 - 1) * halfW;
      const x = f.x + f.rightX * lat;
      const zz = z + f.rightZ * lat;
      const h = terrainHeight(x, zz) + 0.085;
      pos.push(x, h, zz);
      const n = fbm2(x * 0.35 + 9, zz * 0.35, 2, 77);
      const rut = Math.exp(-Math.pow((Math.abs(lat) - 0.75) / 0.55, 2)) * 0.22;
      const edge = smoothstep(1.9, 2.75, Math.abs(lat));
      let r = 0.66 + 0.06 * n - rut, g = 0.52 + 0.05 * n - rut, b = 0.32 + 0.04 * n - rut * 0.8;
      r = lerp(r, 0.5, edge * 0.6); g = lerp(g, 0.46, edge * 0.6); b = lerp(b, 0.24, edge * 0.6);
      c.setRGB(r, g, b, THREE.SRGBColorSpace);
      col.push(c.r, c.g, c.b);
    }
    if (zi > 0) {
      const base = (zi - 1) * across;
      for (let a = 0; a < across - 1; a++) {
        const p0 = base + a, p1 = p0 + 1, p2 = p0 + across, p3 = p2 + 1;
        idx.push(p0, p2, p1, p1, p2, p3);
      }
    }
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  const m = new THREE.MeshStandardMaterial({
    vertexColors: true, roughness: 0.95, metalness: 0,
    polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
  });
  const mesh = new THREE.Mesh(g, m);
  mesh.receiveShadow = true;
  mesh.name = 'preview-path';
  return mesh;
}
scene.add(buildPathRibbon());

// ---------------------------------------------------------------------------
// Preview sunflowers so fields & pickups read against something real.
// ---------------------------------------------------------------------------
function buildSunflowers() {
  // Local-space flower (head faces +Z, stem up).
  const pos = [], nor = [], col = [], idx = [];
  const c = new THREE.Color();
  const push = (x, y, z, nx, ny, nz, r, g, b) => {
    pos.push(x, y, z); nor.push(nx, ny, nz); col.push(r, g, b);
    return pos.length / 3 - 1;
  };
  const quad = (a, b, c2, d, nx, ny, nz, color) => {
    const base = pos.length / 3;
    for (const pt of [a, b, c2, d]) push(pt[0], pt[1], pt[2], nx, ny, nz, color[0], color[1], color[2]);
    idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
  };
  const stemA = [0.28, 0.42, 0.12], stemB = [0.36, 0.52, 0.16];
  // crossed stem quads
  quad([-0.045, 0, 0], [0.045, 0, 0], [0.03, 1.85, 0], [-0.03, 1.85, 0], 0, 0, 1, stemA);
  quad([0, 0, -0.045], [0, 0, 0.045], [0, 1.85, 0.03], [0, 1.85, -0.03], 1, 0, 0, stemB);
  // leaves
  quad([0.02, 0.65, 0], [0.42, 0.82, 0.12], [0.46, 0.9, 0.16], [0.05, 0.82, 0.02], 0, 0.4, 1, [0.34, 0.5, 0.16]);
  quad([-0.02, 0.95, 0], [-0.36, 1.08, 0.1], [-0.4, 1.16, 0.14], [-0.05, 1.1, 0.02], 0, 0.4, 1, [0.3, 0.46, 0.14]);
  // petals: 11 golden triangles fanning around center at (0, 1.86, 0.02)
  const cy = 1.86;
  const petalCol = [1.0, 0.74, 0.16];
  const petalCol2 = [1.0, 0.62, 0.1];
  for (let i = 0; i < 11; i++) {
    const a = (i / 11) * Math.PI * 2;
    const a0 = a - 0.24, a1 = a + 0.24;
    const rIn = 0.19, rOut = 0.47 + (i % 2) * 0.05;
    const pts = [
      [Math.cos(a0) * rIn, cy + Math.sin(a0) * rIn, 0.03],
      [Math.cos(a) * rOut, cy + Math.sin(a) * rOut + 0.02, 0.06],
      [Math.cos(a1) * rIn, cy + Math.sin(a1) * rIn, 0.03],
    ];
    const base = pos.length / 3;
    for (const pt of pts) push(pt[0], pt[1], pt[2], 0, 0, 1, (i % 2 ? petalCol : petalCol2)[0], (i % 2 ? petalCol : petalCol2)[1], (i % 2 ? petalCol : petalCol2)[2]);
    idx.push(base, base + 1, base + 2);
  }
  // seed disc
  const seedN = 10;
  for (let i = 0; i < seedN; i++) {
    const a0 = (i / seedN) * TAU, a1 = ((i + 1) / seedN) * TAU;
    const base = pos.length / 3;
    push(0, cy, 0.075, 0, 0, 1, 0.3, 0.16, 0.07);
    push(Math.cos(a0) * 0.2, cy + Math.sin(a0) * 0.2, 0.06, 0, 0, 1, 0.24, 0.12, 0.05);
    push(Math.cos(a1) * 0.2, cy + Math.sin(a1) * 0.2, 0.06, 0, 0, 1, 0.24, 0.12, 0.05);
    idx.push(base, base + 1, base + 2);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();

  const list = [];
  for (let z = 24; z > -336; z -= 4.2) {
    for (let x = -130; x < 122; x += 4.2) {
      const sf = sunflowerField(x, z);
      if (sf < 0.36) continue;
      const d = pathDistance(x, z);
      if (d < 5.4) continue;
      const jx = x + (hash2(x * 7 | 0, z * 3 | 0, 5) - 0.5) * 3.4;
      const jz = z + (hash2(x * 3 | 0, z * 7 | 0, 8) - 0.5) * 3.4;
      const h = hash2(jx * 11 | 0, jz * 5 | 0, 21);
      if (h > 0.34 + sf * 0.55) continue;
      if (pathDistance(jx, jz) < 5.2) continue;
      // keep the road edges open and a clearing around tower bases
      const y = terrainHeight(jx, jz);
      list.push({ x: jx, y, z: jz, s: 0.82 + h * 0.75, yaw: hash2(jx * 3 | 0, jz * 3 | 0, 3) * TAU });
      if (list.length > 1500) break;
    }
    if (list.length > 1500) break;
  }
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.82, metalness: 0, side: THREE.DoubleSide });
  const mesh = new THREE.InstancedMesh(geo, mat, list.length);
  mesh.name = 'preview-sunflowers';
  mesh.castShadow = true;
  mesh.receiveShadow = false;
  mesh.frustumCulled = false;
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const q2 = new THREE.Quaternion();
  const src = new THREE.Vector3(0, 0, 1);
  const nrm = new THREE.Vector3();
  const p = new THREE.Vector3();
  const s = new THREE.Vector3();
  const yAxis = new THREE.Vector3(0, 1, 0);
  list.forEach((f, i) => {
    // Head faces back toward +Z and up/sun-side, with a little randomness.
    const hx = hash2(i, 7, 33), hz = hash2(i, 13, 37);
    nrm.set(0.26 + (hx - 0.5) * 0.5, 0.42 + (hz - 0.5) * 0.35, 0.86).normalize();
    q.setFromUnitVectors(src, nrm);
    q2.setFromAxisAngle(yAxis, (hz - 0.5) * 0.9);
    q.premultiply(q2);
    p.set(f.x, f.y - 0.06, f.z);
    s.set(f.s * 1.05, f.s, f.s * 1.05);
    m.compose(p, q, s);
    mesh.setMatrixAt(i, m);
  });
  mesh.instanceMatrix.needsUpdate = true;
  return mesh;
}
scene.add(buildSunflowers());

// ---------------------------------------------------------------------------
// Lights (mirror THEME; lead owns the real lighting)
// ---------------------------------------------------------------------------
const hemi = new THREE.HemisphereLight(THEME.hemiSkyColor, THEME.hemiGroundColor, THEME.hemiIntensity);
scene.add(hemi);
const ambient = new THREE.AmbientLight(THEME.ambientColor, THEME.ambientIntensity);
scene.add(ambient);

const sun = new THREE.DirectionalLight(THEME.sunColor, THEME.sunIntensity);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.left = -62;
sun.shadow.camera.right = 62;
sun.shadow.camera.top = 62;
sun.shadow.camera.bottom = -62;
sun.shadow.camera.near = 1;
sun.shadow.camera.far = 260;
sun.shadow.bias = -0.00035;
sun.shadow.normalBias = 0.5;
scene.add(sun);
scene.add(sun.target);
const shadowFocus = new THREE.Vector3(12, 8, -26);

function updateSun(focus) {
  shadowFocus.lerp(focus, 0.15);
  sun.target.position.copy(shadowFocus);
  sun.position.copy(shadowFocus).addScaledVector(sunDir, 120);
  sun.target.updateMatrixWorld();
}
updateSun(shadowFocus);

// ---------------------------------------------------------------------------
// Rider proxy (rough silhouette for scale; the real rider belongs to `rider`)
// ---------------------------------------------------------------------------
function buildRiderProxy() {
  const g = new THREE.Group();
  g.name = 'preview-rider';
  const mat = (color, rough = 0.7) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0.1 });
  const teal = mat(0x1f6f6a, 0.45), dark = mat(0x27221e, 0.7), cream = mat(0xf0e2c4, 0.8), straw = mat(0xd9b25f, 0.85), red = mat(0xb52f27, 0.8), skin = mat(0xdba37a, 0.8);
  const wheelGeo = new THREE.TorusGeometry(0.36, 0.042, 6, 16);
  for (const z of [-0.58, 0.58]) {
    const w = new THREE.Mesh(wheelGeo, dark);
    w.position.set(0, 0.37, z);
    w.rotation.y = Math.PI / 2;
    w.castShadow = true;
    g.add(w);
  }
  const frame = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.1, 1.15), teal);
  frame.position.set(0, 0.68, 0); frame.rotation.x = 0.06; frame.castShadow = true; g.add(frame);
  const seatPost = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.36, 0.06), teal);
  seatPost.position.set(0, 0.84, 0.3); seatPost.castShadow = true; g.add(seatPost);
  const bars = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.05, 0.05), teal);
  bars.position.set(0, 1.0, -0.52); bars.castShadow = true; g.add(bars);
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.21, 0.48, 4, 8), cream);
  torso.position.set(0, 1.32, 0.08); torso.rotation.x = -0.32; torso.castShadow = true; g.add(torso);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.155, 10, 8), skin);
  head.position.set(0, 1.72, -0.06); head.castShadow = true; g.add(head);
  const hat = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.2, 12), straw);
  hat.position.set(0, 1.92, -0.06); hat.castShadow = true; g.add(hat);
  const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.44, 0.035, 16), straw);
  brim.position.set(0, 1.81, -0.06); brim.castShadow = true; g.add(brim);
  const cape = new THREE.Mesh(new THREE.PlaneGeometry(0.52, 0.95, 1, 3), new THREE.MeshStandardMaterial({ color: 0xb52f27, roughness: 0.85, side: THREE.DoubleSide }));
  cape.position.set(0, 1.22, 0.42); cape.rotation.x = -0.55; cape.castShadow = true; g.add(cape);
  return g;
}
const riderProxy = buildRiderProxy();
scene.add(riderProxy);

// ---------------------------------------------------------------------------
// Player state + camera views
// ---------------------------------------------------------------------------
const player = {
  x: pathX(0), y: pathY(0), z: 0, yaw: pathFrame(0).yaw,
  speed: 0, boost: 1, boosting: false, onPath: true, grounded: true, steer: 0, boostVis: 0,
};
function setPlayerAt(z, moving = false) {
  const f = pathFrame(z);
  player.x = f.x; player.z = z;
  player.y = moving ? terrainHeight(f.x, z) : pathY(z);
  player.yaw = f.yaw;
}

let viewName = params.get('view') || 'title';
let freeCam = null;
if (params.get('cam') && params.get('target')) {
  const c = params.get('cam').split(',').map(Number);
  const t = params.get('target').split(',').map(Number);
  freeCam = { cam: new THREE.Vector3(c[0], c[1], c[2]), target: new THREE.Vector3(t[0], t[1], t[2]), fov: +(params.get('fov') || 55) };
  viewName = 'free';
}
let autoSpeed = +(params.get('auto') || 0);
let autoBoost = params.get('boost') === '1';
let elapsed = 0;
let collected = 0;
let lastCollectTime = -10;

const tmpFwd = new THREE.Vector3();
const tmpRight = new THREE.Vector3();
const camTarget = new THREE.Vector3();

function applyCamera(dt) {
  const fwdX = -Math.sin(player.yaw), fwdZ = -Math.cos(player.yaw);
  const rgtX = Math.cos(player.yaw), rgtZ = -Math.sin(player.yaw);
  if (viewName === 'free' && freeCam) {
    camera.position.copy(freeCam.cam);
    camera.lookAt(freeCam.target);
    if (camera.fov !== freeCam.fov) { camera.fov = freeCam.fov; camera.updateProjectionMatrix(); }
    return;
  }
  if (viewName === 'title') {
    // Mirrors src/game/camera.js title orbit (behind-left, slow drift, FOV 53).
    const t = elapsed;
    const orbit = -0.2 + 0.1 * Math.sin(t * 0.085);
    const baseYaw = player.yaw + orbit;
    const elev = 0.205 + 0.025 * Math.sin(t * 0.11);
    const dist = 9.2 + 0.55 * Math.sin(t * 0.06);
    const bx = Math.sin(baseYaw), bz = Math.cos(baseYaw);
    const ce = Math.cos(elev), se = Math.sin(elev);
    camera.position.set(
      player.x + bx * dist * ce + rgtX * 0.25,
      player.y + 1.85 + dist * se,
      player.z + bz * dist * ce + rgtZ * 0.25
    );
    camTarget.set(
      player.x + fwdX * 5.6 - rgtX * 1.35,
      player.y + 1.55 + 0.12 * Math.sin(t * 0.13),
      player.z + fwdZ * 5.6 - rgtZ * 1.35
    );
    camera.lookAt(camTarget);
    if (camera.fov !== 53) { camera.fov = 53; camera.updateProjectionMatrix(); }
    return;
  }
  // chase (also used for auto-ride / boost)
  camera.position.set(
    player.x - fwdX * 8.2 + rgtX * 0.55,
    player.y + 4.2,
    player.z - fwdZ * 8.2 + rgtZ * 0.55
  );
  camTarget.set(player.x + fwdX * 11 + rgtX * 0.6, player.y + 1.35, player.z + fwdZ * 11 + rgtZ * 0.6);
  camera.lookAt(camTarget);
  if (camera.fov !== 57) { camera.fov = 57; camera.updateProjectionMatrix(); }
}

// ---------------------------------------------------------------------------
// Load infra modules + optional post-processing
// ---------------------------------------------------------------------------
const modules = {};
async function loadModule(name, loader) {
  try {
    modules[name] = await loader();
  } catch (e) {
    console.warn(`[infra-preview] module "${name}" not available:`, e.message);
  }
}
await Promise.all([
  loadModule('powerlines', () => import('../src/world/powerlines.js')),
  loadModule('collectibles', () => import('../src/world/collectibles.js')),
  loadModule('ambient', () => import('../src/world/ambient.js')),
  loadModule('landmarks', () => import('../src/world/landmarks.js')),
]);

let post = null;
try {
  const postMod = await import('../src/render/post.js');
  post = postMod.createPost(renderer, scene, camera);
  post.setQuality(qParam);
} catch (e) {
  console.warn('[infra-preview] post pipeline unavailable, using plain renderer:', e.message);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = THEME.exposure;
}

const powerlines = modules.powerlines?.createPowerLines(scene) || null;
const collectibles = modules.collectibles?.createCollectibles(scene) || null;
const ambientFx = modules.ambient?.createAmbient(scene) || null;
const landmarks = modules.landmarks?.createLandmarks(scene) || null;
powerlines?.setQuality(qParam);
collectibles?.setQuality(qParam);
ambientFx?.setQuality(qParam);
landmarks?.setQuality(qParam);

const onCollect = (payload) => {
  collected++;
  lastCollectTime = elapsed;
  if (ambientFx && payload?.position) ambientFx.burst(payload.position);
};

// Initial player placement.
const zStart = +(params.get('z') ?? 0);
setPlayerAt(zStart);
riderProxy.position.set(player.x, player.y, player.z);
riderProxy.rotation.y = player.yaw;

// ---------------------------------------------------------------------------
// Main loop
// ---------------------------------------------------------------------------
let lastNow = performance.now();
let fpsAvg = 60;
let frameCount = 0;
let statTimer = 0;
let statSnapshot = { drawCalls: 0, triangles: 0, fps: 60 };

function step(dt) {
  elapsed += dt;
  // Player motion (auto-ride follows the path centreline).
  if (autoSpeed > 0) {
    const boostOn = autoBoost && (Math.sin(elapsed * 0.9) > -0.4);
    const target = viewName === 'title' ? 7.4 : autoSpeed * (boostOn ? 1.5 : 1);
    player.speed += (target - player.speed) * (1 - Math.exp(-2.2 * dt));
    const z = player.z - player.speed * dt;
    setPlayerAt(z, true);
    player.boosting = boostOn && player.speed > 3;
    player.boost = boostOn ? 0.7 : 0.4;
    player.onPath = true;
    player.grounded = true;
  } else {
    player.speed = 0;
    player.boosting = false;
    player.onPath = pathDistance(player.x, player.z) < 3.2;
  }
  player.boostVis = player.boosting ? 1 : 0;

  // Modules.
  powerlines?.update(player.z, elapsed, dt);
  collectibles?.update(dt, elapsed, player, onCollect);
  ambientFx?.update(dt, elapsed, player, camera, player);
  landmarks?.update(dt, elapsed, player);

  // Rider proxy.
  riderProxy.position.set(player.x, player.y, player.z);
  riderProxy.rotation.y = player.yaw;
  riderProxy.rotation.z = Math.sin(elapsed * 6.0) * 0.02 * (player.speed > 1 ? 1 : 0);

  // Camera.
  applyCamera(dt);
  sky.position.copy(camera.position);
  ridgeFar.position.set(camera.position.x, 0, camera.position.z);
  ridgeMid.position.set(camera.position.x, 0, camera.position.z);
  ridgeNear.position.set(camera.position.x, 0, camera.position.z);
  skyMat.uniforms.uTime.value = elapsed;

  // Sun shadow region follows the rider / view focus.
  const fwdX = -Math.sin(player.yaw), fwdZ = -Math.cos(player.yaw);
  const focus = viewName === 'free' && freeCam
    ? new THREE.Vector3().copy(camera.position).add(freeCam.target).multiplyScalar(0.5)
    : new THREE.Vector3(player.x + fwdX * 26, player.y, player.z + fwdZ * 26);
  focus.y = pathY(player.z);
  updateSun(focus);
}

function frame(now) {
  requestAnimationFrame(frame);
  const dtRaw = (now - lastNow) / 1000;
  lastNow = now;
  const dt = Math.min(0.05, Math.max(0.001, dtRaw));
  if (dtRaw > 0.002 && dtRaw < 0.5) fpsAvg = fpsAvg * 0.92 + (1 / dtRaw) * 0.08;

  renderer.info.reset();
  step(dt);
  if (post) post.render(dt, elapsed);
  else renderer.render(scene, camera);

  frameCount++;
  statTimer += dt;
  if (statTimer > 0.25) {
    statTimer = 0;
    statSnapshot.drawCalls = renderer.info.render.calls;
    statSnapshot.triangles = renderer.info.render.triangles;
    statSnapshot.fps = Math.round(fpsAvg);
    updateBadge();
  }
}

function updateBadge() {
  if (params.get('hud') === '0') { badge.style.display = 'none'; return; }
  badge.innerHTML = `<b>SUNWARD · infra</b>  view=${viewName}  z=${player.z.toFixed(1)}  q=${qParam}\n` +
    `fps=${statSnapshot.fps}  draws=${statSnapshot.drawCalls}  tris=${(statSnapshot.triangles / 1000).toFixed(1)}k  petals=${collected}` +
    (autoSpeed ? `  auto=${autoSpeed}${autoBoost ? ' +boost' : ''}` : '');
}

function onResize() {
  const w = innerWidth, h = innerHeight;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  if (post) post.setSize(w, h, Math.min(devicePixelRatio || 1, 1.5));
  else {
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));
    renderer.setSize(w, h, false);
  }
}
addEventListener('resize', onResize);
onResize();

// Expose control hooks for screenshots / quick QA.
window.__INFRA__ = {
  player,
  teleport(z) { autoSpeed = 0; setPlayerAt(+z, false); },
  ride(speed = 14, boost = false) { autoSpeed = +speed; autoBoost = !!boost; },
  stop() { autoSpeed = 0; },
  setView(name, z) {
    viewName = name;
    if (z !== undefined) { setPlayerAt(+z, name !== 'title'); }
  },
  setFree(cam, target, fov = 55) {
    freeCam = { cam: new THREE.Vector3(...cam), target: new THREE.Vector3(...target), fov };
    viewName = 'free';
  },
  setBoost(on) { autoBoost = !!on; },
  camera, scene, modules, powerlines, collectibles, ambientFx, landmarks, THREE,
  get collected() { return collected; },
  stats() {
    return {
      view: viewName, z: +player.z.toFixed(1), fps: statSnapshot.fps,
      drawCalls: statSnapshot.drawCalls, triangles: statSnapshot.triangles,
      quality: qParam, collected, modules: Object.keys(modules),
    };
  },
};
window.__SUNWARD__ = { stats: () => ({ ...window.__INFRA__.stats(), post: !!post }) };

if (params.get('auto')) autoSpeed = +(params.get('auto') || 14);
updateBadge();
requestAnimationFrame(frame);
