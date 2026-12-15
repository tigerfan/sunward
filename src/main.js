// SUNWARD — an endless third-person cycling odyssey.
// Orchestrates world streaming, bicycle physics, camera, input, UI, audio,
// collectibles, lighting and the cinematic post-processing pipeline.

import * as THREE from 'three';
import { THEME } from './core/theme.js';
import {
  pathX,
  pathFrame,
  terrainHeight,
  SUN_DIR,
  closestPathZ,
  pathDistance,
} from './core/world.js';
import { clamp, damp, wrapAngle } from './core/noise.js';
import { createPost } from './render/post.js';
import { createPlayer } from './game/player.js';
import { createCameraController } from './game/camera.js';
import { createInput } from './game/input.js';
import { createUI } from './ui/ui.js';
import { createSoundscape } from './audio/soundscape.js';
import { createSky } from './world/sky.js';
import { createMountains } from './world/mountains.js';
import { createFloatingCastle } from './world/castle.js';
import { createTerrain } from './world/terrain.js';
import { createPathRibbon } from './world/pathRibbon.js';
import { createVegetation } from './world/vegetation.js';
import { createPowerLines } from './world/powerlines.js';
import { createAmbient } from './world/ambient.js';
import { createCollectibles } from './world/collectibles.js';
import { createLandmarks } from './world/landmarks.js';
import { createCyclist } from './entities/cyclist.js';

const clampQ = (q) => (q === 0 || q === 1 || q === 2 ? q : 2);
const params = new URLSearchParams(location.search);

const state = {
  phase: 'loading', // loading | title | riding | paused
  quality: clampQ(params.has('quality') ? Number(params.get('quality')) : 2),
  muted: false,
  photoMode: false,
  cameraMode: 0,
  elapsed: 0,
  frame: 0,
  fps: 60,
  ready: false,
  error: null,
};

const canvas = document.getElementById('scene');
const ui = createUI({
  onStart: () => startRide(),
  onResume: () => setPaused(false),
  onRestart: () => restartRide(),
  onToggleSound: () => toggleMute(),
  onCycleCamera: () => cycleCamera(),
  onQualityChange: (q) => setQuality(q),
  onToggleHud: () => togglePhoto(),
});

// ---------------------------------------------------------------------------
// Renderer, scene, lighting
// ---------------------------------------------------------------------------
let renderer;
try {
  renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: false,
    alpha: false,
    stencil: false,
    powerPreference: 'high-performance',
    preserveDrawingBuffer: false,
  });
} catch (err) {
  state.error = 'WebGL is unavailable in this browser.';
  ui.setLoading(1, 'WebGL is unavailable in this browser.');
  throw err;
}
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.NoToneMapping;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.setClearColor(0x9bd0ef, 1);
renderer.info.autoReset = false;

const scene = new THREE.Scene();
scene.fog = new THREE.Fog(THEME.fogColor, THEME.fogNear, THEME.fogFar);

const camera = new THREE.PerspectiveCamera(57, window.innerWidth / window.innerHeight, 0.12, 6500);
camera.position.set(25, 18, 16);

const sunDirVec = new THREE.Vector3(SUN_DIR.x, SUN_DIR.y, SUN_DIR.z).normalize();

const sun = new THREE.DirectionalLight(THEME.sunColor, THEME.sunIntensity);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.left = -68;
sun.shadow.camera.right = 68;
sun.shadow.camera.top = 68;
sun.shadow.camera.bottom = -68;
sun.shadow.camera.near = 12;
sun.shadow.camera.far = 380;
sun.shadow.bias = -0.00035;
sun.shadow.normalBias = 0.055;
scene.add(sun);
scene.add(sun.target);

const hemi = new THREE.HemisphereLight(THEME.hemiSkyColor, THEME.hemiGroundColor, THEME.hemiIntensity);
scene.add(hemi);

const ambient = new THREE.AmbientLight(THEME.ambientColor, THEME.ambientIntensity);
scene.add(ambient);

// Cool, soft sky bounce from opposite the sun — keeps shadows painterly, never black.
const fill = new THREE.DirectionalLight(0x9ec9ff, 0.42);
fill.castShadow = false;
scene.add(fill);
scene.add(fill.target);

// ---------------------------------------------------------------------------
// Game objects (populated during boot)
// ---------------------------------------------------------------------------
const player = createPlayer();
const cam = createCameraController(camera, player.state);

let post = null;
let sky = null;
let mountains = null;
let castle = null;
let terrain = null;
let pathRibbon = null;
let vegetation = null;
let powerlines = null;
let ambientFx = null;
let collectibles = null;
let landmarks = null;
let cyclist = null;
let audio = null;
let input = null;

const playerPos = new THREE.Vector3(player.state.x, player.state.y, player.state.z);
const tmpV = new THREE.Vector3();
const tmpV2 = new THREE.Vector3();
const sunTarget = new THREE.Vector3();
let lastFrame = performance.now();

const MILESTONES = [
  { at: 300, name: 'Gullwind Fields' },
  { at: 650, name: 'The Old Pylons' },
  { at: 1000, name: 'Larkspur Meadow' },
  { at: 1400, name: 'Sunflower Reach' },
  { at: 1800, name: 'Castleview Rise' },
  { at: 2300, name: 'Windmill Downs' },
  { at: 2800, name: 'The Far Hills' },
];
let nextMilestone = 0;

// ---------------------------------------------------------------------------
// Flow control
// ---------------------------------------------------------------------------
function startRide() {
  if (state.phase !== 'title') return;
  state.phase = 'riding';
  state.photoMode = false;
  if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
  try { audio?.start?.(); } catch (e) { console.warn('audio start', e); }
  audio?.setMuted?.(state.muted);
  player.state.distance = 0;
  player.state.petals = 0;
  player.state.boost = 1;
  player.state.time = 0;
  player.state.wasBoosting = false;
  nextMilestone = 0;
  collectibles?.reset?.();
  cam.startRide();
  cam.state.modeIndex = 0;
  ui.setCameraMode(cam.getMode().label);
  ui.setMuted(state.muted);
  ui.beginRide();
  updateHud(true);
}

function setPaused(paused) {
  if (paused) {
    if (state.phase !== 'riding') return;
    state.phase = 'paused';
    input?.clearKeys?.();
    state.hopQueued = false;
    ui.setPaused(true);
    audio?.setPaused?.(true);
  } else {
    if (state.phase !== 'paused') return;
    state.phase = 'riding';
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    ui.setPaused(false);
    audio?.setPaused?.(false);
    lastFrame = performance.now();
  }
}

function restartRide() {
  startRideFromAnywhere();
}

function startRideFromAnywhere() {
  const wasTitle = state.phase === 'title';
  state.phase = 'riding';
  state.photoMode = false;
  if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
  try { audio?.start?.(); } catch (e) { console.warn('audio start', e); }
  audio?.setMuted?.(state.muted);
  audio?.setPaused?.(false);
  player.resetToStart();
  nextMilestone = 0;
  collectibles?.reset?.();
  cyclist?.resetCape?.();
  state.hopQueued = false;
  cam.startRide();
  cam.state.modeIndex = 0;
  cam.snap(player.state);
  ui.setPaused(false);
  ui.setCameraMode(cam.getMode().label);
  ui.setPhotoMode(false);
  ui.setHudVisible(true);
  ui.beginRide();
  updateHud(true);
  lastFrame = performance.now();
}

function resetToPath() {
  if (state.phase !== 'riding') return;
  player.resetToPath();
  cyclist?.resetCape?.();
  cam.snap(player.state);
  ui.toast('Back on the trail');
}

function togglePause() {
  if (state.phase === 'riding') setPaused(true);
  else if (state.phase === 'paused') setPaused(false);
}

function toggleMute() {
  state.muted = !state.muted;
  audio?.setMuted?.(state.muted);
  ui.setMuted(state.muted);
  if (state.phase !== 'title') ui.toast(state.muted ? 'Sound off' : 'Sound on');
}

function cycleCamera() {
  const mode = cam.cycleMode();
  state.cameraMode = cam.state.modeIndex;
  ui.setCameraMode(mode.label);
  if (state.phase !== 'title') ui.toast(`Camera · ${mode.label}`);
}

function togglePhoto() {
  if (state.phase !== 'riding') return;
  state.photoMode = !state.photoMode;
  ui.setPhotoMode(state.photoMode);
  ui.setHudVisible(!state.photoMode);
}

function setQuality(q) {
  q = clampQ(q);
  state.quality = q;
  post?.setQuality?.(q);
  terrain?.setQuality?.(q);
  pathRibbon?.setQuality?.(q);
  vegetation?.setQuality?.(q);
  powerlines?.setQuality?.(q);
  ambientFx?.setQuality?.(q);
  collectibles?.setQuality?.(q);
  landmarks?.setQuality?.(q);
  sky?.setQuality?.(q);
  mountains?.setQuality?.(q);
  castle?.setQuality?.(q);
  cyclist?.setQuality?.(q);
  ui.setQuality(q);
  ui.toast(`Quality · ${q === 0 ? 'Low' : q === 1 ? 'Medium' : 'High'}`);
  try { localStorage.setItem('sunward-quality', String(q)); } catch { /* ignore */ }
}

function onCollect(payload) {
  if (state.phase !== 'riding') return;
  const p = player.state;
  const value = payload?.value ?? 1;
  p.petals += value;
  player.addBoost(0.16);
  ui.collectPulse();
  audio?.collect?.();
  const pos = payload?.position;
  if (pos) {
    tmpV.set(pos.x, pos.y ?? p.y + 1.5, pos.z);
    ambientFx?.burst?.(tmpV);
  }
}

function autoControls(p) {
  const aheadZ = p.z - 9.0;
  const tx = pathX(aheadZ);
  const desired = Math.atan2(-(tx - p.x), -(aheadZ - p.z));
  const err = wrapAngle(desired - p.yaw);
  const steer = clamp(-err * 2.7, -1, 1);
  const targetV = 4.4;
  return {
    throttle: p.speed < targetV ? 1 : 0,
    brake: p.speed > targetV + 1.1 ? 1 : 0,
    steer,
    boost: false,
    hop: false,
  };
}

// Gentle lane-assist: when the rider isn't steering and is on/near the dirt
// path, nudge the heading along the winding trail so holding W feels graceful.
// Any manual steering input overrides this completely.
function pathAssistSteer(p, steerInput) {
  if (Math.abs(steerInput) > 0.08 || p.speed < 0.6) return steerInput;
  const d = pathDistance(p.x, p.z);
  if (d > 5.6) return steerInput;
  const aheadZ = p.z - 7.2;
  const tx = pathX(aheadZ);
  const desired = Math.atan2(-(tx - p.x), -(aheadZ - p.z));
  const err = wrapAngle(desired - p.yaw);
  const assist = clamp(-err * 1.7, -0.7, 0.7);
  // Fade assist out near the path edge so riding off into the fields is easy.
  const fade = 1 - clamp((d - 3.4) / 2.2, 0, 1);
  return clamp(steerInput + assist * fade, -1, 1);
}

// ---------------------------------------------------------------------------
// HUD + sun follow
// ---------------------------------------------------------------------------
function updateHud(force = false) {
  if (!force && state.phase === 'title') return;
  const p = player.state;
  ui.setHud({
    speedKmh: p.speed * 3.6,
    distanceM: p.distance,
    petals: p.petals,
    boost: p.boost,
    boosting: p.boosting,
    onPath: p.onPath,
    elapsed: state.elapsed,
  });
  if (state.phase === 'riding' && nextMilestone < MILESTONES.length && p.distance >= MILESTONES[nextMilestone].at) {
    ui.toast(`· ${MILESTONES[nextMilestone].name} ·`);
    nextMilestone++;
  }
}

function updateSun(p) {
  // Keep the shadow frustum centred a little ahead of the rider.
  const tx = Math.round((p.x + p.fx * 10) / 1.5) * 1.5;
  const tz = Math.round((p.z + p.fz * 10) / 1.5) * 1.5;
  const ty = terrainHeight(tx, tz);
  sunTarget.set(tx, ty, tz);
  sun.position.copy(sunTarget).addScaledVector(sunDirVec, 170);
  sun.target.position.copy(sunTarget);
  sun.target.updateMatrixWorld();
  fill.position.set(tx - sunDirVec.x * 90, ty + 55, tz - sunDirVec.z * 90);
  fill.target.position.set(tx, ty, tz);
  fill.target.updateMatrixWorld();
}

// ---------------------------------------------------------------------------
// Input
// ---------------------------------------------------------------------------
function handleKeyDown(code, e) {
  const tag = e && e.target && e.target.tagName ? e.target.tagName.toUpperCase() : '';
  const onControl = tag === 'BUTTON' || tag === 'A' || tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA';
  if (state.phase === 'title') {
    if (code === 'Enter' || code === 'NumpadEnter' || code === 'Space') {
      // Let focused buttons/controls handle their own activation.
      if (!onControl) startRide();
    } else if (code === 'KeyM') toggleMute();
    else if (code === 'KeyC') cycleCamera();
    return;
  }
  if (state.phase === 'paused') {
    if (code === 'Escape' || code === 'KeyP') {
      e?.preventDefault?.();
      setPaused(false);
    } else if (code === 'Enter' || code === 'NumpadEnter' || code === 'Space') {
      if (!onControl) {
        e?.preventDefault?.();
        setPaused(false);
      }
    } else if (code === 'KeyM') toggleMute();
    else if (code === 'KeyC') cycleCamera();
    return;
  }
  if (state.phase !== 'riding') return;
  if (code === 'KeyH') {
    togglePhoto();
    return;
  }
  if (state.photoMode) {
    if (code === 'Escape' || code === 'KeyP') {
      e?.preventDefault?.();
      state.photoMode = false;
      ui.setPhotoMode(false);
      ui.setHudVisible(true);
      return;
    }
  }
  if (code === 'Space') {
    state.hopQueued = true;
  } else if (code === 'Escape' || code === 'KeyP') {
    e?.preventDefault?.();
    setPaused(true);
  } else if (code === 'KeyM') toggleMute();
  else if (code === 'KeyC') cycleCamera();
  else if (code === 'KeyR') resetToPath();
}

// ---------------------------------------------------------------------------
// Resize
// ---------------------------------------------------------------------------
function resize() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  camera.aspect = w / Math.max(1, h);
  camera.updateProjectionMatrix();
  if (post) post.setSize(w, h, Math.min(window.devicePixelRatio || 1, 2));
  else {
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(w, h, false);
  }
}

// ---------------------------------------------------------------------------
// Boot
// ---------------------------------------------------------------------------
const nextFrame = () => new Promise((resolve) => requestAnimationFrame(() => resolve()));

async function boot() {
  ui.setLoading(0.04, 'Waking the hills…');
  await nextFrame();
  await nextFrame();

  terrain = createTerrain(scene);
  ui.setLoading(0.12, 'Shaping the rolling hills…');
  await nextFrame();

  sky = createSky(scene, renderer);
  mountains = createMountains(scene);
  ui.setLoading(0.24, 'Painting the sky…');
  await nextFrame();

  pathRibbon = createPathRibbon(scene);
  vegetation = createVegetation(scene);
  ui.setLoading(0.4, 'Planting sunflowers…');
  await nextFrame();

  powerlines = createPowerLines(scene);
  landmarks = createLandmarks(scene);
  ambientFx = createAmbient(scene);
  collectibles = createCollectibles(scene);
  ui.setLoading(0.58, 'Stringing the power lines…');
  await nextFrame();

  cyclist = createCyclist(scene);
  ui.setLoading(0.68, 'Waking the rider…');
  await nextFrame();

  castle = createFloatingCastle(scene);
  ui.setLoading(0.78, 'Raising the floating castle…');
  await nextFrame();

  post = createPost(renderer, scene, camera);
  resize();
  ui.setLoading(0.86, 'Hanging the last cloud…');
  await nextFrame();

  audio = createSoundscape();
  input = createInput(canvas, {
    onKeyDown: handleKeyDown,
    onLook: (dx, dy) => cam.onLook(dx, dy),
    onDragEnd: () => cam.onDragEnd(),
    onZoom: (d) => cam.onZoom(d),
  });

  // Quality setup before warm-up.
  post.setQuality(state.quality);
  [
    terrain, pathRibbon, vegetation, powerlines, ambientFx, collectibles,
    landmarks, sky, mountains, castle, cyclist,
  ].forEach((m) => m?.setQuality?.(state.quality));

  // Warm up streaming modules so the opening vista is fully dressed on reveal.
  const q = player.state;
  playerPos.set(q.x, q.y, q.z);
  for (let i = 0; i < 8; i++) {
    terrain.update(playerPos, 1 / 60);
    pathRibbon.update(q.z, 1 / 60);
    vegetation.update(playerPos, 1 / 60, i / 60);
    powerlines.update(q.z, i / 60, 1 / 60);
    landmarks.update(1 / 60, i / 60, playerPos);
    castle.update(1 / 60, i / 60, playerPos, q.yaw);
    collectibles.update(1 / 60, i / 60, playerPos, () => {});
    await nextFrame();
  }
  ui.setLoading(0.94, 'Finding the sun…');
  await nextFrame();

  // Title-screen pose: camera orbits while the rider gently auto-rides.
  cam.enterTitle();
  cam.update(0.016, player.state, 0.016, false);
  updateSun(player.state);
  sky.update(0.016, 0.016, camera);
  mountains.update(camera.position, 0.016);
  ambientFx.update(0.016, 0.016, playerPos, camera, player.state);
  cyclist.update(player.state, 0.016, 0.016);
  post.render(0.016, 0.016);

  // First real frame.
  lastFrame = performance.now();
  state.phase = 'title';
  state.ready = true;
  ui.ready();
  ui.setQuality(state.quality);
  ui.setMuted(state.muted);
  ui.setCameraMode(cam.getMode().label);
  requestAnimationFrame(frame);
}

// ---------------------------------------------------------------------------
// Main loop
// ---------------------------------------------------------------------------
function frame(now) {
  requestAnimationFrame(frame);
  const rawDt = Math.min(Math.max((now - lastFrame) / 1000, 0.0001), 0.05);
  lastFrame = now;
  renderer.info.reset();
  state.frame++;
  state.fps = damp(state.fps, 1 / rawDt, 2.5, rawDt);
  const paused = state.phase === 'paused';
  const dt = paused ? 0 : rawDt;
  if (!paused) state.elapsed += rawDt;
  const elapsed = state.elapsed;

  // ---- Look / zoom --------------------------------------------------------
  const look = input ? input.consumeLook() : { x: 0, y: 0 };
  const wheel = input ? input.consumeWheel() : 0;
  if (!paused) {
    if (look.x || look.y) cam.onLook(look.x, look.y);
    if (wheel) cam.onZoom(wheel);
  }

  // ---- Player physics -----------------------------------------------------
  const p = player.state;
  if (!paused) {
    let ctrl;
    if (state.phase === 'title') {
      ctrl = autoControls(p);
    } else {
      const rawSteer = input ? input.steer : 0;
      ctrl = {
        throttle: input ? input.throttle : 0,
        brake: input ? input.brake : 0,
        steer: pathAssistSteer(p, rawSteer),
        boost: input ? input.boost : false,
        hop: state.hopQueued,
      };
    }
    state.hopQueued = false;
    const ev = player.update(rawDt, ctrl, { started: state.phase === 'riding' });
    if (ev.hopped) {
      audio?.jump?.();
      cam.addImpulse(0.12);
    }
    if (ev.landed > 0) {
      audio?.land?.(ev.landed);
      cam.addImpulse(0.22 + 0.6 * ev.landed);
    }
    if (ev.boostStarted) audio?.boostStart?.();
  } else {
    state.hopQueued = false;
  }

  playerPos.set(p.x, p.y, p.z);

  // ---- World & atmosphere ------------------------------------------------
  if (!paused) {
    cyclist?.update(p, rawDt, elapsed);
    terrain?.update(playerPos, rawDt);
    pathRibbon?.update(p.z, rawDt);
    vegetation?.update(playerPos, rawDt, elapsed);
    powerlines?.update(p.z, elapsed, rawDt);
    ambientFx?.update(rawDt, elapsed, playerPos, camera, p);
    collectibles?.update(rawDt, elapsed, playerPos, onCollect);
    castle?.update(rawDt, elapsed, playerPos, p.yaw);
    cam.update(rawDt, p, elapsed, false);
    sky?.update(rawDt, elapsed, camera);
    mountains?.update(camera.position, elapsed);
    updateSun(p);
    audio?.setSpeed?.({ speed: p.speed, onPath: p.onPath, boosting: p.boosting });
    if (state.phase === 'riding') updateHud();
  } else {
    cam.update(0, p, elapsed, true);
    sky?.update(0, elapsed, camera);
    mountains?.update(camera.position, elapsed);
    updateSun(p);
  }

  // ---- Render -------------------------------------------------------------
  post.render(rawDt, elapsed);
}

// ---------------------------------------------------------------------------
// Debug / test hooks
// ---------------------------------------------------------------------------
window.__SUNWARD__ = {
  stats() {
    const p = player.state;
    return {
      phase: state.phase,
      ready: state.ready,
      fps: Number(state.fps.toFixed(1)),
      drawCalls: renderer.info.render.calls,
      triangles: renderer.info.render.triangles,
      geometries: renderer.info.memory.geometries,
      textures: renderer.info.memory.textures,
      pos: { x: +p.x.toFixed(1), y: +p.y.toFixed(1), z: +p.z.toFixed(1) },
      speedKmh: +(p.speed * 3.6).toFixed(1),
      petals: p.petals,
      distance: +p.distance.toFixed(1),
      boost: +p.boost.toFixed(2),
      cameraMode: cam.getMode().label,
      quality: state.quality,
      photoMode: state.photoMode,
      muted: state.muted,
      modules: {
        sky: !!sky, castle: !!castle, terrain: !!terrain, path: !!pathRibbon,
        vegetation: !!vegetation, powerlines: !!powerlines, ambient: !!ambientFx,
        collectibles: !!collectibles, landmarks: !!landmarks, cyclist: !!cyclist,
        audio: !!audio,
      },
    };
  },
  start: () => startRide(),
  restart: () => startRideFromAnywhere(),
  pause: () => setPaused(true),
  resume: () => setPaused(false),
  setQuality: (q) => setQuality(q),
  setCamera: (i) => { cam.setMode(i); state.cameraMode = cam.state.modeIndex; ui.setCameraMode(cam.getMode().label); },
  cycleCamera,
  teleport(z) {
    player.setAt(z);
    collectibles?.reset?.();
    cyclist?.resetCape?.();
    cam.startRide();
    if (state.phase === 'riding') cam.snap(player.state);
    lastFrame = performance.now();
  },
  get player() { return player.state; },
  get state() { return state; },
  get cam() { return cam; },
  get scene() { return scene; },
  get camera() { return camera; },
  get modules() {
    return { sky, mountains, castle, terrain, pathRibbon, vegetation, powerlines, ambient: ambientFx, collectibles, landmarks, cyclist, audio, post };
  },
};

window.addEventListener('resize', resize);
document.addEventListener('visibilitychange', () => {
  if (document.hidden && state.phase === 'riding') setPaused(true);
});

boot().catch((err) => {
  console.error('[SUNWARD] boot failed', err);
  state.error = String(err?.message || err);
  try {
    ui.setLoading(1, 'The trail could not be loaded. Please refresh.');
  } catch { /* ignore */ }
});
