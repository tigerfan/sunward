// Stability sweep for the cape cloth: dt 1/120 .. 1/30, idle → boost, turns,
// teleports, and a dropped-frame burst. Reports any NaN / runaway / ground clips.
import * as THREE from 'three';
import { createCape } from '../src/entities/cape.js';
import { terrainHeight } from '../src/core/world.js';
const scene = new THREE.Scene();
const cape = createCape(scene);
const yaw = 0.3;
const root = new THREE.Vector3(5, 8, -20);
function frame(yaw) {
  const r = (x, y, z) => new THREE.Vector3(x * Math.cos(yaw) + z * Math.sin(yaw), y, -x * Math.sin(yaw) + z * Math.cos(yaw));
  return { r, root };
}
let bad = 0, maxDist = 0, minY = Infinity, nan = 0, frames = 0;
const anchors = {
  left: root.clone().add(new THREE.Vector3(-0.2, 1.5, 0.14)),
  center: root.clone().add(new THREE.Vector3(0, 1.54, 0.22)),
  right: root.clone().add(new THREE.Vector3(0.2, 1.5, 0.14)),
};
const spheres = [
  { x: root.x, y: root.y + 1.44, z: root.z + 0.22, r: 0.17 },
  { x: root.x, y: root.y + 1.2, z: root.z + 0.21, r: 0.155 },
  { x: root.x, y: root.y + 1.0, z: root.z + 0.36, r: 0.25 },
  { x: root.x, y: root.y + 0.965, z: root.z + 0.36, r: 0.15 },
  { x: root.x, y: root.y + 0.37, z: root.z + 0.575, r: 0.39 },
];
function check(label, t) {
  const p = cape.mesh.geometry.attributes.position.array;
  let dmax = 0;
  for (let i = 0; i < p.length; i += 3) {
    if (!Number.isFinite(p[i]) || !Number.isFinite(p[i + 1]) || !Number.isFinite(p[i + 2])) { nan++; return; }
    const d = Math.hypot(p[i] - anchors.center.x, p[i + 1] - anchors.center.y, p[i + 2] - anchors.center.z);
    if (d > dmax) dmax = d;
    if (p[i + 1] < minY) minY = p[i + 1];
  }
  if (dmax > maxDist) maxDist = dmax;
  if (dmax > 2.6) { bad++; console.log('RUNAWAY', label, t.toFixed(2), 'dist', dmax.toFixed(2)); }
}
let t = 0;
for (const dt of [1 / 120, 1 / 60, 1 / 30]) {
  for (const [speed, steer, roll, boost] of [[0, 0, 0, 0], [7.4, 0, 0, 0], [10, 0, 0, 0], [17, 0, 0, 1], [9, 0.7, 0.35, 0], [9, -0.7, -0.35, 0], [0, 0, 0, 0], [17, 0.9, 0.45, 1]]) {
    for (let i = 0; i < Math.round(3 / dt); i++) {
      t += dt;
      cape.update({ dt, elapsed: t, anchors, spheres, speed, steer, roll, yaw, boosting: !!boost, braking: false, grounded: true, baseY: root.y });
      frames++;
      if (i % 10 === 0) check(`dt=${dt.toFixed(4)} v=${speed}`, t);
    }
  }
}
// dropped-frame burst (dt clamped to 0.05) + teleport
for (let i = 0; i < 20; i++) {
  t += 0.05;
  cape.update({ dt: 0.05, elapsed: t, anchors, spheres, speed: 12, steer: 0.2, roll: 0.1, yaw, boosting: false, braking: false, grounded: true, baseY: root.y });
  check('burst', t);
}
// teleport 30 m ahead along the path to real terrain height (auto-reset path)
const nx = root.x + 30, nz = root.z - 20;
const ny = terrainHeight(nx, nz);
const shift = new THREE.Vector3(nx - root.x, ny - root.y, nz - root.z);
const moved = { left: anchors.left.clone().add(shift), center: anchors.center.clone().add(shift), right: anchors.right.clone().add(shift) };
const spheres2 = spheres.map((s) => ({ ...s, x: s.x + shift.x, y: s.y + shift.y, z: s.z + shift.z }));
const centerRef = moved.center;
function checkMoved(label) {
  const p = cape.mesh.geometry.attributes.position.array;
  let dmax = 0;
  for (let i = 0; i < p.length; i += 3) {
    if (!Number.isFinite(p[i]) || !Number.isFinite(p[i + 1]) || !Number.isFinite(p[i + 2])) { nan++; return; }
    const d = Math.hypot(p[i] - centerRef.x, p[i + 1] - centerRef.y, p[i + 2] - centerRef.z);
    if (d > dmax) dmax = d;
    if (p[i + 1] < minY) minY = p[i + 1];
  }
  if (dmax > maxDist) maxDist = dmax;
  if (dmax > 2.6) { bad++; console.log('RUNAWAY', label, t.toFixed(2), 'dist', dmax.toFixed(2)); }
}
for (let i = 0; i < 90; i++) {
  t += 1 / 60;
  cape.update({ dt: 1 / 60, elapsed: t, anchors: moved, spheres: spheres2, speed: 10, steer: 0, roll: 0, yaw, boosting: false, braking: false, grounded: true, baseY: ny });
  if (i % 5 === 0) checkMoved('teleport');
}
// explicit reset
cape.reset(moved, yaw);
for (let i = 0; i < 60; i++) {
  t += 1 / 60;
  cape.update({ dt: 1 / 60, elapsed: t, anchors: moved, spheres: spheres2, speed: 10, steer: 0, roll: 0, yaw, boosting: false, braking: false, grounded: true, baseY: ny });
  if (i % 5 === 0) checkMoved('reset');
}
const b = cape.getBounds();
console.log(JSON.stringify({ frames, nan, bad, maxDistFromAnchor: +maxDist.toFixed(2), minY: +minY.toFixed(2), groundY: root.y, finalBounds: { minY: +b.minY.toFixed(2), maxY: +b.maxY.toFixed(2) } }));
process.exit(nan || bad ? 1 : 0);
