// Smooth bicycle physics: pedalling, braking, slope gravity, surface drag,
// lean, hopping and path/surface awareness. Deterministic & frame-rate safe.

import {
  pathFrame,
  pathDistance,
  sunflowerField,
  terrainHeight,
  terrainSlope,
  terrainNormal,
  closestPathZ,
  PATH_HALF_WIDTH,
} from '../core/world.js';
import { clamp, damp, smoothstep, wrapAngle } from '../core/noise.js';

const WHEEL_RADIUS = 0.36;
const GRAVITY = 9.81;

export function createPlayer() {
  const f0 = pathFrame(0);
  const p = {
    x: f0.x,
    y: f0.y,
    z: f0.z,
    yaw: f0.yaw,
    speed: 0,
    vy: 0,
    grounded: true,
    steer: 0,
    roll: 0,
    slope: 0,
    pitch: 0,
    airPitch: 0,
    pedal: 0,
    distance: 0,
    petals: 0,
    boost: 1,
    boosting: false,
    wasBoosting: false,
    braking: false,
    throttle: 0,
    surface: 'path',
    onPath: true,
    field: 0,
    hopCooldown: 0,
    landedImpact: 0,
    jumpCount: 0,
    fx: f0.forwardX,
    fz: f0.forwardZ,
    time: 0,
    startX: f0.x,
    startZ: f0.z,
  };

  function setAt(z, resetRun = false) {
    const f = pathFrame(z);
    p.x = f.x;
    p.z = f.z;
    p.y = f.y;
    p.yaw = f.yaw;
    p.fx = f.forwardX;
    p.fz = f.forwardZ;
    p.speed = 0;
    p.vy = 0;
    p.grounded = true;
    p.steer = 0;
    p.roll = 0;
    p.slope = 0;
    p.pitch = 0;
    p.airPitch = 0;
    p.pedal = 0;
    p.boosting = false;
    p.braking = false;
    p.landedImpact = 0;
    p.throttle = 0;
    if (resetRun) {
      p.distance = 0;
      p.petals = 0;
      p.boost = 1;
      p.time = 0;
      p.jumpCount = 0;
      p.startX = f.x;
      p.startZ = f.z;
    }
  }

  function resetToStart() {
    setAt(0, true);
  }

  function resetToPath() {
    const t = closestPathZ(p.x, p.z);
    setAt(t, false);
  }

  function update(dt, ctrl, opts = {}) {
    dt = Math.min(dt, 0.05);
    const events = { landed: 0, hopped: false, boostStarted: false, boostEnded: false };
    p.time += dt;

    // --- Input smoothing & surface -----------------------------------------
    const throttle = clamp(ctrl.throttle || 0, 0, 1);
    const brake = clamp(ctrl.brake || 0, 0, 1);
    const steerIn = clamp(ctrl.steer || 0, -1, 1);
    p.throttle = throttle;
    p.braking = brake > 0.1;

    const fwdX = -Math.sin(p.yaw);
    const fwdZ = -Math.cos(p.yaw);
    p.fx = fwdX;
    p.fz = fwdZ;

    const dist = pathDistance(p.x, p.z);
    p.onPath = dist < PATH_HALF_WIDTH + 0.8;
    p.field = sunflowerField(p.x, p.z);
    p.surface = p.onPath ? 'path' : p.field > 0.55 ? 'field' : 'meadow';

    const slope = terrainSlope(p.x, p.z, fwdX, fwdZ);
    p.slope = slope;
    p.pitch = Math.atan(slope);

    // --- Steering & lean ----------------------------------------------------
    p.steer = damp(p.steer, steerIn, 7.0, dt);
    const speedNorm = clamp(p.speed / 9.0, 0, 1);
    const moveFactor = 0.16 + 0.84 * smoothstep(0.15, 5.0, p.speed);
    const surfaceTurn = p.onPath ? 1.0 : 0.86;
    const airTurn = p.grounded ? 1.0 : 0.38;
    const turnRate = (0.42 + 1.35 * speedNorm) * surfaceTurn * airTurn * moveFactor;
    // steered yaw: positive steer = right; increasing yaw turns left => subtract.
    p.yaw -= p.steer * turnRate * dt;

    const targetRoll = p.steer * clamp(p.speed / 8.5, 0, 1.15) * 0.46 * (p.grounded ? 1 : 0.35);
    p.roll = damp(p.roll, targetRoll, 6.5, dt);

    // --- Boost state --------------------------------------------------------
    const wantBoost = (ctrl.boost || false) && !p.braking && p.boost > 0.015;
    const wasBoosting = p.boosting;
    p.boosting = wantBoost;
    if (p.boosting && !wasBoosting) events.boostStarted = true;
    if (!p.boosting && wasBoosting) events.boostEnded = true;
    if (p.boosting) {
      p.boost = Math.max(0, p.boost - dt * 0.255);
      if (p.boost <= 0.005) p.boosting = false;
    } else if (opts.started) {
      p.boost = Math.min(1, p.boost + dt * 0.032);
    }

    // --- Longitudinal forces ------------------------------------------------
    const targetSpeed = p.boosting ? 21.5 : p.onPath ? 14.6 : p.field > 0.55 ? 10.2 : 11.4;
    const power = p.boosting ? 15.5 : p.onPath ? 8.2 : p.field > 0.55 ? 5.6 : 6.4;
    const gap = targetSpeed - p.speed;
    let drive = 0;
    if (p.boosting) {
      drive = power * clamp(gap / (targetSpeed * 0.34 + 1.0), 0.02, 1);
    } else if (throttle > 0.05) {
      drive = power * throttle * clamp(gap / (targetSpeed * 0.36 + 1.0), 0, 1);
    }
    const rolling = p.onPath ? 0.25 : 0.88;
    let resist = rolling + 0.0072 * p.speed * p.speed;
    if (p.speed < 0.02 && drive === 0) resist = 0;
    const slopeGravity = p.grounded ? -GRAVITY * 0.94 * slope : 0;
    let a = drive - resist + slopeGravity;
    if (brake > 0.05 && p.speed > 0.02) {
      a -= (p.onPath ? 15.5 : 11.5) * brake;
    }
    p.speed = clamp(p.speed + a * dt, 0, 26.5);
    if (p.speed < 0.015 && drive === 0 && Math.abs(slope) < 0.15) p.speed = 0;

    // --- Hop / vertical motion ---------------------------------------------
    p.hopCooldown = Math.max(0, p.hopCooldown - dt);
    if (ctrl.hop && p.grounded && p.hopCooldown <= 0) {
      p.vy = 5.5;
      p.grounded = false;
      p.hopCooldown = 0.4;
      p.jumpCount++;
      events.hopped = true;
    }

    // Integrate horizontal position with the current heading (slight air control).
    p.x += fwdX * p.speed * dt;
    p.z += fwdZ * p.speed * dt;

    const groundY = terrainHeight(p.x, p.z);
    if (!p.grounded) {
      p.vy -= 19.5 * dt;
      p.y += p.vy * dt;
      p.airPitch = clamp(p.vy * 0.052, -0.26, 0.26);
      if (p.y <= groundY) {
        const impact = clamp(-p.vy / 6.5, 0, 1);
        p.y = groundY;
        p.vy = 0;
        p.grounded = true;
        p.airPitch = 0;
        p.landedImpact = impact;
        events.landed = impact;
      }
    } else {
      // Follow rolling terrain smoothly (small suspension smoothing for feel).
      p.y = groundY;
      p.airPitch = 0;
    }

    // --- Crank / pedalling animation ---------------------------------------
    const pedaling = p.grounded && (throttle > 0.05 || p.boosting) && p.speed > 0.25;
    const coasting = p.grounded && !p.braking && !pedaling && p.speed > 0.5;
    if (pedaling) {
      p.pedal += dt * (p.speed / WHEEL_RADIUS) * 0.40;
    } else if (coasting) {
      p.pedal += dt * (p.speed / WHEEL_RADIUS) * 0.11;
    }

    // --- Run statistics -----------------------------------------------------
    if (opts.started) {
      p.distance += p.speed * dt;
    }

    return events;
  }

  function addBoost(amount) {
    p.boost = clamp(p.boost + amount, 0, 1);
  }

  return { state: p, update, resetToStart, resetToPath, setAt, addBoost };
}
