// Third-person chase camera with orbit look, zoom, multiple cinematic modes,
// terrain avoidance and a slow drifting title-shot orbit.

import * as THREE from 'three';
import { terrainHeight } from '../core/world.js';
import { clamp, damp, wrapAngle, smoothstep } from '../core/noise.js';

const MODES = [
  { name: 'Chase', label: 'Chase', dist: 7.5, elev: 0.255, side: 0, fov: 55, lookAhead: 6.2, lookUp: 2.35, lookSide: 0, baseUp: 1.65, lambda: 6.5 },
  { name: 'Cinematic', label: 'Cinematic', dist: 10.4, elev: 0.295, side: -2.3, fov: 47, lookAhead: 7.4, lookUp: 2.75, lookSide: 0.6, baseUp: 1.82, lambda: 3.0 },
  { name: 'Low', label: 'Low & Fast', dist: 5.25, elev: 0.16, side: 0.8, fov: 63, lookAhead: 5.2, lookUp: 1.9, lookSide: 0, baseUp: 1.38, lambda: 8.0 },
  { name: 'Vista', label: 'Vista', dist: 13.0, elev: 0.45, side: 0.5, fov: 50, lookAhead: 8.0, lookUp: 2.85, lookSide: 0, baseUp: 1.8, lambda: 2.6 },
];

export function createCameraController(camera, initialTarget) {
  const pos = new THREE.Vector3();
  const look = new THREE.Vector3();
  const desiredPos = new THREE.Vector3();
  const desiredLook = new THREE.Vector3();
  const tmp = new THREE.Vector3();

  const s = {
    modeIndex: 0,
    orbitYaw: 0,
    orbitPitch: 0,
    zoom: 1,
    title: true,
    titleTime: 0,
    lastLookAt: -100,
    currentFov: 54,
    impulse: 0,
    shakeTime: 0,
    fovKick: 0,
    boostVis: 0,
    initialized: false,
    dragActive: false,
  };

  if (initialTarget) {
    pos.set(initialTarget.x, initialTarget.y + 4.5, initialTarget.z + 10);
    look.set(initialTarget.x, initialTarget.y + 1.5, initialTarget.z - 6);
    camera.position.copy(pos);
    camera.lookAt(look);
  }

  function onLook(dx, dy) {
    s.dragActive = true;
    s.lastLookAt = performance.now() / 1000;
    if (s.title) {
      s.orbitYaw = clamp(s.orbitYaw - dx * 0.004, -1.5, 1.5);
      s.orbitPitch = clamp(s.orbitPitch + dy * 0.0026, -0.22, 0.35);
    } else {
      s.orbitYaw = clamp(s.orbitYaw - dx * 0.0052, -2.7, 2.7);
      s.orbitPitch = clamp(s.orbitPitch + dy * 0.0032, -0.24, 0.52);
    }
  }

  function onDragEnd() {
    s.dragActive = false;
    s.lastLookAt = performance.now() / 1000;
  }

  function onZoom(delta) {
    s.zoom = clamp(s.zoom * Math.pow(0.999, delta), 0.62, 1.65);
  }

  function setMode(i) {
    s.modeIndex = ((i % MODES.length) + MODES.length) % MODES.length;
    s.lastLookAt = performance.now() / 1000;
    return MODES[s.modeIndex];
  }

  function cycleMode() {
    return setMode(s.modeIndex + 1);
  }

  function getMode() {
    return MODES[s.modeIndex];
  }

  function startRide() {
    s.title = false;
    s.titleTime = 0;
    s.orbitYaw = 0;
    s.orbitPitch = 0;
    s.zoom = 1;
    s.lastLookAt = performance.now() / 1000;
    s.fovKick = 1.0;
  }

  function enterTitle() {
    s.title = true;
    s.titleTime = 0;
    s.orbitYaw = 0;
    s.orbitPitch = 0;
    s.zoom = 1;
  }

  function addImpulse(v) {
    s.impulse = Math.min(1.2, s.impulse + v);
  }

  // Instantly place the chase camera at its resting pose (used on restart/teleport).
  function snap(player) {
    s.title = false;
    s.orbitYaw = 0;
    s.orbitPitch = 0;
    s.zoom = 1;
    s.impulse = 0;
    s.initialized = false;
    update(1.0, player, 0, false);
    s.initialized = true;
  }

  function update(dt, player, elapsed, paused = false) {
    const mode = MODES[s.modeIndex];
    const now = performance.now() / 1000;
    s.titleTime += dt;

    if (dt > 0 && !paused) {
      // Recenter the orbit gently when the rider hasn't touched the mouse.
      if (!s.title && !s.dragActive && now - s.lastLookAt > 2.8) {
        s.orbitYaw = damp(s.orbitYaw, 0, 1.5, dt);
        s.orbitPitch = damp(s.orbitPitch, 0, 1.5, dt);
      }
    }

    const speedNorm = clamp(player.speed / 21.5, 0, 1);
    const boosting = player.boosting ? 1 : 0;
    s.boostVis = damp(s.boostVis, boosting, 4.0, dt);
    s.impulse = damp(s.impulse, 0, 5.5, dt);

    if (s.title) {
      // Slow, sweeping storybook orbit: camera sits behind-left so the rider
      // reads center-right and the vista opens up across the frame.
      const t = s.titleTime;
      const orbit = -0.20 + 0.10 * Math.sin(t * 0.085) + s.orbitYaw;
      const baseYaw = player.yaw + orbit;
      const elev = 0.205 + 0.025 * Math.sin(t * 0.11) + s.orbitPitch;
      const dist = (9.2 + 0.55 * Math.sin(t * 0.06)) * s.zoom;
      const fwdX = -Math.sin(player.yaw);
      const fwdZ = -Math.cos(player.yaw);
      const rx = Math.cos(player.yaw);
      const rz = -Math.sin(player.yaw);
      const bx = Math.sin(baseYaw);
      const bz = Math.cos(baseYaw);
      const lookRight = -1.35;
      const lookAhead = 5.6;
      desiredPos.set(
        player.x + bx * dist * Math.cos(elev) + rx * 0.25,
        player.y + 1.85 + dist * Math.sin(elev),
        player.z + bz * dist * Math.cos(elev) + rz * 0.25
      );
      desiredLook.set(
        player.x + fwdX * lookAhead + rx * lookRight,
        player.y + 2.35 + 0.12 * Math.sin(t * 0.13),
        player.z + fwdZ * lookAhead + rz * lookRight
      );
      s.currentFov = damp(s.currentFov, 53.0, 2.2, dt);
      const lam = s.initialized ? 2.0 : 100;
      pos.x = damp(pos.x, desiredPos.x, lam, dt);
      pos.y = damp(pos.y, desiredPos.y, lam, dt);
      pos.z = damp(pos.z, desiredPos.z, lam, dt);
      look.x = damp(look.x, desiredLook.x, 3.0, dt);
      look.y = damp(look.y, desiredLook.y, 3.0, dt);
      look.z = damp(look.z, desiredLook.z, 3.0, dt);
    } else {
      const fwdX = -Math.sin(player.yaw);
      const fwdZ = -Math.cos(player.yaw);
      const rx = Math.cos(player.yaw);
      const rz = -Math.sin(player.yaw);
      const camYaw = player.yaw + s.orbitYaw + (mode.name === 'Cinematic' ? 0.12 * Math.sin(elapsed * 0.11) : 0);
      const bx = Math.sin(camYaw);
      const bz = Math.cos(camYaw);
      const elev = clamp(mode.elev + s.orbitPitch + (mode.name === 'Cinematic' ? 0.025 * Math.sin(elapsed * 0.09) : 0), -0.08, 0.95);
      const speedPull = 0.9 * speedNorm + 0.85 * s.boostVis;
      const dist = (mode.dist + speedPull) * s.zoom;
      const side = mode.side + (mode.name === 'Cinematic' ? 0.55 * Math.sin(elapsed * 0.13) : 0);
      const heightBob = 0.05 * Math.sin(elapsed * 1.7) * (0.35 + speedNorm * 0.65);
      const airFollow = player.grounded ? 0 : 0.5;
      desiredPos.set(
        player.x + bx * dist * Math.cos(elev) + rx * side + rx * player.roll * 0.9,
        player.y + mode.baseUp + dist * Math.sin(elev) + heightBob + s.impulse * 0.35 + airFollow,
        player.z + bz * dist * Math.cos(elev) + rz * side + rz * player.roll * 0.9
      );
      // While the rider drags to look around, pull the look-ahead point back
      // toward the rider so they never slide out of frame during a full orbit.
      const orbitMag = clamp(Math.abs(s.orbitYaw) / 1.35, 0, 1);
      const effAhead = mode.lookAhead * (1 - 0.84 * orbitMag) + 1.15 * orbitMag;
      const effLookSide = mode.lookSide * (1 - 0.6 * orbitMag);
      desiredLook.set(
        player.x + fwdX * (effAhead + speedNorm * 0.9 * (1 - orbitMag)) + rx * effLookSide,
        player.y + mode.lookUp + 0.12 * Math.sin(elapsed * 0.9) * (0.3 + speedNorm) + s.impulse * 0.25,
        player.z + fwdZ * (effAhead + speedNorm * 0.9 * (1 - orbitMag)) + rz * effLookSide
      );
      const targetFov = mode.fov + 4.5 * speedNorm + 5.5 * s.boostVis + s.fovKick * 2.0;
      s.fovKick = damp(s.fovKick, 0, 2.0, dt);
      s.currentFov = damp(s.currentFov, targetFov, 3.2, dt);
      const lam = mode.lambda;
      pos.x = damp(pos.x, desiredPos.x, lam, dt);
      pos.y = damp(pos.y, desiredPos.y, lam, dt);
      pos.z = damp(pos.z, desiredPos.z, lam, dt);
      look.x = damp(look.x, desiredLook.x, 8.0, dt);
      look.y = damp(look.y, desiredLook.y, 8.0, dt);
      look.z = damp(look.z, desiredLook.z, 8.0, dt);
    }

    // Terrain avoidance: never let the camera sink under the hills.
    const minY = terrainHeight(pos.x, pos.z) + 0.85;
    if (pos.y < minY) pos.y = damp(pos.y, minY, 18, dt > 0 ? dt : 1);
    if (pos.y < terrainHeight(pos.x, pos.z) + 0.55) pos.y = terrainHeight(pos.x, pos.z) + 0.55;

    // Light landing/jump camera shake.
    s.shakeTime += dt;
    const shake = s.impulse * s.impulse;
    const shakeY = Math.sin(s.shakeTime * 42) * 0.045 * shake;
    const shakeX = Math.sin(s.shakeTime * 55 + 1.3) * 0.03 * shake;

    camera.position.set(pos.x + shakeX, pos.y + shakeY, pos.z);
    tmp.set(look.x, look.y + shakeY * 0.5, look.z);
    camera.lookAt(tmp);

    if (Math.abs(camera.fov - s.currentFov) > 0.01) {
      camera.fov = s.currentFov;
      camera.updateProjectionMatrix();
    }
    s.initialized = true;
  }

  return {
    state: s,
    modes: MODES,
    update,
    onLook,
    onDragEnd,
    onZoom,
    setMode,
    cycleMode,
    getMode,
    startRide,
    enterTitle,
    addImpulse,
    snap,
  };
}
