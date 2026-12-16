# SUNWARD

### An Endless Ride Through the Golden Hills

A third-person 3D cycling odyssey in Three.js, painted in a vibrant Studio Ghibli-inspired golden hour. Ride a winding dirt trail through forever-sunflower fields and rolling green hills, beneath towering lattice power lines, toward a majestic floating castle island adrift in a raymarched volumetric sky.

Everything you see and hear is generated procedurally at runtime — terrain, path, sunflowers, grass, trees, clouds, castle, cyclist, cape, music and sound. No external art or audio assets are loaded.

![SUNWARD title screen](screenshots/gallery/01-title.png)

---

## ▶ Play online now

### **[https://tigerfan.github.io/sunward/](https://tigerfan.github.io/sunward/)**

No install, no sign-up — open the link in a desktop browser (Chrome, Edge, Safari or Firefox with WebGL2), click **Begin the Ride**, and hold **W** to ride into the golden hills.

**在线试玩：[tigerfan.github.io/sunward](https://tigerfan.github.io/sunward/)** · 无需安装，打开即玩；推荐桌面版 Chrome / Edge / Safari（支持 WebGL2），按 **W** 即可沿小路骑行。

- GitHub repository: **[github.com/tigerfan/sunward](https://github.com/tigerfan/sunward)** (public)
- Offline single-file version: [`sunward.html`](sunward.html) — double-click to play with no network or server.

---

## Play locally

### Option A — just double-click (no server needed)

Open **[`sunward.html`](sunward.html)** — a single self-contained 1.8 MB file that bundles the app, CSS and fonts and runs straight from disk (`file://`). No install, no server, no CORS issues. It is rebuilt automatically by `npm run build`.

> If you open the project's `index.html` straight from disk instead, it automatically forwards to `sunward.html` (Vite's ES-module entry cannot run under `file://`, which is what causes the “blocked by CORS policy” message). Both paths now work offline with a clean console.

### Option B — dev server (hot reload)

Requires Node 20+ (built and tested on Node 26, macOS Apple Silicon).

```bash
npm install
npm start          # starts Vite and opens http://127.0.0.1:5173
# or: npm run dev  # http://127.0.0.1:5173
```

### Option C — production build

```bash
npm run build      # writes dist/ and refreshes sunward.html
npm run preview    # http://127.0.0.1:4173
```

### Deploying the public demo

The live site is served by GitHub Pages from the `gh-pages` branch of [tigerfan/sunward](https://github.com/tigerfan/sunward). To rebuild and publish:

```bash
npm run deploy     # builds dist/ (relative paths), pushes it to gh-pages
```

`vite.config.js` uses `base: './'`, so the exact same `dist/` works at a domain root, under `/sunward/` on GitHub Pages, or behind any static file server.

Click **Begin the Ride** (or press **Enter** / **Space**). The title screen is a live shot: the rider is already gently rolling down the trail while the camera drifts, so the world is fully alive before you take the handlebars.

> Desktop-first. The interface, HUD and title adapt cleanly to 1280×720, narrow portrait and phone landscape, but riding uses the keyboard. Any Chromium-based browser with WebGL2 is recommended.

### Controls

| Input | Action |
| --- | --- |
| **W / ↑** | Pedal |
| **S / ↓** | Brake |
| **A D / ← →** | Steer (lean into turns) |
| **Shift** | Tailwind boost — spends the wind meter; sunpetals refill it |
| **Space** | Hop |
| **Mouse drag** | Orbit / look around (recenters while riding) |
| **Scroll** | Zoom camera |
| **C** | Cycle camera: Chase → Cinematic → Low & Fast → Vista |
| **R** | Reset to the nearest point on the trail |
| **M** | Mute / unmute |
| **H** | Photo mode (hides HUD and UI; **Esc** or **H** exits) |
| **Esc / P** | Pause (“A Moment of Stillness”) |
| **Enter** | Start from the title (or resume from pause when not focused on a control) |

A gentle lane-assist nudges the heading along the trail whenever you are not steering and are on the road, so holding **W** is enough to enjoy the curves — steer freely to leave the path and explore the hills. Off the road, rolling resistance and slope gravity slow you down; sunpetal trails occasionally branch into the fields.

### The ride

- **Journey** — endless trail (`z → −∞`), milestone toasts and location names (Goldenwind Rise → Gullwind Fields → The Old Pylons → Larkspur Meadow → Sunflower Reach → Castleview Rise → Windmill Downs → The Far Hills), distance and sunpetal counters.
- **Sunpetals** — crisp golden blossom pickups in deterministic groups along the trail (opening trail, weaves, jump arcs, clusters, slaloms, sun-flower field detours). Collecting pops them with a sparkle burst and refills the Tailwind meter.
- **Tailwind** — hold Shift for a 70+ km/h sprint with a wider FOV, wind-streak lines, extra cape billow and a whoosh.
- **Small moments** — windmills turning on the hills, a striped hot-air balloon, butterflies, V-formation bird flocks, birds circling the floating castle, drifting dandelion seeds and pollen, wind-blown petals, long golden-hour shadows, and a breathing living world that streams seamlessly around you in both directions.

![Riding the sunflower trail](screenshots/gallery/02-cruise.png)

---

## Gallery

| | |
| --- | --- |
| **Tailwind boost** — 70+ km/h, wind streaks, sunpetals | **Hop** — across the trail at speed |
| ![Boost](screenshots/gallery/03-boost.png) | ![Hop](screenshots/gallery/04-hop.png) |
| **Cinematic camera** — the castle, power lines and winding road | **Low & Fast** — the red cape at full sail |
| ![Cinematic](screenshots/gallery/05-cinematic.png) | ![Low & Fast](screenshots/gallery/06-low-and-fast.png) |
| **Vista** — the wide rolling-hill panorama | **Meadow** — leave the road and explore |
| ![Vista](screenshots/gallery/07-vista.png) | ![Meadow](screenshots/gallery/08-meadow.png) |
| **Orbit look** — drag around to meet the rider | **The road ahead** — castle at 240 m |
| ![Orbit front](screenshots/gallery/09-orbit-front.png) | ![Route 240](screenshots/gallery/10-route-240.png) |
| **Still endless** — 520 m in, a new view | **Photo mode** — HUD hidden |
| ![Route 520](screenshots/gallery/11-route-520.png) | ![Photo mode](screenshots/gallery/13-photo-mode.png) |
| **Pause** — “A Moment of Stillness” | **Quality presets** — Low / Medium / High |
| ![Pause](screenshots/gallery/12-pause.png) | ![Quality medium](screenshots/gallery/14-quality-medium.png) |

<p align="center">
  <img src="screenshots/gallery/15-title-1280.png" width="62%" alt="Title at 1280x720" />
  <img src="screenshots/gallery/16-title-mobile.png" width="20%" alt="Title on mobile" />
  <img src="screenshots/gallery/17-hud-mobile.png" width="20%" alt="HUD on mobile" />
</p>

More captures, including the full automated QA sequence, live in [`screenshots/final`](screenshots/final).

---

## What is in the world

### Sky, clouds and distance
- **Raymarched volumetric cumulus** — a separate half-float cloud pass renders billowing cumulus towers into a quality-scaled render target. A bounded raymarch integrates 3D fbm + billow density, with a two-tap sun-shadow march for warm sunlit crowns, blue-violet bases and backlit silver rims. Hero clusters are hand-placed in the opening sky and procedural puffs fill the other 360°; wind drifts the cloud field.
- **A low golden sun** at 13.7° elevation, 30.7° right of forward, with a warm corona, soft crepuscular streaks and a warm-cool sky gradient (deep azure zenith → azure mid → peach-cream horizon). A soft highlight knee keeps the sky and clouds under the bloom threshold so only the sun and real emissives bloom.
- **Three layered mountain ridge rings** at ~1.0–2.9 km, painted in cool hazy blue-violet with warm sun-facing rims and snow catches, following the rider and dissolving into the fog line.
- **Floating castle island** — a fully modelled Laputa-inspired island that follows 330 m ahead of the rider: faceted ochre/umber rock base with crags, roots and vines; a grassy crown with pond, rill, gardens and a great luminous tree; an ivory keep with a dominant spire, eight varied towers, gatehouse, curtain walls, arched bridge, crenellations, rose window and warm glowing arched windows; cobalt/teal bell-cast roofs with gold finials; eleven waving crimson banners; a waterfall spilling into mist; soft cloud puffs hugging the base; orbiting rocks and small warm birds circling the towers. It faces the rider, bobs gently, is fog-exempt and carries its own atmospheric tint. 40.4k tris, 15 draw calls.

### Land & vegetation
- **Winding dirt trail** — an authored spline of heading knots (a gentle sunward opening sweep, then graceful S-bends and a periodic endless tail), integrated once into a lookup table. The trail has an organic-width ribbon mesh with a procedural 1024² dirt texture: warm ochre tones, twin wheel ruts, pebbles, dust highlights, grass-feathered alpha edges and near-field texture, rebuilt as you ride.
- **Rolling hills** — analytic heightfield: gentle path corridor blended into coherent low-frequency hills and micro-relief; 9×9 streamed terrain chunks (90 m, biased ahead) with vertex-colour greens/gold/soil, an anisotropic world-space painted grass mask (blade strokes, clumps, dry patches, wildflower specks), and a rock tint on steep slopes.
- **Sunflower fields** — instanced, 1.5–2.6 m tall Ghibli sunflowers with curved stems, leaves, layered cupped golden petals, seeded spiral centres and green bracts. Three LODs (230 / 110 / 23 tris), wind sway and head nods in the vertex shader, per-instance tint, near-chunk shadows, and heads turned toward the approaching rider on bends. They frame the opening hillside and recur in belts all along the route.
- **Lush ground cover** — 40k+ instanced grass tufts (7 thin blades, deeper green bases, golden-lime tips, wind waves, dense path fringes), subtle wildflowers, and low bushes.
- **Trees** — rounded broadleaf canopies (multi-blob, mottled vertex shading, wind sway) and columnar cypress/poplars, placed in groves and hero landmark spots clear of the road, casting long shadows.
- **Power lines** — towering instanced steel lattice pylons (30–38 m, three crossarm tiers, insulators, footings) stride along the right side of the trail at 102 m spacing with seven sagging catenary cables per span and a warm Fresnel rim; they stream symmetrically around the rider and cast long golden-hour shadows.
- **Landmarks** — a hero windmill on the right hillside (stone tower, timber cap, turning lattice sails, gallery, glowing windows, flower garden), a second windmill further along, a near left-bank mill, repeats every 350 m and a striped hot-air balloon drifting over the hills.
- **Ambient life** — GPU pollen and dandelion seeds, wind-blown petals that fade near the camera, butterflies along the path, bird flocks in V formation, birds circling the castle, and boost wind streaks.

![Photo mode vista](screenshots/gallery/13-photo-mode.png)

### Rider, bicycle and cape
- **Vintage bicycle** — deep-teal clearcoat frame with curved tubes, cream fenders and head bands, whitewall tyres, chrome rims and 18-spoke wheels, chainring/crank/pedals with reflectors, brass bell and head badge, swept bars with leather grips, sprung tan leather saddle, rear reflector, warm flickering headlamp and a wicker basket with linen liner holding four miniature sunflowers.
- **Rider** — straw hat with red ribbon and fluttering tails, cream billowing shirt, cross-body strap and hip satchel, dark-teal trousers, cuffed brown boots and a simple friendly face. A 2-bone IK rig solves pedalling legs to the pedals and arms to the grips, with idle breathing, pedal sway, torso twist, head look-into-turn, a boost tuck and basket-flower nods.
- **Flowing red cape** — real-time Verlet cloth (11×16 = 176 particles, fixed 1/120 s substeps, 6 constraint iterations at High) anchored at the collarbones and centre back. Forces include gravity, speed-scaled relative wind, quadratic drag, updraft lift, turn/roll centrifugal swing, turbulence and hem flutter; collisions use five world-space spheres (torso, hips, saddle, rear wheel) and the terrain; an asymmetric sail guide fans it into a broad crimson wing at speed while letting it drape naturally when idle. Rich crimson vertex shading with wine-dark creases, double-sided, cast shadows, gold perimeter trim and a gold sun clasp. Stable across 5,040 test frames at 1/120–1/30 s, 0–17 m/s and turns.
- **Physics** — throttle, braking, slope gravity (path slope ±~8%, hills steeper), surface-dependent rolling resistance and drive (dirt path, meadow, sunflower field), speed-sensitive steering and lean, hop with airtime and landing impulse, boost drain/regeneration and smooth damped camera following. Rider + bike + cape: ~31k tris.

### Interface & sound
- **Storybook UI** — parchment, ink, sunflower gold and cape crimson; Cormorant Garamond / Outfit / Caveat bundled locally. Loading screen, live title over the 3D vista with a left-side cream wash, “How to ride” field guide, quality and sound toggles; minimal HUD with distance and place name, sunpetal counter, circular speed gauge and Tailwind bar; pause card; photo mode; toast notifications; focus management, inert/aria states and reduced-motion support.
- **Procedural soundscape** — pure Web Audio: a warm D-major 16-bar pastoral loop at 80 bpm (felt piano melody, harp arpeggios, airy pad, bass, shimmer, occasional birds and far wind chimes) through shared convolution reverb and a gentle compressor, plus a speed-driven stereo wind bed and freewheel whirr, sunpetal chime, boost whoosh, jump and landing thuds. Starts only on the Begin the Ride gesture; pause ducks music while keeping soft wind; mute is click-free.

---

## Rendering & performance

- **Three.js r187**, WebGL2, Vite 8.
- **Post pipeline**: HDR rendering into a 4× MSAA half-float render target → UnrealBloom (tight: strength 0.24, radius 0.34, threshold 1.02, so only the sun disc and emissives glow) → custom final pass with ACES filmic tone mapping, storybook split-tone grade (cool lifted shadows, honey highlights), saturation, gentle S-curve, soft vignette, fine grain and dithering.
- **Lighting**: warm low directional sun with 2048² PCF shadow map following the rider (140 m frustum), hemisphere sky/ground fill, a cool opposite-side fill, ambient; ACES exposure 0.94. Fog 85→430 m in warm haze; sky, mountains and castle are fog-exempt and grade themselves into the atmosphere.
- **Quality presets** — Low / Medium / High (title and pause selectors, or `?quality=0|1|2`): scale vegetation counts and LOD switches, flower/grass shadow casting, tree LODs, terrain resolution, sky cloud RT resolution/steps/octaves, cape constraint iterations and bloom/grain.
- **Streaming** — terrain, path ribbon, vegetation, power lines, landmarks, collectibles and castle all stream around the rider with no loading screens; initial fill completes during the title/loading fade.

Measured on Apple M4, 1440×900, headless Chromium (Metal ANGLE), production build:

| Setting | Typical scene | Frame rate |
| --- | --- | --- |
| High (default) | ~2.2–3.2M tris, ~440–480 draw calls | **56–60 fps** (58–60 in clean runs) |
| Medium | ~1.7–2.1M tris | ~59 fps |
| Low | ~0.6–0.7M tris | 50–55 fps under shared load, higher when quiet |

Production boot-to-title is ~0.8–1.0 s on the same machine. (The build box was shared with other browser workloads during profiling, so measurements varied by ±20 fps; the clean-run figures above are representative.)

---

## Architecture

```
index.html                 Vite entry (auto-forwards to sunward.html if opened via file://)
sunward.html               self-contained offline build — double-click to play, no server needed
vite.config.js             main Vite build (relative base for GitHub Pages)
vite.standalone.config.js  Vite config for the single-file IIFE bundle
scripts/build-standalone.mjs  inlines app + CSS + fonts into sunward.html
scripts/deploy-pages.sh    builds dist/ and publishes it to the gh-pages branch
src/main.js                orchestration: boot, loops, physics wiring, camera, HUD, audio, input, debug API
src/core/
  noise.js                 deterministic hash/value noise/fbm helpers
  world.js                 trail spline, terrain height/normal/slope, biome masks, SUN_DIR
  theme.js                 palette, lighting, fog, bloom, wind constants
src/render/post.js         HDR composer, UnrealBloom, custom ACES + grade final pass
src/game/
  player.js                bicycle physics: drive, braking, slope gravity, lean, hop, boost
  camera.js                chase/orbit/zoom, 4 camera modes, title orbit, terrain avoidance
  input.js                 keyboard + mouse drag/zoom
src/world/
  sky.js                   sky dome, raymarched volumetric cloud pass, sun, cirrus
  mountains.js             layered ridge rings
  castle.js                floating castle island
  terrain.js               streaming terrain chunks + painted detail mask
  pathRibbon.js            dynamic dirt trail ribbon + procedural texture
  vegetation.js            instanced sunflowers, grass, wildflowers, bushes, trees (+LODs, wind)
  powerlines.js            instanced lattice pylons + dynamic catenary cables
  collectibles.js          endless sunpetal blossoms, collection, bursts
  ambient.js               pollen/seeds/petals/butterflies/birds/boost streaks
  landmarks.js             windmills + hot-air balloon
src/entities/
  cyclist.js               bicycle + rider model, IK, animation, cape wiring
  cape.js                  Verlet cloth + gold trim
src/ui/{ui.js,style.css}   loading/title/HUD/pause/photo/toasts + full visual system
src/audio/soundscape.js    procedural music & SFX (Web Audio)
```

Dev preview stages (also served by Vite) for inspecting modules in isolation:
`/dev/sky.html` (sky, mountains, castle), `/dev/flora.html` (terrain, path, vegetation), `/dev/rider.html` (cyclist & cape), `/dev/infra.html` (power lines, collectibles, ambient, landmarks), `/dev/ui.html` (UI over a mock vista). See [`ARCHITECTURE.md`](ARCHITECTURE.md) for the module contracts and tuning notes.

### Debug / test hooks

- `window.__SUNWARD__` — `stats()`, `start()`, `restart()`, `pause()`, `resume()`, `setQuality(q)`, `setCamera(i)`, `cycleCamera()`, `teleport(z)`, `player`, `state`, `cam`, `modules`, `scene`, `camera`.
- `window.__UI__`, `window.__AUDIO__` (UI/audio debug handles), `window.__PREVIEW__` on the sky preview page.

### Verification

- **Production QA** — `npm run build && npm run preview`, then `node scripts/qa.mjs --url http://127.0.0.1:4173/ --outdir screenshots/final`: boot, title, click-start, cruise, boost, hop, all four cameras, off-road, mouse orbit, mute, teleports to −240 m and −520 m, pause, quality switch, photo mode, sustained FPS and restart. **All steps pass, console clean**; report at [`screenshots/final/report.json`](screenshots/final/report.json).
- **Live GitHub Pages demo** — after deploying `gh-pages`, opened **https://tigerfan.github.io/sunward/** in Chromium: boots to title in ~1 s, rides at ~48 km/h (~63 fps, High, 1440×900), collects sunpetals and runs with a **clean console** (`screenshots/final/28-github-pages-live-title.png`, `29-github-pages-live-ride.png`). The same `dist/` was also verified under a local `/sunward/` subpath.
- **Offline / file:// play** — opened `sunward.html` directly from disk in Chromium: boots to title, starts a ride, collects sunpetals and reaches 48 km/h with a **clean console**. Opening `index.html` from disk forwards to `sunward.html` and also boots cleanly (`screenshots/final/23-standalone-file-title.png`, `24-standalone-file-ride.png`, `25-index-file-redirect.png`).
- **UI/audio live contract** — `node dev/ui-live-test.mjs` (dev server): **26/26** checks pass (CTA, keyboard focus guard, audio signal RMS/peak, pause ducking, camera/quality/sound controls, photo mode, restart, console clean).
- **UI unit/preview** — `node dev/ui-test.mjs`: 86/86 pass (states, focus, audio graph, API edge cases, reduced motion, responsive bounds).
- **Input edge cases** — `node scripts/edge-test.mjs`: Enter-start, mute, orbit + recenter, wheel zoom, photo Esc, pause H-ignore, pause quality button, R reset — all pass.
- **Cape stability** — `node dev/rider-cape-stability.mjs`: 5,040 simulated frames across dt 1/120–1/30, speeds 0–17 m/s, turns, dropped frames and teleports; zero NaN/runaway/ground penetration.
- **Screenshots** — `node scripts/shot.mjs <out.png> [--url ... --click ... --press ...]`; performance — `node scripts/perf.mjs`.

---

## Notes & known limitations

- **Controls are keyboard + mouse**; the UI adapts to phones for viewing/title/HUD, but there are no touch driving buttons. A gamepad or touch control layer would be a natural next step.
- **Audio** was verified numerically in headless Chromium (levels, peaks, graph state, ducking, mute) but not auditioned by ear in this environment. Mix constants are grouped at the top of `src/audio/soundscape.js`.
- **Idle cape**: at rest, the long crimson cloak drapes over the saddle and rear wheel (intentional), hiding most of the wheel until you ride.
- **Pylons and the castle**: both stream independently; a pylon periodically crosses in front of the distant island as you ride. It is treated as a framing motif rather than collision-avoided.
- **Sky** is deliberately painterly/soft: cumulus are raymarched at a quality-scaled target resolution with a 9-tap filter to keep the whole scene at 60 fps; the cloud billows are soft-edged rather than crisp photoreal.
- **Endlessness**: the authored trail table spans 20 km ahead and 2 km behind the start; past that the path extrapolates smoothly and the world keeps streaming indefinitely.
- **Playwright scripts** point at the Chromium build cached in `~/Library/Caches/ms-playwright/chromium-1228`; set `CHROME_EXE` to override.
- **Opening `index.html` directly from disk** works by forwarding to `sunward.html`; the Vite entry itself needs HTTP (`npm start` / `npm run preview`). For the smoothest offline launch, open `sunward.html` directly.
- **`sunward.html`** is ~1.8 MB because all locally bundled font weights are inlined as data URLs; it needs no network connection.

---

Built as a collaborative Agent Teams project: lead/integration, sky/mountains/castle, flora, rider/cape, infrastructure/ambient, UI/audio — with Three.js r187 and locally bundled fonts. Every hill, cloud, sunflower, brick and note is procedural.

**Links:** [▶ Play online](https://tigerfan.github.io/sunward/) · [GitHub: tigerfan/sunward](https://github.com/tigerfan/sunward) · [Offline single file](sunward.html)
