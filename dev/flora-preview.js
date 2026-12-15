// SUNWARD flora preview harness (dev only).
// Approximates the in-game lighting/atmosphere so terrain, path ribbon and
// vegetation can be judged in isolation:  ambient + hemisphere + directional
// sun from SUN_DIR with shadows, fog 0xf3d8a9 (70–400), chase camera around the
// rider, ACES tone mapping + exposure from THEME.  A simple gradient sky is
// included purely for context (the real sky is owned by sky-architect).
//
// URL params: ?z=-200&lat=0&drive=8&q=2&rider=1&orbit=0&pitch=0&dist=9&hidehint=1

import * as THREE from 'three';
import { THEME } from '../src/core/theme.js';
import { pathX, pathY, pathOffsetPoint, terrainHeight, SUN_DIR } from '../src/core/world.js';
import { createTerrain } from '../src/world/terrain.js';
import { createPathRibbon } from '../src/world/pathRibbon.js';
import { createVegetation } from '../src/world/vegetation.js';

const params = new URLSearchParams(location.search);
const num = (k, d) => (params.has(k) ? +params.get(k) : d);
const q = num('q', 2);
const drive = num('drive', 0);
const showRider = num('rider', 0) === 1;
const hideHint = num('hidehint', 0) === 1;
if (hideHint) document.getElementById('hint').classList.add('hidden');

const canvas = document.getElementById('scene');
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  powerPreference: 'high-performance',
  stencil: false,
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = THEME.exposure;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;

const scene = new THREE.Scene();
scene.fog = new THREE.Fog(THEME.fogColor, THEME.fogNear, THEME.fogFar);

const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.15, 6000);

// ---- preview-only sky dome -------------------------------------------------
{
  const skyGeo = new THREE.SphereGeometry(3000, 32, 20);
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    depthTest: false,
    fog: false,
    uniforms: {
      uSun: { value: new THREE.Vector3(SUN_DIR.x, SUN_DIR.y, SUN_DIR.z) },
    },
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        gl_Position = p.xyww;
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 vDir;
      uniform vec3 uSun;
      void main() {
        vec3 d = normalize(vDir);
        float h = d.y;
        // sRGB-ish golden hour gradient, horizon matched to tonemapped fog colour.
        vec3 horizon = vec3(0.905, 0.865, 0.785);
        vec3 low = vec3(0.80, 0.82, 0.80);
        vec3 mid = vec3(0.47, 0.70, 0.91);
        vec3 zenith = vec3(0.19, 0.48, 0.82);
        vec3 col = mix(horizon, low, smoothstep(0.0, 0.16, h));
        col = mix(col, mid, smoothstep(0.10, 0.42, h));
        col = mix(col, zenith, smoothstep(0.38, 0.92, h));
        float sd = max(dot(d, normalize(uSun)), 0.0);
        col += vec3(1.0, 0.80, 0.46) * pow(sd, 8.0) * 0.22;
        col += vec3(1.0, 0.90, 0.62) * pow(sd, 42.0) * 0.38;
        col = mix(col, vec3(1.0, 0.97, 0.86), smoothstep(0.9982, 0.9994, sd));
        col = mix(horizon * 0.96, col, smoothstep(-0.06, 0.015, h));
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  const sky = new THREE.Mesh(skyGeo, skyMat);
  sky.frustumCulled = false;
  sky.renderOrder = -1000;
  sky.name = 'preview-sky';
  scene.add(sky);
  scene.userData.sky = sky;
}

// ---- lighting (matches THEME) ---------------------------------------------
const ambient = new THREE.AmbientLight(THEME.ambientColor, THEME.ambientIntensity);
scene.add(ambient);
const hemi = new THREE.HemisphereLight(THEME.hemiSkyColor, THEME.hemiGroundColor, THEME.hemiIntensity);
scene.add(hemi);
const sun = new THREE.DirectionalLight(THEME.sunColor, THEME.sunIntensity);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.left = -64;
sun.shadow.camera.right = 64;
sun.shadow.camera.top = 64;
sun.shadow.camera.bottom = -64;
sun.shadow.camera.near = 20;
sun.shadow.camera.far = 260;
sun.shadow.bias = -0.00035;
sun.shadow.normalBias = 0.055;
sun.shadow.radius = 2.2;
scene.add(sun);
scene.add(sun.target);

// ---- modules --------------------------------------------------------------
const terrain = createTerrain(scene);
terrain.setQuality(q);
const ribbon = createPathRibbon(scene);
ribbon.setQuality(q);
const vegetation = createVegetation(scene);
vegetation.setQuality(q);

// ---- preview placeholder rider (optional, for scale/composition) ----------
let rider = null;
if (showRider) {
  rider = new THREE.Group();
  const matBody = new THREE.MeshStandardMaterial({ color: 0xf2e6cc, roughness: 0.8 });
  const matDark = new THREE.MeshStandardMaterial({ color: 0x2f3b46, roughness: 0.8 });
  const matRed = new THREE.MeshStandardMaterial({ color: 0xc23a2b, roughness: 0.75, side: THREE.DoubleSide });
  const matStraw = new THREE.MeshStandardMaterial({ color: 0xd9b56a, roughness: 0.85 });
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.5, 4, 10), matBody);
  torso.position.set(0, 1.15, 0.05);
  torso.rotation.x = -0.25;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 10), matBody);
  head.position.set(0, 1.62, -0.06);
  const hat = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.16, 16), matStraw);
  hat.position.set(0, 1.75, -0.06);
  const hatBrim = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.44, 0.035, 20), matStraw);
  hatBrim.position.set(0, 1.68, -0.06);
  const legs = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.55, 0.26), matDark);
  legs.position.set(0, 0.72, 0.14);
  const bike = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.42, 1.2), matDark);
  bike.position.set(0, 0.6, 0.0);
  const w1 = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.045, 8, 18), matDark);
  w1.position.set(0, 0.36, -0.55);
  const w2 = w1.clone();
  w2.position.set(0, 0.36, 0.55);
  const cape = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.9, 1, 3), matRed);
  cape.position.set(0, 1.05, 0.42);
  cape.rotation.x = 0.55;
  for (const m of [torso, head, hat, hatBrim, legs, bike, w1, w2, cape]) {
    m.castShadow = true;
    rider.add(m);
  }
  rider.scale.setScalar(1.0);
  scene.add(rider);
}

// ---- player + camera state -------------------------------------------------
const state = {
  z: num('z', 0),
  lat: num('lat', 0),
  yawOff: (num('orbit', 0) * Math.PI) / 180,
  pitchOff: (num('pitch', 0) * Math.PI) / 180,
  dist: num('dist', 9.0),
  keys: new Set(),
  dragging: false,
  lastX: 0,
  lastY: 0,
};
const playerPos = new THREE.Vector3();

function updatePlayer(dt) {
  let speed = 0;
  const k = state.keys;
  if (k.has('KeyW') || k.has('ArrowUp')) speed += 12;
  if (k.has('KeyS') || k.has('ArrowDown')) speed -= 6;
  speed += drive;
  const strafe =
    ((k.has('KeyD') || k.has('ArrowRight')) ? 1 : 0) - ((k.has('KeyA') || k.has('ArrowLeft')) ? 1 : 0);
  state.z -= speed * dt;
  state.lat = THREE.MathUtils.clamp(state.lat + strafe * 7 * dt, -30, 30);
  let { x, z } = pathOffsetPoint(state.z, state.lat);
  let y = terrainHeight(x, z);
  playerPos.set(x, y, z);
  // path centre for camera framing
  state.pathX = pathX(state.z);
  state.pathY = pathY(state.z);
}

// Camera looks at the path ahead of the rider.
function updateCamera(dt) {
  const t = 0.995; // smooth follow
  const zc = state.z;
  const aheadX = pathX(zc - 14);
  const aheadY = pathY(zc - 14);
  // forward direction along the path at the rider
  const fx0 = pathX(zc - 1) - pathX(zc + 1);
  const fz0 = -2;
  const fl = Math.hypot(fx0, fz0);
  const fwdX = fx0 / fl;
  const fwdZ = fz0 / fl;
  const az = Math.atan2(-fwdX, -fwdZ) + state.yawOff;
  const el = 0.335 + state.pitchOff;
  const d = state.dist;
  const cx = playerPos.x + Math.sin(az) * d * Math.cos(el) + 1.1 * -fwdZ;
  const cz = playerPos.z + Math.cos(az) * d * Math.cos(el) + 1.1 * fwdX;
  const cy = playerPos.y + 1.25 + Math.sin(el) * d;
  camera.position.x += (cx - camera.position.x) * (1 - Math.exp(-14 * dt));
  camera.position.y += (cy - camera.position.y) * (1 - Math.exp(-10 * dt));
  camera.position.z += (cz - camera.position.z) * (1 - Math.exp(-14 * dt));
  const lx = aheadX + 0.4 * (pathX(zc - 26) - aheadX);
  const ly = aheadY + 1.65;
  const lz = zc - 19;
  camera.lookAt(lx, ly, lz);
  void t;

  // sun + shadow frustum follow the rider
  const sxp = playerPos.x + SUN_DIR.x * 95;
  const syp = playerPos.y + SUN_DIR.y * 95;
  const szp = playerPos.z + SUN_DIR.z * 95;
  sun.position.set(sxp, syp, szp);
  sun.target.position.set(playerPos.x, playerPos.y, playerPos.z - 8);
  sun.target.updateMatrixWorld();
  if (scene.userData.sky) scene.userData.sky.position.copy(camera.position);
}

// ---- input -----------------------------------------------------------------
window.addEventListener('keydown', (e) => {
  if (e.code === 'KeyH') document.getElementById('hint').classList.toggle('hidden');
  state.keys.add(e.code);
});
window.addEventListener('keyup', (e) => state.keys.delete(e.code));
canvas.addEventListener('pointerdown', (e) => {
  state.dragging = true;
  state.lastX = e.clientX;
  state.lastY = e.clientY;
  canvas.setPointerCapture(e.pointerId);
});
canvas.addEventListener('pointermove', (e) => {
  if (!state.dragging) return;
  state.yawOff -= (e.clientX - state.lastX) * 0.006;
  state.pitchOff = THREE.MathUtils.clamp(state.pitchOff + (e.clientY - state.lastY) * 0.004, -0.28, 0.75);
  state.lastX = e.clientX;
  state.lastY = e.clientY;
});
canvas.addEventListener('pointerup', (e) => {
  state.dragging = false;
  canvas.releasePointerCapture(e.pointerId);
});
canvas.addEventListener('wheel', (e) => {
  state.dist = THREE.MathUtils.clamp(state.dist + e.deltaY * 0.008, 4, 26);
  e.preventDefault();
}, { passive: false });
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// ---- teleport / loop -------------------------------------------------------
updatePlayer(0);
camera.position.set(playerPos.x + 1.1, playerPos.y + 3.9, playerPos.z + 8.6);
updateCamera(1);

let elapsed = 0;
let frames = 0;
let fpsT = 0;
let fps = 0;
let msAvg = 16.7;
let lastT = performance.now();

function frame() {
  const now = performance.now();
  const rawDt = Math.min(0.05, (now - lastT) / 1000);
  lastT = now;
  const dt = Math.min(rawDt, 0.05);
  elapsed += dt;

  updatePlayer(dt);
  terrain.update(playerPos, dt);
  ribbon.update(playerPos.z, dt);
  vegetation.update(playerPos, dt, elapsed);
  updateCamera(dt);

  if (rider) {
    rider.position.copy(playerPos);
    const fx0 = pathX(state.z - 1) - pathX(state.z + 1);
    const fz0 = -2;
    rider.rotation.y = Math.atan2(-fx0, -fz0);
  }

  renderer.render(scene, camera);

  frames++;
  msAvg += (rawDt * 1000 - msAvg) * 0.08;
  fpsT += rawDt;
  if (fpsT >= 0.75) {
    fps = frames / fpsT;
    frames = 0;
    fpsT = 0;
  }
  requestAnimationFrame(frame);
}

window.__SUNWARD__ = {
  stats: () => ({
    fps: +fps.toFixed(1),
    ms: +msAvg.toFixed(1),
    calls: renderer.info.render.calls,
    tris: renderer.info.render.triangles,
    z: +state.z.toFixed(1),
    q,
    terrain: terrain.debug ? terrain.debug() : undefined,
    ribbon: ribbon.debug ? ribbon.debug() : undefined,
    vegetation: vegetation.debug ? vegetation.debug() : undefined,
  }),
  push: (z) => { state.z = z; state.lat = 0; },
  terrain, ribbon, vegetation, camera, scene, renderer,
};

requestAnimationFrame(frame);
