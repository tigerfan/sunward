# SUNWARD — build architecture & team contract

A third-person 3D cycling odyssey in Three.js. Endless sunflower fields, rolling green hills,
a winding dirt path, towering power lines, a floating castle island in a raymarched volumetric
sky, Studio Ghibli-inspired golden-hour art direction, dynamic wind-swept vegetation, smooth
bicycle physics and a flowing red cape.

## Run / test

- Shared dev server: `http://127.0.0.1:5173/` (already running; Vite HMR).
- Screenshot helper (uses hardware-accelerated cached Chromium on Apple M4):
  - `node scripts/shot.mjs screenshots/my.png --url http://127.0.0.1:5173/ --wait 6000`
  - Options: `--w 1440 --h 900`, `--click "<selector>"`, `--press "KeyW:2500"`, `--eval "<js>"`.
  - Read images with the `read_image` tool.
- Add a temporary dev preview page under `dev/` if you want to test your module alone
  (e.g. `dev/sky.html` → `http://127.0.0.1:5173/dev/sky.html`). Do **not** modify `index.html`,
  `src/main.js`, `src/core/*` or other teammates' files.
- Each module must export the exact factory/API below and be importable without side effects.
- No network assets at runtime. Everything is procedural / local. `three@0.187` available.
  Do not add npm dependencies without asking the lead. Fontsource packages are installed.
- Target: 60 fps at 1440×900 on an Apple M4 (hardware WebGL2), no console errors, graceful
  fallbacks.

## Core world & aesthetic (read these first)

- `src/core/world.js` — single source of truth:
  - `pathX(z)`, `pathY(z)`, `pathFrame(z)` (forward is **−Z**; yaw convention below),
    `pathOffsetPoint(z, lateral)` (`lateral > 0` is rider's right).
  - `terrainHeight(x, z)`, `terrainNormal(x,z)`, `terrainSlope(x,z,dx,dz)`, `pathDistance(x,z)`.
  - `sunflowerField(x,z)` (0..1), `grassDensity(x,z,d)`, `treeMask(x,z)`.
  - `SUN_DIR` normalized world direction **towards the sun** (ahead-right, ~20° elevation).
- `src/core/noise.js` — hash, value noise, fbm, smoothstep, damp, wrapAngle.
- `src/core/theme.js` — palette, light, fog, bloom, wind constants.
- Sun is ahead-right (`SUN_DIR`), so the world is warm side/back-lit with long shadows toward
  the camera. Sky horizon should be warm cream/peach blending into saturated azure zenith.
- Fog: `FOG_COLOR 0xf3d8a9`, near 70, far 400. Far mountains & floating castle are **not**
  fogged (they carry their own atmospheric tinting); the castle stays ~330 m ahead so it is
  always a landmark on the horizon.

### Coordinates & rider conventions

- Rider position is world `(x, y, z)`; `y` = bike root height (ground + hop). Ground path y is
  `pathY(z)` ≈ 5–11 m.
- Forward vector for yaw: `(-sin(yaw), 0, -cos(yaw))` (same as a Three.js object facing its
  local −Z). At start `yaw ≈ -0.10 rad`, so the camera looks roughly down −Z.
- Bike/rider local model: **front is −Z**, up is +Y, right is +X, origin at ground contact
  between the wheels.

## Module ownership & contracts

### 1. Sky, mountains, floating castle — owner: `sky-architect`
Files: `src/world/sky.js`, `src/world/mountains.js`, `src/world/castle.js`.

- `sky.js`: `export function createSky(scene, renderer)` → `{ mesh, update(dt, elapsed, camera), setQuality(q) }`.
  - Sky dome (BackSide sphere radius ~4000, follows camera, frustumCulled false, depthWrite
    false, renderOrder very low).
  - Fragment shader: saturated azure→warm cream gradient, big low sun with glow near `SUN_DIR`,
    and **raymarched volumetric cumulus clouds** (slab above horizon, 3D fbm, directional light
    scattering + silver lining, wind drift, quality-scalable steps/octaves). Clouds must read as
    big luminous Ghibli cumulus, not gray noise. Also a high wispy layer / horizon haze if useful.
  - Output linear HDR colors (final pass tone-maps; renderer has toneMapping off). No fog.
  - Quality `q`: 0 low, 1 medium, 2 high.
- `mountains.js`: `export function createMountains(scene)` → `{ update(cameraPos, elapsed), setQuality(q) }`.
  - Layered distant ridge silhouettes (2–3 rings at 1100–2600 m) with hazy blue-violet/rose
    atmospheric colors, following camera x/z. They fill the horizon behind the playable terrain
    (terrain radius ~400 m, hidden by fog). No fog; painterly, subtle aerial perspective. Render
    below the sky and behind terrain.
- `castle.js`: `export function createFloatingCastle(scene)` → `{ group, update(dt, elapsed, playerPos, playerYaw), setQuality(q) }`.
  - Majestic floating castle island: huge rock base with layered underside, grassy crown, ivory
    castle with multiple towers, cobalt/teal conical roofs, gold finials, warm lit windows,
    red banners, a great luminous tree, a cascading waterfall off the edge (+ mist), orbiting
    rocks, and soft cloud puffs wrapping the base. Ghibli/Laputa energy.
  - Always stays ~330 m ahead along the path with a lateral offset so it sits beautifully in
    the opening composition (sun right, island left-of-centre/upper sky); smoothly follows the
    player, faces the viewer, gentle bob/drift, waterfall/flag animation. Exclude from fog
    (`material.fog = false` or custom shader) and tint for atmosphere; must not be clipped
    (camera far = 6000). Its geometry should read clearly at ~330 m; scale generously (island
    ~80–110 m across, towers to ~65 m tall above the island top) and sit high enough
    (~90–110 m above path) to feel majestic in the sky without hiding the road.
  - Materials: standard/vertex-colored or custom; should react nicely to the global sun +
    hemisphere light. Emissive windows, gold trim.

### 2. Terrain, path & vegetation — owner: `flora`
Files: `src/world/terrain.js`, `src/world/pathRibbon.js`, `src/world/vegetation.js`.

- `terrain.js`: `createTerrain(scene)` → `{ group, update(playerPos, dt), setQuality(q) }`.
  - Streamed chunk mesh around player: chunk size 90 m, radius 4 chunks (9×9), resolution ~48×48
    (adjust for perf). Heights/colors from `world.js`. Vertex colors: lush varying greens, warm
    golden patches, darker hollows, soil/verge under the road, occasional wildflower tint; tileable
    procedural grass detail texture (canvas) for close-up richness. MeshStandardMaterial (or
    enhanced via onBeforeCompile) with `receiveShadow = true`. Chunk generation must not hitch
    (queue/budget per frame is welcome). No visible seams.
- `pathRibbon.js`: `createPathRibbon(scene)` → `{ update(playerZ, dt), setQuality(q) }`.
  - A dynamic ribbon mesh following the path centerline with organic width ~5–6 m, sitting just
    above terrain (+0.05–0.1 m, polygonOffset), from ~140 m behind to ~430 m ahead, rebuilt/updated
    smoothly as the rider advances. Procedural seamless dirt texture with warm ochre/tan tones,
    darker wheel ruts, scattered pebbles, sunlit patches, soft irregular grass-blended edges
    (alpha fade), subtle normal/roughness richness. Must clearly read as a winding dirt path at
    all distances and never z-fight with terrain. Receive shadows.
- `vegetation.js`: `createVegetation(scene)` → `{ update(playerPos, dt, elapsed), setQuality(q) }`.
  - Instanced, chunk-streamed (ideal radius 3 chunks, fog hides edges), wind-animated in shaders:
    - **Sunflowers**: hero species. Stylized Ghibli sunflowers with thick green stems, leaves,
      big brown seeded centres, layered golden-yellow petals with orange bases, varied heights
      (1.5–3 m), natural clusters in `sunflowerField` bands (dense opening hillside, recurring
      fields along the route). Heads should face mostly up/toward the camera side so their yellow
      faces are visible from the chase camera (tilted toward +Z/up, slight sun-side cant and
      random yaw). Wind sway + head nod in vertex shader; per-instance tint variation. Near
      chunk sunflowers cast shadows (or shadow proxy if needed).
    - **Grass**: dense instanced tufts / blades near the path and across meadows, lush gradient
      greens with golden tips, rolling wind waves in shader, denser near path edges.
    - **Wildflowers**: small white/yellow/violet/poppy accents in the grass, instanced.
    - **Trees**: rounded broadleaf (multi-blob canopy, warm trunk) + tall poplar/cypress variants,
      placed on hills via `treeMask`, clear of the path (≥ 9 m), with wind sway in canopy and
      shadows; some clusters and a few landmark-scale trees near the opening view. Bushes too.
  - Keep draw calls and triangle counts sensible; vegetation chunks outside ~3 chunks radius
    should not exist. Balance density for beauty + perf. Set castShadow appropriately.
  - All vegetation must sit on `terrainHeight(x,z)` and avoid the road bed (`pathDistance`).

### 3. Cyclist, bicycle & red cape — owner: `rider`
Files: `src/entities/cyclist.js`, `src/entities/cape.js`.

- `cyclist.js`: `createCyclist(scene)` → `{ root, update(state, dt, elapsed), resetCape(), setQuality(q), getRiderHeight() }`.
  - Detailed, charming vintage bicycle (teal/cream frame, brass bell, whitewall tires, spoked
    wheels, leather saddle, fenders, front wicker basket with sunflowers, warm headlamp) and a
    stylized Ghibli-esque rider: straw hat with red ribbon, cream billowing shirt, dark trousers,
    boots, warm skin tones. Third-person view from behind is the hero angle; make it read
    beautifully from 360° too.
  - Local model faces −Z; origin at ground between wheels. `state` provided by main each frame:
    `{ x, y, z, yaw, slope, roll, speed, steer, pedal, grounded, boosting, braking, airPitch }`.
    `root.position.set(x,y,z)`, orientation yaw + terrain slope pitch (or airPitch), lean roll.
    Animate: wheel spin (matched to speed / wheel radius so it doesn't look skiddy), steering
    fork, crank/pedals + 2-bone IK legs pedaling, subtle torso/arm bob, hat ribbon flutter, wheel
    dust handled by main/ambient.
  - `cape.js`: `createCape(scene)` (or integrated) — real-time verlet cloth grid (~9×15) anchored
    at the rider's shoulders, heavy enough to drape when stopped and billow dramatically behind
    when riding (relative wind = wind − rider velocity + turbulent gusts + gravity + lift).
    Crimson red with warm rim-lit shading, subtle folds, golden hem/trim and a small sun clasp;
    double-sided, casts shadow. Must be smooth, stable at all speeds, and look glorious from the
    chase camera. `update` handles cape simulation to match `state`; anchor computed from rider
    world transforms. No clipping through the ground.
  - Cast shadows on bike/rider/cape. Keep total triangles modest (< 80k).

### 4. Power lines, ambient life & collectibles — owner: `infra`
Files: `src/world/powerlines.js`, `src/world/ambient.js`, `src/world/collectibles.js`, `src/world/landmarks.js` (stretch).

- `powerlines.js`: `createPowerLines(scene)` → `{ update(playerZ, elapsed, dt), setQuality(q) }`.
  - Towering steel lattice transmission pylons (30–38 m tall) marching along the right side of
    the route (lateral +24–30 m, spacing ~95–110 m), with 3–4 sagging catenary cables per span,
    insulators and crossarms. Strong, iconic Ghibli silhouettes against the sky, dark steel
    with warm rim light; cast shadows near the rider. Stream smoothly around playerZ. Must not
    collide with the path or tower over the rider too closely. Add a second, lower rustic wooden
    telegraph-pole line on the left at some stretches if it improves composition.
- `ambient.js`: `createAmbient(scene)` → `{ update(dt, elapsed, playerPos, camera, state), setQuality(q), burst(position) }`.
  - Drifting dandelion seeds / golden pollen motes, occasional wind-blown petals, butterflies
    near flower fields, distant bird flocks (and birds circling the castle if shared position is
    exported/passed), soft sun motes. `burst(pos)` spawns a golden sparkle burst for pickups.
    Everything animated & wrapping around the player; lightweight.
- `collectibles.js`: `createCollectibles(scene)` → `{ update(dt, elapsed, playerPos, onCollect), reset(), setQuality(q) }`.
  - Endless stream of glowing "sunpetals" floating along the path and occasionally arcing into
    the fields (first one visible soon after start), gently bobbing/spinning with warm halo and
    sparkle. Auto-collect within ~2.4 m; call `onCollect({ position, value })`; animate a happy
    collect pop. Deterministic by section along z; recycle around player. Should feel rewarding
    and guide the rider forward.
- `landmarks.js` (stretch, only after above are solid): a tall windmill on a hill near the
  opening stretch (rotating sails, stone base, wooden cap; placed via world.js terrain height),
  maybe a tiny stone bridge or hot-air balloon. Export `createLandmarks(scene)` → `{ update(dt, elapsed, playerPos), setQuality(q) }`.

### 5. UI, title, HUD & procedural audio — owner: `ui-audio`
Files: `src/ui/ui.js`, `src/ui/style.css` (imported by ui.js), `src/audio/soundscape.js`.
Do not touch index.html / main.js. Root containers: `#ui-root` exists in DOM; canvas is `#scene`.

- `ui.js`: `export function createUI(callbacks)` with callbacks:
  `{ onStart, onResume, onRestart, onToggleSound, onCycleCamera, onQualityChange, onToggleHud }`.
  Returns:
  `{ setLoading(progress, label), ready(), showTitle(), beginRide(), setPaused(bool), setMuted(bool), setCameraMode(name), setQuality(q), setHud(data), collectPulse(), toast(text), setHudVisible(bool), setPhotoMode(bool) }`.
  - `setHud(data)` accepts `{ speedKmh, distanceM, petals, boost, boosting, onPath, elapsed }`.
  - Must be visually stunning & cohesive: Ghibli storybook warmth, elegant serif display
    (Cormorant Garamond), clean sans (Outfit), handwritten accent (Caveat) — all locally from
    `@fontsource/*` imported in JS/CSS. Cream parchment, deep forest ink, sunflower gold, cape red,
    sky blue accents, soft grain, subtle animations. Not generic glassmorphism.
  - **Loading**: warm sun emblem + "Waking the hills…" progress.
  - **Title screen**: gorgeous cinematic title treatment over the live 3D scene (semi-transparent
    vertical gradient scrims, not a solid block so the vista shows): "SUNWARD" / "An Endless Ride
    Through the Golden Hills", short evocative copy, primary "Begin the Ride" button, secondary
    "How to ride" controls (WASD/arrows, Shift boost, Space hop, drag to look, wheel zoom, C camera,
    M sound, Esc pause, H hide HUD), sound toggle, quality selector, tiny credits line. Must be
    keyboard accessible (Enter/Space starts) and responsive (desktop-first, 1440×900, works at
    1280×720 and mobile landscape; touch controls optional if cheap).
  - **HUD**: minimal, elegant, unobtrusive: top-left wordmark + journey distance; top-right
    sunpetal count with icon; bottom-right circular speed gauge (km/h) drawn with SVG/CSS; bottom
    center slim "wind" boost bar + subtle control hints that fade after ~12 s; surface indicator
    (path/meadow) subtle. Smooth transitions, tabular numbers. `H` hides HUD (photo mode).
  - **Pause overlay**: "A moment of stillness" with Resume, Restart ride, sound, camera mode,
    quality; controls reference. Esc toggles.
  - Must not capture pointer events over the canvas when HUD-only (`pointer-events:none` except
    interactive controls) so mouse camera orbit works.
- `soundscape.js`: `export function createSoundscape()` → `{ start(), setMuted(bool), setPaused(bool), setSpeed({ speed, onPath, boosting }), collect(), boostStart(), jump(), land(), stop(), isStarted() }`.
  - Fully procedural Web Audio (no files): warm Ghibli-ish pastoral score (soft felt piano /
    harp-like plucks, airy pad, gentle chord progression in D or G major, 70–90 bpm, sparse,
    loopable, never annoying), wind bed modulated by speed, faint freewheel whirr, occasional
    birdsong, delicate chime on sunpetal pickup, airy whoosh on boost, soft thud on landing.
    Must handle browser autoplay (only start on user gesture), graceful no-AudioContext fallback,
    clean mute/pause. Master gain conservative; no clicks.

### 6. Lead / integration
Owns: `index.html`, `src/main.js`, `src/game/*`, `src/render/*`, `src/core/*`, `scripts/*`, final
camera, lighting, post-processing, physics, wiring, visual polish, QA.

## Collaboration rules

- Stay inside your owned files. Need a shared change? Message `lead`.
- Shared dev server is running on `http://127.0.0.1:5173/`; Vite serves `dev/*.html` too. Build
  a focused preview page for your module while developing. Screenshot with `scripts/shot.mjs`
  and inspect with `read_image`.
- First deliverable: a working, good-looking first version of every owned module promptly, then
  iterate on visual quality. Report back with: what works, how to preview, known gaps, perf notes.
- Never leave broken imports or syntax errors in shared files. Keep exports stable.
- Test after changes (`node scripts/shot.mjs` or `npm run build`) and check browser console via
  the screenshot helper's console output.
