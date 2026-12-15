// SUNWARD — storybook interface: loading, title, HUD, pause, photo mode.
// Renders into #ui-root, above the #scene canvas.
//
// API: createUI(callbacks) -> {
//   setLoading(progress, label), ready(), showTitle(), beginRide(),
//   setPaused(bool), setMuted(bool), setCameraMode(name), setQuality(q),
//   setHud(data), collectPulse(), toast(text), setHudVisible(bool),
//   setPhotoMode(bool)
// }
//
// Callbacks: { onStart, onResume, onRestart, onToggleSound, onCycleCamera,
//              onQualityChange, onToggleHud } — all optional / guarded.

import '@fontsource/cormorant-garamond/latin-500.css';
import '@fontsource/cormorant-garamond/latin-600.css';
import '@fontsource/cormorant-garamond/latin-600-italic.css';
import '@fontsource/cormorant-garamond/latin-700.css';
import '@fontsource/outfit/latin-400.css';
import '@fontsource/outfit/latin-500.css';
import '@fontsource/outfit/latin-600.css';
import '@fontsource/outfit/latin-700.css';
import '@fontsource/caveat/latin-500.css';
import '@fontsource/caveat/latin-600.css';
import '@fontsource/caveat/latin-700.css';
import './style.css';

// ── Small helpers ────────────────────────────────────────────────────────────
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const sym = (id, cls) =>
  `<svg class="sw-ic${cls ? ' ' + cls : ''}" aria-hidden="true" focusable="false"><use href="#${id}"></use></svg>`;

const QUALITY_NAMES = ['Low', 'Medium', 'High'];
const GUIDE_KEYS = [
  { caps: [['W', 'S'], ['↑', '↓']], label: 'Pedal & brake' },
  { caps: [['A', 'D'], ['←', '→']], label: 'Steer' },
  { caps: [['Shift']], label: 'Tailwind boost' },
  { caps: [['Space']], label: 'Hop' },
  { caps: [['Drag']], label: 'Look around' },
  { caps: [['Scroll']], label: 'Zoom' },
  { caps: [['C']], label: 'Camera' },
  { caps: [['M']], label: 'Sound' },
  { caps: [['Esc']], label: 'Pause' },
  { caps: [['H']], label: 'Hide HUD' },
];

// Region names for the HUD. The first stretch mirrors main.js's MILESTONES so
// the location under the distance changes in step with the milestone toast;
// after the last milestone the road keeps naming its own hills.
const LOCATIONS = [
  { at: 0, name: 'Goldenwind Rise' },
  { at: 300, name: 'Gullwind Fields' },
  { at: 650, name: 'The Old Pylons' },
  { at: 1000, name: 'Larkspur Meadow' },
  { at: 1400, name: 'Sunflower Reach' },
  { at: 1800, name: 'Castleview Rise' },
  { at: 2300, name: 'Windmill Downs' },
  { at: 2800, name: 'The Far Hills' },
  { at: 3400, name: 'The Floating Castle' },
  { at: 4100, name: 'Lark’s Ascent' },
  { at: 4900, name: 'The Sunward Sea' },
];

function locationFor(distance) {
  const d = Math.max(0, distance || 0);
  const lastAt = LOCATIONS[LOCATIONS.length - 1].at;
  if (d >= lastAt) {
    const extra = Math.floor((d - lastAt) / 780);
    const idx = (LOCATIONS.length - 1 + extra) % LOCATIONS.length;
    return LOCATIONS[idx].name;
  }
  let name = LOCATIONS[0].name;
  for (let i = 0; i < LOCATIONS.length; i++) {
    if (d >= LOCATIONS[i].at) name = LOCATIONS[i].name;
    else break;
  }
  return name;
}

function formatDistance(m) {
  m = Math.max(0, +m || 0);
  if (m < 1000) return { value: String(Math.floor(m)), unit: 'm' };
  const km = m / 1000;
  return { value: km < 100 ? km.toFixed(1) : String(Math.round(km)), unit: 'km' };
}

function normalizeQuality(q) {
  if (typeof q === 'number' && isFinite(q)) return clamp(Math.round(q), 0, 2);
  if (typeof q === 'string') {
    const s = q.toLowerCase();
    if (s === 'low' || s === '0') return 0;
    if (s === 'medium' || s === 'med' || s === '1') return 1;
    if (s === 'high' || s === '2') return 2;
    const n = parseInt(s, 10);
    if (isFinite(n)) return clamp(n, 0, 2);
  }
  return 2;
}

function normalizeCamera(name) {
  if (name === undefined || name === null || name === '') return 'Cinematic';
  const s = String(name);
  return s.charAt(0).toUpperCase() + s.slice(1);
}

// ── SVG generators ───────────────────────────────────────────────────────────
function sunSymbol() {
  let rays = '';
  for (let i = 0; i < 16; i++) {
    const a = ((i * 22.5 - 90) * Math.PI) / 180;
    const long = i % 2 === 0;
    const r1 = long ? 20.5 : 22.4;
    const r2 = long ? 29 : 26.6;
    const x1 = (32 + Math.cos(a) * r1).toFixed(2);
    const y1 = (32 + Math.sin(a) * r1).toFixed(2);
    const x2 = (32 + Math.cos(a) * r2).toFixed(2);
    const y2 = (32 + Math.sin(a) * r2).toFixed(2);
    rays += `<path d="M${x1} ${y1}L${x2} ${y2}"/>`;
  }
  return `<symbol id="sw-sun" viewBox="0 0 64 64">
    <g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round">${rays}</g>
    <circle cx="32" cy="32" r="13.4" fill="url(#sw-gold)" stroke="#b37710" stroke-opacity=".55" stroke-width="1"/>
    <path d="M32 24.2a7.8 7.8 0 1 1-6.9 4.2" fill="none" stroke="#fff7dd" stroke-opacity=".85" stroke-width="1.9" stroke-linecap="round"/>
    <circle cx="32" cy="32" r="1.6" fill="#fff7dd" fill-opacity=".85"/>
  </symbol>`;
}

function gaugeTicks() {
  let out = '';
  const total = 30;
  for (let i = 0; i <= total; i++) {
    const major = i % 5 === 0;
    const a = ((135 + (270 * i) / total) * Math.PI) / 180;
    const r1 = major ? 69.5 : 72.5;
    const r2 = 75.5;
    const x1 = (80 + Math.cos(a) * r1).toFixed(2);
    const y1 = (80 + Math.sin(a) * r1).toFixed(2);
    const x2 = (80 + Math.cos(a) * r2).toFixed(2);
    const y2 = (80 + Math.sin(a) * r2).toFixed(2);
    out += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"${major ? ' class="is-major"' : ''}/>`;
  }
  return out;
}

function guideItemsHTML() {
  return GUIDE_KEYS.map(({ caps, label }) => {
    const groups = caps
      .map((g) => g.map((c) => `<kbd class="sw-kbd">${c}</kbd>`).join(''))
      .join('<span class="sw-or">/</span>');
    return `<li class="sw-key"><span class="sw-key__caps">${groups}</span><span class="sw-key__label">${label}</span></li>`;
  }).join('');
}

function qualityButtonsHTML(idPrefix) {
  return QUALITY_NAMES.map(
    (name, i) =>
      `<button class="sw-seg__btn" type="button" role="radio" aria-checked="false" data-q="${i}" id="${idPrefix}-q${i}">${name}</button>`
  ).join('');
}

function iconsAndDefs() {
  return `<svg class="sw-defs" width="0" height="0" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id="sw-gold" x1="0" y1="0" x2="0.4" y2="1">
      <stop offset="0" stop-color="#ffe98f"/>
      <stop offset="0.42" stop-color="#ffc83d"/>
      <stop offset="1" stop-color="#e9a41b"/>
    </linearGradient>
    <linearGradient id="sw-petal-grad" x1="0.18" y1="0" x2="0.82" y2="1">
      <stop offset="0" stop-color="#fff2b8"/>
      <stop offset="0.34" stop-color="#ffd257"/>
      <stop offset="0.78" stop-color="#f2a71f"/>
      <stop offset="1" stop-color="#d98612"/>
    </linearGradient>
    <linearGradient id="sw-gauge-grad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ffe89a"/>
      <stop offset="0.5" stop-color="#ffc83d"/>
      <stop offset="1" stop-color="#f39a2a"/>
    </linearGradient>
    <linearGradient id="sw-cta-grad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffe071"/>
      <stop offset="0.48" stop-color="#ffc83d"/>
      <stop offset="1" stop-color="#efab1f"/>
    </linearGradient>
    <radialGradient id="sw-gauge-plate" cx="0.35" cy="0.22" r="0.95">
      <stop offset="0" stop-color="#35513d" stop-opacity=".86"/>
      <stop offset="0.55" stop-color="#243c2c" stop-opacity=".84"/>
      <stop offset="1" stop-color="#15281d" stop-opacity=".88"/>
    </radialGradient>
    <filter id="sw-glow" x="-80%" y="-80%" width="260%" height="260%">
      <feGaussianBlur stdDeviation="3" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>
  ${sunSymbol()}
  <symbol id="sw-petal" viewBox="0 0 32 32">
    <g transform="rotate(13 16 16)">
      <path d="M16 2.6c5.7 3.5 9.4 9.5 8.6 16.1-.7 5-4.1 8.7-8.6 10.4-4.5-1.7-7.9-5.4-8.6-10.4C6.6 12.1 10.3 6.1 16 2.6Z" fill="url(#sw-petal-grad)" stroke="#c88614" stroke-opacity=".58" stroke-width=".9"/>
      <path d="M16.2 8.4c2.5 3.5 3.1 8.7.5 13.9" fill="none" stroke="#fff4c8" stroke-opacity=".78" stroke-width="1.15" stroke-linecap="round"/>
      <path d="M12.4 11.2c-1.3 2-1.9 4.3-1.7 6.6" fill="none" stroke="#fff4c8" stroke-opacity=".5" stroke-width="1" stroke-linecap="round"/>
    </g>
  </symbol>
  <symbol id="sw-sparkle" viewBox="0 0 24 24">
    <path d="M12 1.6c.62 5.7 2.95 8.05 8.6 8.7-5.65.65-7.98 3-8.6 8.7-.62-5.7-2.95-8.05-8.6-8.7 5.65-.65 7.98-3 8.6-8.7Z" fill="currentColor"/>
  </symbol>
  <symbol id="sw-wind" viewBox="0 0 24 24">
    <g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M2.6 8.6h9.6a2.9 2.9 0 1 0-2.9-2.9"/>
      <path d="M2.6 12.9h14.6a3.1 3.1 0 1 1-3.1 3.1"/>
      <path d="M4.6 17.2h6.2a2.3 2.3 0 1 1-2.3 2.3"/>
    </g>
  </symbol>
  <symbol id="sw-sound-on" viewBox="0 0 24 24">
    <path d="M4 9.4h3.3L12 5.8v12.4l-4.7-3.6H4a1 1 0 0 1-1-1v-3.2a1 1 0 0 1 1-1Z" fill="currentColor"/>
    <g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
      <path d="M15.4 8.7a4.8 4.8 0 0 1 0 6.6"/>
      <path d="M18.3 6.1a8.4 8.4 0 0 1 0 11.8"/>
    </g>
  </symbol>
  <symbol id="sw-sound-off" viewBox="0 0 24 24">
    <path d="M4 9.4h3.3L12 5.8v12.4l-4.7-3.6H4a1 1 0 0 1-1-1v-3.2a1 1 0 0 1 1-1Z" fill="currentColor"/>
    <g fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round">
      <path d="M15.6 9.4l4.9 5.2M20.5 9.4l-4.9 5.2"/>
    </g>
  </symbol>
  <symbol id="sw-camera" viewBox="0 0 24 24">
    <g fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
      <path d="M3.6 8.3h3.1l1.5-2.1h7.6l1.5 2.1h3.1a1.4 1.4 0 0 1 1.4 1.4v8.1a1.4 1.4 0 0 1-1.4 1.4H3.6a1.4 1.4 0 0 1-1.4-1.4V9.7a1.4 1.4 0 0 1 1.4-1.4Z"/>
      <circle cx="12" cy="13.5" r="3.3"/>
    </g>
  </symbol>
  <symbol id="sw-arrow" viewBox="0 0 24 24">
    <g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M4.5 12h14.2"/>
      <path d="M13 5.8l6.2 6.2L13 18.2"/>
    </g>
  </symbol>
  <symbol id="sw-chevron" viewBox="0 0 24 24">
    <path d="M5.5 9.2 12 15.6l6.5-6.4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  </symbol>
  <symbol id="sw-enter" viewBox="0 0 24 24">
    <g fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
      <path d="M20 4.8v7.4a3.2 3.2 0 0 1-3.2 3.2H5"/>
      <path d="M9.2 11.2 5 15.4l4.2 4.2"/>
    </g>
  </symbol>
  <symbol id="sw-check" viewBox="0 0 24 24">
    <path d="M4.6 12.6 9.8 17.8 19.4 6.8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
  </symbol>
</svg>`;
}

// ── Templates ────────────────────────────────────────────────────────────────
function loadingHTML() {
  let stars = '';
  const seeds = [
    [8, 18, 2.2, 0], [14, 36, 1.4, 1.1], [22, 12, 1.6, 2.4], [31, 28, 1.2, 0.6],
    [67, 16, 1.8, 1.8], [76, 33, 1.3, 0.2], [86, 14, 2, 2.9], [92, 40, 1.3, 1.4],
    [42, 7, 1.2, 2.1], [58, 9, 1.5, 0.9],
  ];
  seeds.forEach(([x, y, r, d]) => {
    stars += `<span class="sw-loading__mote" style="left:${x}%;top:${y}%;width:${r * 2}px;height:${r * 2}px;animation-delay:${d}s"></span>`;
  });
  return `<section class="sw-loading sw-layer is-active" id="loading-screen" role="status" aria-label="Loading Sunward">
    <div class="sw-loading__bg" aria-hidden="true">
      <div class="sw-loading__sky"></div>
      <div class="sw-loading__sun"><span class="sw-loading__sun-core"></span></div>
      <div class="sw-loading__cloud sw-loading__cloud--a"></div>
      <div class="sw-loading__cloud sw-loading__cloud--b"></div>
      <div class="sw-loading__cloud sw-loading__cloud--c"></div>
      <div class="sw-loading__motes">${stars}</div>
      <svg class="sw-loading__hills" viewBox="0 0 1440 380" preserveAspectRatio="none">
        <defs>
          <linearGradient id="sw-lh-back" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8aa94d"/><stop offset="1" stop-color="#5b7f3c"/></linearGradient>
          <linearGradient id="sw-lh-mid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5d883e"/><stop offset="1" stop-color="#355c32"/></linearGradient>
          <linearGradient id="sw-lh-front" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3d6b35"/><stop offset="1" stop-color="#223f26"/></linearGradient>
        </defs>
        <path fill="url(#sw-lh-back)" d="M0 224 C 160 160, 320 178, 480 204 C 650 232, 780 160, 960 166 C 1130 172, 1290 200, 1440 176 L1440 380 L0 380 Z"/>
        <path fill="url(#sw-lh-mid)" d="M0 286 C 180 236, 360 252, 540 276 C 720 300, 860 240, 1040 246 C 1200 252, 1340 278, 1440 262 L1440 380 L0 380 Z"/>
        <path fill="url(#sw-lh-front)" d="M0 336 C 220 300, 430 316, 660 336 C 900 356, 1120 316, 1440 330 L1440 380 L0 380 Z"/>
        <g fill="#f7c53d" opacity=".92">
          <circle cx="210" cy="306" r="5"/><circle cx="246" cy="318" r="4"/><circle cx="322" cy="312" r="5"/>
          <circle cx="1080" cy="304" r="5"/><circle cx="1132" cy="316" r="4.4"/><circle cx="1210" cy="310" r="5.5"/>
          <circle cx="1282" cy="322" r="4"/><circle cx="760" cy="334" r="4.5"/><circle cx="812" cy="328" r="3.6"/>
        </g>
        <g fill="#2c4a2c">
          <rect x="208" y="310" width="2" height="16"/><rect x="320" y="316" width="2" height="18"/>
          <rect x="1078" y="308" width="2" height="18"/><rect x="1208" y="314" width="2" height="18"/>
        </g>
      </svg>
      <div class="sw-loading__grain"></div>
      <div class="sw-loading__vignette"></div>
    </div>
    <div class="sw-loading__content">
      <div class="sw-loading__emblem" aria-hidden="true">
        <svg class="sw-loading__rays" viewBox="0 0 120 120"><g fill="none" stroke="#ffc83d" stroke-width="2" stroke-linecap="round">${Array.from({ length: 24 }, (_, i) => {
          const a = ((i * 15 - 90) * Math.PI) / 180;
          const long = i % 2 === 0;
          const r1 = long ? 47 : 49;
          const r2 = long ? 58 : 55;
          return `<line x1="${(60 + Math.cos(a) * r1).toFixed(1)}" y1="${(60 + Math.sin(a) * r1).toFixed(1)}" x2="${(60 + Math.cos(a) * r2).toFixed(1)}" y2="${(60 + Math.sin(a) * r2).toFixed(1)}"/>`;
        }).join('')}</g></svg>
        <svg class="sw-ic sw-loading__sun-ic">${'<use href="#sw-sun"></use>'}</svg>
      </div>
      <div class="sw-loading__word">SUNWARD</div>
      <div class="sw-loading__sub">An Endless Ride Through the Golden Hills</div>
      <div class="sw-loading__hand" id="loading-label">Waking the hills…</div>
      <div class="sw-loading__barwrap">
        <div class="sw-loading__bar" id="loading-bar" role="progressbar" aria-label="Loading" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
          <span class="sw-loading__fill" id="loading-fill"></span>
        </div>
        <div class="sw-loading__pct" id="loading-pct">0%</div>
      </div>
    </div>
  </section>`;
}

function titleHTML() {
  return `<section class="sw-title sw-layer" id="title-screen" aria-label="Sunward — title screen" aria-hidden="true" inert>
    <div class="sw-title__scrim" aria-hidden="true">
      <div class="sw-scrim sw-scrim--left"></div>
      <div class="sw-scrim sw-scrim--glow"></div>
      <div class="sw-scrim sw-scrim--top"></div>
      <div class="sw-scrim sw-scrim--bottom"></div>
      <div class="sw-scrim__grain"></div>
      <div class="sw-title__motes">
        <span style="left:9%;top:64%;--d:0s;--s:1.5"></span>
        <span style="left:17%;top:78%;--d:1.8s;--s:1.1"></span>
        <span style="left:26%;top:58%;--d:3.1s;--s:1.8"></span>
        <span style="left:38%;top:82%;--d:0.9s;--s:1.3"></span>
        <span style="left:44%;top:48%;--d:2.4s;--s:1"></span>
        <span style="left:51%;top:70%;--d:4.2s;--s:1.6"></span>
        <span style="left:33%;top:36%;--d:5s;--s:1.2"></span>
      </div>
    </div>

    <header class="sw-topbar sw-reveal" style="--d:.12s">
      <div class="sw-brand">
        ${sym('sw-sun', 'sw-brand__sun')}
        <span class="sw-brand__word">SUNWARD</span>
        <span class="sw-brand__rule" aria-hidden="true"></span>
        <span class="sw-brand__tag">Golden hour, endless road</span>
      </div>
      <button class="sw-pill sw-sound-toggle" id="title-sound" data-action="sound" type="button" aria-pressed="true" title="Toggle sound (M)">
        ${sym('sw-sound-on', 'sw-ic--on')}
        ${sym('sw-sound-off', 'sw-ic--off')}
        <span class="sw-sound-toggle__label" id="title-sound-label">Sound on</span>
        <kbd class="sw-kbd sw-kbd--mini">M</kbd>
      </button>
    </header>

    <div class="sw-hero">
      <p class="sw-eyebrow sw-reveal" style="--d:.2s">
        <span class="sw-eyebrow__rule" aria-hidden="true"></span>
        <span>A sunlit cycling odyssey</span>
        <span class="sw-eyebrow__spark" aria-hidden="true">${sym('sw-sparkle')}</span>
      </p>
      <h1 class="sw-logo sw-reveal" style="--d:.28s" aria-label="Sunward">
        <span class="sw-logo__halo" aria-hidden="true"></span>
        <span class="sw-logo__word" aria-hidden="true">SUNWARD</span>
        <span class="sw-logo__star" aria-hidden="true">${sym('sw-sparkle')}</span>
        <svg class="sw-logo__swash" viewBox="0 0 380 26" preserveAspectRatio="none" aria-hidden="true">
          <path class="sw-logo__swash-a" d="M5 13 C 46 5, 78 17, 118 11 C 158 5, 188 16, 228 11 C 268 6, 304 15, 340 9 C 354 7, 366 8, 375 11"/>
          <path class="sw-logo__swash-b" d="M30 20 C 74 15, 108 21, 148 17 C 190 13, 224 20, 264 16 C 298 13, 330 17, 356 14"/>
        </svg>
      </h1>
      <p class="sw-subtitle sw-reveal" style="--d:.4s">An Endless Ride Through the Golden Hills</p>
      <div class="sw-ornament sw-reveal" style="--d:.48s" aria-hidden="true">
        <span class="sw-ornament__line"></span>
        <span class="sw-ornament__dot"></span>
        <span class="sw-ornament__line"></span>
      </div>
      <p class="sw-copy sw-reveal" style="--d:.54s">Chase the last warm light across the sunflower hills.<br class="sw-br-desk"/> The road is long, the wind is kind, the castle waits ahead.</p>
      <div class="sw-cta-row sw-reveal" style="--d:.64s">
        <button class="sw-cta" id="begin-ride" data-action="start" type="button">
          <span class="sw-cta__sun" aria-hidden="true">${sym('sw-sun')}</span>
          <span class="sw-cta__label">Begin the Ride</span>
          <span class="sw-cta__arrow" aria-hidden="true">${sym('sw-arrow')}</span>
          <span class="sw-cta__sheen" aria-hidden="true"></span>
        </button>
        <span class="sw-cta-hint">or press <kbd class="sw-kbd sw-kbd--ink">Enter</kbd> <span class="sw-cta-hint__hand">to set off</span></span>
      </div>
    </div>

    <aside class="sw-guide sw-reveal" id="how-to-ride" style="--d:.76s" aria-label="How to ride">
      <div class="sw-guide__seal" aria-hidden="true">${sym('sw-sun')}</div>
      <div class="sw-guide__head">
        <div class="sw-guide__heading">
          <h2 class="sw-guide__title">How to ride</h2>
          <span class="sw-guide__hand">a field guide to the hills</span>
        </div>
        <button class="sw-guide__toggle" id="how-to-ride-toggle" type="button" aria-expanded="false" aria-controls="guide-body" aria-label="Toggle controls guide">
          <span>Controls</span>
          ${sym('sw-chevron', 'sw-guide__chev')}
        </button>
      </div>
      <div class="sw-guide__body" id="guide-body">
        <ul class="sw-keys">${guideItemsHTML()}</ul>
      </div>
    </aside>

    <footer class="sw-title__foot sw-reveal" style="--d:.86s">
      <div class="sw-quality sw-quality--title">
        <span class="sw-quality__label">Quality</span>
        <div class="sw-seg" id="title-quality" role="radiogroup" aria-label="Graphics quality">
          ${qualityButtonsHTML('title-quality')}
        </div>
      </div>
      <p class="sw-credit">Every hill, cloud &amp; sunflower grown procedurally <span class="sw-credit__dot">·</span> Three.js</p>
    </footer>
  </section>`;
}

function hudHTML() {
  return `<div class="sw-hud" id="hud" aria-hidden="true">
    <div class="sw-hud__wash sw-hud__wash--tl" aria-hidden="true"></div>
    <div class="sw-hud__wash sw-hud__wash--top" aria-hidden="true"></div>
    <div class="sw-hud__wash sw-hud__wash--bottom" aria-hidden="true"></div>

    <div class="sw-hud__tl">
      <div class="sw-hud__brand">
        ${sym('sw-sun', 'sw-hud__brand-sun')}
        <span class="sw-hud__brand-word">SUNWARD</span>
      </div>
      <div class="sw-hud__dist" aria-label="Distance ridden">
        <span class="sw-hud__dist-val" id="hud-distance">0</span>
        <span class="sw-hud__dist-unit" id="hud-distance-unit">m</span>
      </div>
      <div class="sw-hud__loc" id="hud-location">Goldenwind Rise</div>
      <div class="sw-hud__surf" id="hud-surface" data-surface="path">
        <span class="sw-hud__surf-dot" aria-hidden="true"></span>
        <span id="hud-surface-label">Dirt path</span>
      </div>
    </div>

    <div class="sw-hud__tr">
      <div class="sw-petals" id="hud-petals">
        <span class="sw-petals__icon" aria-hidden="true">${sym('sw-petal')}</span>
        <span class="sw-petals__count" id="hud-petals-count">0</span>
        <span class="sw-petals__label">sunpetals</span>
      </div>
      <div class="sw-muted" id="hud-muted" hidden>
        ${sym('sw-sound-off', 'sw-muted__ic')}<span>Sound off</span>
      </div>
    </div>

    <div class="sw-hud__br">
      <div class="sw-gauge" id="hud-gauge">
        <svg class="sw-gauge__svg" viewBox="0 0 160 160" aria-hidden="true">
          <circle class="sw-gauge__shadow" cx="80" cy="80" r="78"/>
          <circle class="sw-gauge__plate" cx="80" cy="80" r="78"/>
          <g class="sw-gauge__ticks">${gaugeTicks()}</g>
          <circle class="sw-gauge__arc-bg" cx="80" cy="80" r="64" pathLength="100" transform="rotate(135 80 80)"/>
          <circle class="sw-gauge__arc" id="hud-gauge-arc" cx="80" cy="80" r="64" pathLength="100" transform="rotate(135 80 80)"/>
          <circle class="sw-gauge__knob" id="hud-gauge-knob" cx="80" cy="80" r="3.4"/>
        </svg>
        <div class="sw-gauge__center">
          <div class="sw-gauge__num" id="hud-speed">0</div>
          <div class="sw-gauge__unit">km/h</div>
          <div class="sw-gauge__state" id="hud-gauge-state">${sym('sw-wind', 'sw-gauge__state-ic')}<span>Tailwind</span></div>
        </div>
      </div>
    </div>

    <div class="sw-hud__bc">
      <div class="sw-wind" id="hud-wind">
        ${sym('sw-wind', 'sw-wind__ic')}
        <span class="sw-wind__label">Tailwind</span>
        <span class="sw-wind__track"><span class="sw-wind__fill" id="hud-wind-fill"></span></span>
        <kbd class="sw-kbd sw-kbd--hud">Shift</kbd>
      </div>
      <div class="sw-hints" id="hud-hints">
        <span><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> ride</span>
        <span class="sw-hints__sep">·</span>
        <span><kbd>Shift</kbd> boost</span>
        <span class="sw-hints__sep">·</span>
        <span><kbd>Space</kbd> hop</span>
        <span class="sw-hints__sep">·</span>
        <span><kbd>C</kbd> camera</span>
        <span class="sw-hints__sep">·</span>
        <span><kbd>Esc</kbd> pause</span>
        <span class="sw-hints__sep">·</span>
        <span><kbd>H</kbd> photo</span>
      </div>
    </div>
  </div>`;
}

function pauseHTML() {
  return `<section class="sw-pause sw-layer" id="pause-overlay" role="dialog" aria-modal="true" aria-labelledby="pause-title" aria-hidden="true" inert>
    <div class="sw-pause__scrim" aria-hidden="true">
      <div class="sw-pause__tint"></div>
      <div class="sw-pause__grain"></div>
    </div>
    <div class="sw-pause__card" id="pause-card" tabindex="-1">
      <div class="sw-pause__crown" aria-hidden="true">
        <span class="sw-pause__wave"></span>
        ${sym('sw-sun', 'sw-pause__sun')}
        <span class="sw-pause__wave sw-pause__wave--r"></span>
      </div>
      <p class="sw-pause__hand">the road can wait</p>
      <h2 class="sw-pause__title" id="pause-title">A Moment of Stillness</h2>
      <p class="sw-pause__sub">Breathe in the hills. The golden hour will keep.</p>

      <div class="sw-pause__body">
        <div class="sw-pause__actions">
          <button class="sw-btn sw-btn--primary" id="resume-ride" data-action="resume" type="button">
            <span class="sw-btn__ic" aria-hidden="true">${sym('sw-arrow')}</span>
            <span>Resume the Ride</span>
          </button>
          <div class="sw-pause__grid">
            <button class="sw-btn sw-btn--ghost" id="restart-ride" data-action="restart" type="button">
              ${sym('sw-sun', 'sw-btn__ic')}<span>Restart ride</span>
            </button>
            <button class="sw-btn sw-btn--ghost" id="pause-sound" data-action="sound" type="button">
              ${sym('sw-sound-on', 'sw-btn__ic sw-btn__ic--on')}
              ${sym('sw-sound-off', 'sw-btn__ic sw-btn__ic--off')}
              <span id="pause-sound-label">Sound · On</span>
            </button>
            <button class="sw-btn sw-btn--ghost" id="pause-camera" data-action="camera" type="button">
              ${sym('sw-camera', 'sw-btn__ic')}<span id="pause-camera-label">Camera · Cinematic</span>
            </button>
            <button class="sw-btn sw-btn--ghost" id="pause-photo" data-action="photo" type="button">
              ${sym('sw-camera', 'sw-btn__ic')}<span>Photo mode</span><kbd class="sw-kbd sw-kbd--mini">H</kbd>
            </button>
          </div>
          <div class="sw-quality sw-quality--pause">
            <span class="sw-quality__label">Quality</span>
            <div class="sw-seg" id="pause-quality" role="radiogroup" aria-label="Graphics quality">
              ${qualityButtonsHTML('pause-quality')}
            </div>
          </div>
        </div>

        <div class="sw-pause__reference">
          <div class="sw-pause__refhead">
            <h3>How to ride</h3>
            <span class="sw-guide__hand">a field guide</span>
          </div>
          <ul class="sw-keys sw-keys--pause">${guideItemsHTML()}</ul>
        </div>
      </div>

      <div class="sw-pause__foot">
        <span><kbd class="sw-kbd sw-kbd--ink">Esc</kbd> to return to the road</span>
        <span class="sw-pause__foot-dot">·</span>
        <span><kbd class="sw-kbd sw-kbd--ink">H</kbd> photo mode</span>
        <span class="sw-pause__foot-dot">·</span>
        <span class="sw-pause__foot-quote">the sun will keep</span>
      </div>
    </div>
  </section>`;
}

function photoHintHTML() {
  return `<div class="sw-photo-hint" id="photo-hint" aria-hidden="true">
    ${sym('sw-camera', 'sw-photo-hint__ic')}
    <span class="sw-photo-hint__label">Photo mode</span>
    <span class="sw-photo-hint__sep">·</span>
    <span><kbd class="sw-kbd sw-kbd--hud">H</kbd> to exit</span>
  </div>`;
}

function template() {
  return `<div class="sw" data-state="loading" data-paused="false" data-muted="false" data-photo="false" data-quality="2" data-camera="Cinematic" data-boosting="false" data-hud-visible="true">
    ${iconsAndDefs()}
    ${loadingHTML()}
    ${titleHTML()}
    ${hudHTML()}
    ${pauseHTML()}
    ${photoHintHTML()}
    <div class="sw-toasts" id="toasts" role="status" aria-live="polite" aria-atomic="false"></div>
  </div>`;
}

// ── Factory ──────────────────────────────────────────────────────────────────
export function createUI(callbacks = {}) {
  const cb = callbacks || {};
  let host = document.getElementById('ui-root');
  if (!host) {
    host = document.createElement('div');
    host.id = 'ui-root';
    document.body.appendChild(host);
  }
  host.innerHTML = template();
  host.classList.add('sw-host');

  const call = (name, ...args) => {
    const fn = cb[name];
    if (typeof fn !== 'function') return undefined;
    try {
      return fn(...args);
    } catch (err) {
      console.error(`[ui] callback ${name} failed:`, err);
      return undefined;
    }
  };

  // ── Refs ──────────────────────────────────────────────────────────────────
  const root = host.querySelector('.sw');
  const loadingEl = host.querySelector('#loading-screen');
  const loadingFill = host.querySelector('#loading-fill');
  const loadingPct = host.querySelector('#loading-pct');
  const loadingLabel = host.querySelector('#loading-label');
  const loadingBar = host.querySelector('#loading-bar');
  const titleEl = host.querySelector('#title-screen');
  const hudEl = host.querySelector('#hud');
  const pauseEl = host.querySelector('#pause-overlay');
  const pauseCard = host.querySelector('#pause-card');
  const photoHint = host.querySelector('#photo-hint');
  const toastsEl = host.querySelector('#toasts');

  const beginBtn = host.querySelector('#begin-ride');
  const titleSound = host.querySelector('#title-sound');
  const titleSoundLabel = host.querySelector('#title-sound-label');
  const guideEl = host.querySelector('#how-to-ride');
  const guideToggle = host.querySelector('#how-to-ride-toggle');
  const titleQuality = host.querySelector('#title-quality');
  const pauseQuality = host.querySelector('#pause-quality');
  const pauseSound = host.querySelector('#pause-sound');
  const pauseSoundLabel = host.querySelector('#pause-sound-label');
  const pauseCameraLabel = host.querySelector('#pause-camera-label');
  const resumeBtn = host.querySelector('#resume-ride');

  const distVal = host.querySelector('#hud-distance');
  const distUnit = host.querySelector('#hud-distance-unit');
  const locEl = host.querySelector('#hud-location');
  const surfEl = host.querySelector('#hud-surface');
  const surfLabel = host.querySelector('#hud-surface-label');
  const petalsEl = host.querySelector('#hud-petals');
  const petalsCount = host.querySelector('#hud-petals-count');
  const mutedEl = host.querySelector('#hud-muted');
  const speedNum = host.querySelector('#hud-speed');
  const gaugeEl = host.querySelector('#hud-gauge');
  const gaugeArc = host.querySelector('#hud-gauge-arc');
  const gaugeKnob = host.querySelector('#hud-gauge-knob');
  const gaugeState = host.querySelector('#hud-gauge-state');
  const windEl = host.querySelector('#hud-wind');
  const windFill = host.querySelector('#hud-wind-fill');
  const hintsEl = host.querySelector('#hud-hints');
  const soundToggleOff = titleSound ? titleSound.querySelectorAll('.sw-ic--off') : [];
  const soundToggleOn = titleSound ? titleSound.querySelectorAll('.sw-ic--on') : [];

  const reduceMotion =
    typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LEAVE_MS = reduceMotion ? 80 : 720;
  const LOADING_LEAVE_MS = reduceMotion ? 80 : 760;

  // ── State ─────────────────────────────────────────────────────────────────
  const state = {
    screen: 'loading', // loading | title | riding
    paused: false,
    photo: false,
    muted: false,
    hudVisible: true,
    quality: 2,
    camera: 'Cinematic',
    petals: 0,
    distanceM: 0,
    onPath: true,
    boosting: false,
    speedKmh: 0,
    boost: 0,
    elapsed: 0,
    location: LOCATIONS[0].name,
    hudSeen: false,
  };

  // Smoothed display values.
  let targetSpeed = 0;
  let targetBoost = 0;
  let dispSpeed = 0;
  let dispBoost = 0;
  let gaugeMax = 50;
  let lastShownSpeed = -1;
  let lastShownLocation = '';
  let lastTick = 0;
  let rafId = 0;

  // Timers / transient handles.
  let titleLeaveTimer = 0;
  let loadingLeaveTimer = 0;
  let hintTimer = 0;
  let popTimer = 0;
  let surfaceFlashTimer = 0;
  let pauseFocusTimer = 0;
  let lastPulseAt = -1e9;
  let lastStartAt = -1e9;
  let lastPauseAt = -1e9;
  let toastSeq = 0;

  // ── Rendering helpers ─────────────────────────────────────────────────────
  const setAttr = (el, name, val) => {
    if (el && el.getAttribute(name) !== val) el.setAttribute(name, val);
  };

  function setLayer(el, active) {
    if (!el) return;
    el.classList.toggle('is-active', active);
    if (active) {
      el.removeAttribute('inert');
      el.removeAttribute('aria-hidden');
    } else {
      el.setAttribute('inert', '');
      el.setAttribute('aria-hidden', 'true');
    }
  }

  function sync() {
    setAttr(root, 'data-state', state.screen);
    setAttr(root, 'data-paused', String(state.paused));
    setAttr(root, 'data-muted', String(state.muted));
    setAttr(root, 'data-photo', String(state.photo));
    setAttr(root, 'data-quality', String(state.quality));
    setAttr(root, 'data-camera', state.camera);
    setAttr(root, 'data-hud-visible', String(state.hudVisible));

    // Loading.
    if (state.screen === 'loading') setLayer(loadingEl, true);
    else if (!loadingEl.classList.contains('is-leaving')) setLayer(loadingEl, false);

    // Title — handled carefully so the leaving transition can play out.
    const titleShouldShow = state.screen === 'title' && !state.photo;
    if (titleShouldShow) {
      titleEl.classList.remove('is-leaving');
      setLayer(titleEl, true);
    } else if (!titleEl.classList.contains('is-leaving')) {
      setLayer(titleEl, false);
    }

    // HUD.
    const hudActive = state.screen === 'riding' && !state.paused && !state.photo && state.hudVisible;
    hudEl.classList.toggle('is-active', hudActive);
    hudEl.setAttribute('aria-hidden', 'true');

    // Pause.
    const pauseActive = state.screen === 'riding' && state.paused && !state.photo;
    const wasPause = pauseEl.classList.contains('is-active');
    setLayer(pauseEl, pauseActive);
    if (pauseActive && !wasPause) {
      clearTimeout(pauseFocusTimer);
      pauseFocusTimer = setTimeout(() => {
        if (state.paused && !state.photo) {
          try {
            pauseCard.focus({ preventScroll: true });
          } catch (e) {
            /* ignore */
          }
        }
      }, reduceMotion ? 0 : 60);
    }
    if (!pauseActive && wasPause && pauseEl.contains(document.activeElement)) {
      try {
        document.activeElement.blur();
      } catch (e) {
        /* ignore */
      }
    }

    // Photo hint.
    photoHint.classList.toggle('is-active', state.photo);
    photoHint.setAttribute('aria-hidden', 'true');
  }

  // ── Sound / quality / camera ─────────────────────────────────────────────
  function renderMuted() {
    const m = state.muted;
    setAttr(root, 'data-muted', String(m));
    if (titleSound) titleSound.setAttribute('aria-pressed', String(!m));
    if (titleSoundLabel) titleSoundLabel.textContent = m ? 'Sound off' : 'Sound on';
    if (titleSound) titleSound.classList.toggle('is-muted', m);
    if (pauseSoundLabel) pauseSoundLabel.textContent = m ? 'Sound · Off' : 'Sound · On';
    if (pauseSound) pauseSound.classList.toggle('is-muted', m);
    if (mutedEl) mutedEl.hidden = !m;
  }

  function renderQuality() {
    const q = state.quality;
    setAttr(root, 'data-quality', String(q));
    [titleQuality, pauseQuality].forEach((group) => {
      if (!group) return;
      group.querySelectorAll('.sw-seg__btn').forEach((btn) => {
        const active = +btn.dataset.q === q;
        btn.setAttribute('aria-checked', String(active));
        btn.setAttribute('tabindex', active ? '0' : '-1');
        btn.classList.toggle('is-active', active);
      });
    });
  }

  function renderCamera() {
    setAttr(root, 'data-camera', state.camera);
    if (pauseCameraLabel) pauseCameraLabel.textContent = `Camera · ${state.camera}`;
  }

  // ── HUD updates ───────────────────────────────────────────────────────────
  function applySurface(flash) {
    const onPath = state.onPath;
    setAttr(surfEl, 'data-surface', onPath ? 'path' : 'meadow');
    if (surfLabel) surfLabel.textContent = onPath ? 'Dirt path' : 'Meadow';
    if (flash && surfEl) {
      surfEl.classList.remove('is-flash');
      void surfEl.offsetWidth;
      surfEl.classList.add('is-flash');
      clearTimeout(surfaceFlashTimer);
      surfaceFlashTimer = setTimeout(() => surfEl && surfEl.classList.remove('is-flash'), 2400);
    }
  }

  let lastDistKey = '';

  function updateDistance(distance) {
    const d = Math.max(0, +distance || 0);
    state.distanceM = d;
    const f = formatDistance(d);
    const key = `${f.value}|${f.unit}`;
    if (key !== lastDistKey) {
      lastDistKey = key;
      if (distVal) distVal.textContent = f.value;
      if (distUnit) distUnit.textContent = f.unit;
    }
    const loc = locationFor(d);
    if (loc !== state.location) {
      state.location = loc;
      if (locEl) {
        locEl.textContent = loc;
        locEl.classList.remove('is-swap');
        void locEl.offsetWidth;
        locEl.classList.add('is-swap');
      }
    }
  }

  function pulsePetals() {
    if (!petalsEl) return;
    lastPulseAt = performance.now();
    petalsEl.classList.remove('is-pop');
    void petalsEl.offsetWidth;
    petalsEl.classList.add('is-pop');
    clearTimeout(popTimer);
    popTimer = setTimeout(() => petalsEl.classList.remove('is-pop'), 560);

    // Floating "+1" (cap at a few so rapid pickups do not stack up).
    const plus = document.createElement('span');
    plus.className = 'sw-petals__plus';
    plus.textContent = '+1';
    plus.style.setProperty('--dx', `${(Math.random() * 14 - 7).toFixed(1)}px`);
    petalsEl.appendChild(plus);
    const extras = petalsEl.querySelectorAll('.sw-petals__plus');
    if (extras.length > 4) extras[0].remove();
    setTimeout(() => plus.classList.add('is-out'), 620);
    setTimeout(() => plus.remove(), 1080);
  }

  function applyBoostState() {
    const b = state.boosting;
    setAttr(root, 'data-boosting', String(b));
    gaugeEl.classList.toggle('is-boosting', b);
    windEl.classList.toggle('is-boosting', b);
    if (gaugeState) gaugeState.classList.toggle('is-boosting', b);
  }

  function renderSpeed() {
    const shown = Math.max(0, Math.round(dispSpeed));
    if (shown !== lastShownSpeed) {
      lastShownSpeed = shown;
      if (speedNum) speedNum.textContent = String(shown);
    }
    // Auto-range the dial for very fast moments (keeps the needle in the arc).
    if (dispSpeed > gaugeMax) gaugeMax = Math.ceil((dispSpeed + 2) / 10) * 10;
    else if (gaugeMax > 50 && dispSpeed < 32) gaugeMax = 50;
    const frac = clamp(dispSpeed / gaugeMax, 0, 1);
    if (gaugeArc) gaugeArc.style.strokeDashoffset = (75 * (1 - frac)).toFixed(2);
    if (gaugeKnob) {
      const ang = ((135 + 270 * frac) * Math.PI) / 180;
      gaugeKnob.setAttribute('cx', (80 + 64 * Math.cos(ang)).toFixed(2));
      gaugeKnob.setAttribute('cy', (80 + 64 * Math.sin(ang)).toFixed(2));
      gaugeKnob.style.opacity = frac < 0.008 ? '0' : '1';
    }
  }

  function renderBoost() {
    const b = clamp(dispBoost, 0, 1);
    if (windFill) windFill.style.transform = `scaleX(${b.toFixed(3)})`;
  }

  function tick(ts) {
    rafId = 0;
    if (state.screen !== 'riding') return;
    const nowT = typeof ts === 'number' ? ts : performance.now();
    let dt = lastTick ? (nowT - lastTick) / 1000 : 0.016;
    lastTick = nowT;
    if (!(dt > 0) || dt > 0.12) dt = 0.016;
    const kSpeed = 1 - Math.exp(-dt * 7.5);
    dispSpeed += (targetSpeed - dispSpeed) * kSpeed;
    if (Math.abs(targetSpeed - dispSpeed) < 0.02) dispSpeed = targetSpeed;
    const kBoost = 1 - Math.exp(-dt * (state.boosting ? 9 : 5));
    dispBoost += (targetBoost - dispBoost) * kBoost;
    if (Math.abs(targetBoost - dispBoost) < 0.002) dispBoost = targetBoost;
    renderSpeed();
    renderBoost();
    rafId = requestAnimationFrame(tick);
  }

  function startTick() {
    lastTick = 0;
    if (!rafId) rafId = requestAnimationFrame(tick);
  }

  function stopTick() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    lastTick = 0;
  }

  function setHud(data) {
    if (!data || typeof data !== 'object') return;
    if (data.speedKmh !== undefined) {
      const s = +data.speedKmh;
      if (isFinite(s)) {
        targetSpeed = clamp(s, 0, 999);
        state.speedKmh = targetSpeed;
      }
    }
    if (data.boost !== undefined) {
      const b = +data.boost;
      if (isFinite(b)) {
        targetBoost = clamp(b, 0, 1);
        state.boost = targetBoost;
      }
    }
    if (data.boosting !== undefined) {
      const boostOn = !!data.boosting;
      if (boostOn !== state.boosting) {
        state.boosting = boostOn;
        applyBoostState();
      }
    }
    if (data.distanceM !== undefined) updateDistance(data.distanceM);
    if (data.elapsed !== undefined) state.elapsed = +data.elapsed || 0;
    if (data.petals !== undefined) {
      const p = Math.max(0, Math.floor(+data.petals || 0));
      if (p !== state.petals) {
        const rose = p > state.petals;
        state.petals = p;
        if (petalsCount) petalsCount.textContent = String(p);
        if (rose && state.hudSeen && performance.now() - lastPulseAt > 140) pulsePetals();
      }
    }
    if (data.onPath !== undefined) {
      const onPath = !!data.onPath;
      if (onPath !== state.onPath) {
        state.onPath = onPath;
        applySurface(true);
      }
    }
    state.hudSeen = true;
  }

  // ── Hints ────────────────────────────────────────────────────────────────
  function resetHints(ms = 12000) {
    if (!hintsEl) return;
    hintsEl.classList.remove('is-faded');
    clearTimeout(hintTimer);
    if (ms > 0) {
      hintTimer = setTimeout(() => {
        if (state.screen === 'riding' && !state.paused) hintsEl.classList.add('is-faded');
      }, ms);
    }
  }

  function hideHintsNow() {
    clearTimeout(hintTimer);
    if (hintsEl) hintsEl.classList.add('is-faded');
  }

  // ── Title / loading transitions ───────────────────────────────────────────
  function retriggerTitleReveal() {
    // Restart the staggered CSS entrance even if the title was already active.
    titleEl.classList.remove('is-active');
    void titleEl.offsetWidth;
    titleEl.classList.add('is-active');
  }

  function setLoading(progress, label) {
    let p = +progress;
    if (!isFinite(p)) p = 0;
    if (p > 1) p /= 100;
    p = clamp(p, 0, 1);
    if (loadingFill) {
      loadingFill.style.transform = `scaleX(${Math.max(0.03, p).toFixed(3)})`;
    }
    if (loadingPct) loadingPct.textContent = `${Math.round(p * 100)}%`;
    if (loadingBar) loadingBar.setAttribute('aria-valuenow', String(Math.round(p * 100)));
    if (label !== undefined && label !== null && loadingLabel) loadingLabel.textContent = String(label);
  }

  function ready() {
    if (state.screen === 'loading') {
      state.screen = 'title';
      // Fade the loading sky away, then reveal the title over the live scene.
      loadingEl.classList.add('is-leaving');
      clearTimeout(loadingLeaveTimer);
      loadingLeaveTimer = setTimeout(() => {
        if (state.screen !== 'loading') setLayer(loadingEl, false);
      }, LOADING_LEAVE_MS);
      // Ensure the title's entrance starts fresh at the same time.
      titleEl.classList.remove('is-leaving');
      if (!titleEl.classList.contains('is-active')) {
        void titleEl.offsetWidth;
        titleEl.classList.add('is-active');
      }
      sync();
      return;
    }
    if (state.screen === 'title') {
      titleEl.classList.remove('is-leaving');
      if (!titleEl.classList.contains('is-active')) retriggerTitleReveal();
      sync();
    }
  }

  function showTitle() {
    clearTimeout(titleLeaveTimer);
    state.screen = 'title';
    state.paused = false;
    state.photo = false;
    state.hudVisible = true;
    stopTick();
    hideHintsNow();
    loadingEl.classList.remove('is-leaving');
    setLayer(loadingEl, false);
    pauseEl.classList.remove('is-active');
    pauseEl.setAttribute('inert', '');
    pauseEl.setAttribute('aria-hidden', 'true');
    if (titleEl.contains(document.activeElement)) {
      try {
        document.activeElement.blur();
      } catch (e) {
        /* ignore */
      }
    }
    titleEl.classList.remove('is-leaving');
    retriggerTitleReveal();
    sync();
  }

  function beginRide() {
    clearTimeout(titleLeaveTimer);
    state.screen = 'riding';
    state.paused = false;
    state.hudVisible = true;
    updateDistance(state.distanceM);
    applyBoostState();

    // Graceful cinematic exit of the title.
    if (titleEl.classList.contains('is-active') || titleEl.classList.contains('is-leaving')) {
      titleEl.classList.add('is-leaving');
      titleEl.setAttribute('inert', '');
      titleEl.setAttribute('aria-hidden', 'true');
      if (titleEl.contains(document.activeElement)) {
        try {
          document.activeElement.blur();
        } catch (e) {
          /* ignore */
        }
      }
      clearTimeout(titleLeaveTimer);
      titleLeaveTimer = setTimeout(() => {
        if (state.screen !== 'title') {
          titleEl.classList.remove('is-leaving');
          setLayer(titleEl, false);
          sync();
        }
      }, LEAVE_MS);
    }

    // Loading should already be gone, but be defensive.
    loadingEl.classList.remove('is-leaving');
    setLayer(loadingEl, false);

    // Ensure pause is quiet.
    pauseEl.classList.remove('is-active');
    pauseEl.setAttribute('inert', '');
    pauseEl.setAttribute('aria-hidden', 'true');

    resetHints(12000);
    dispSpeed = 0;
    dispBoost = 0;
    lastShownSpeed = -1;
    state.hudSeen = false;
    renderSpeed();
    renderBoost();
    startTick();
    sync();
    // A frame later ensure the HUD reveal transition triggers after class add.
    requestAnimationFrame(() => {
      if (state.screen === 'riding') startTick();
    });
  }

  function setPaused(paused) {
    const want = !!paused;
    if (state.screen !== 'riding') {
      // Pausing on the title/loading is meaningless; ignore but keep state clean.
      state.paused = false;
      sync();
      return;
    }
    if (want === state.paused) {
      // Still sync in case the overlay missed a beat.
      sync();
      return;
    }
    state.paused = want;
    if (want) {
      lastPauseAt = performance.now();
      clearTimeout(hintTimer);
      if (hintsEl) hintsEl.classList.remove('is-faded');
    } else {
      resetHints(12000);
    }
    sync();
  }

  function setPhotoMode(on) {
    const want = !!on;
    if (state.photo === want) {
      sync();
      return;
    }
    state.photo = want;
    if (want) {
      if (titleEl.classList.contains('is-active')) {
        titleEl.classList.add('is-leaving');
        titleEl.setAttribute('inert', '');
        titleEl.setAttribute('aria-hidden', 'true');
        clearTimeout(titleLeaveTimer);
        titleLeaveTimer = setTimeout(() => {
          if (state.screen !== 'title' && !state.photo) {
            titleEl.classList.remove('is-leaving');
            setLayer(titleEl, false);
            sync();
          } else if (state.screen !== 'title' && state.photo) {
            titleEl.classList.remove('is-leaving');
            setLayer(titleEl, false);
          }
        }, LEAVE_MS);
      }
    } else {
      resetHints(9000);
    }
    sync();
  }

  function setHudVisible(visible) {
    state.hudVisible = !!visible;
    sync();
  }

  function setMuted(muted) {
    state.muted = !!muted;
    renderMuted();
  }

  function setCameraMode(name) {
    state.camera = normalizeCamera(name);
    renderCamera();
  }

  function setQuality(q) {
    state.quality = normalizeQuality(q);
    renderQuality();
  }

  function collectPulse() {
    const nowT = performance.now();
    if (nowT - lastPulseAt > 60 || state.hudSeen === false) pulsePetals();
  }

  // ── Toasts ────────────────────────────────────────────────────────────────
  function toast(text) {
    if (!toastsEl) return;
    const msg = text === undefined || text === null ? '' : String(text);
    if (!msg) return;
    while (toastsEl.children.length >= 3) toastsEl.firstElementChild.remove();
    const el = document.createElement('div');
    el.className = 'sw-toast';
    el.dataset.toast = String(++toastSeq);
    el.innerHTML = `${sym('sw-sparkle', 'sw-toast__spark')}<span class="sw-toast__text"></span>`;
    el.querySelector('.sw-toast__text').textContent = msg;
    toastsEl.appendChild(el);
    requestAnimationFrame(() => el.classList.add('is-in'));
    const life = 2400;
    setTimeout(() => {
      el.classList.remove('is-in');
      el.classList.add('is-out');
    }, life);
    setTimeout(() => el.remove(), life + 420);
  }

  // ── Event wiring ──────────────────────────────────────────────────────────
  function onHostClick(e) {
    const target = e.target instanceof Element ? e.target : null;
    if (!target) return;

    // Quality segmented controls.
    const qBtn = target.closest('.sw-seg__btn');
    if (qBtn && qBtn.dataset.q !== undefined) {
      const q = normalizeQuality(+qBtn.dataset.q);
      if (q !== state.quality) call('onQualityChange', q);
      return;
    }

    const actionEl = target.closest('[data-action]');
    if (actionEl) {
      const action = actionEl.dataset.action;
      if (action === 'start') {
        requestStart();
      } else if (action === 'resume') {
        if (performance.now() - lastPauseAt > 80) call('onResume');
      } else if (action === 'restart') {
        call('onRestart');
      } else if (action === 'sound') {
        call('onToggleSound');
      } else if (action === 'camera') {
        call('onCycleCamera');
      } else if (action === 'photo') {
        call('onToggleHud');
      }
      return;
    }

    // Clicking the pause backdrop resumes the ride.
    if (state.paused && pauseEl.classList.contains('is-active')) {
      if (!target.closest('.sw-pause__card')) call('onResume');
    }
  }

  function requestStart() {
    if (state.screen !== 'title' || state.photo) return;
    const nowT = performance.now();
    if (nowT - lastStartAt < 450) return;
    lastStartAt = nowT;
    call('onStart');
  }

  function toggleGuide() {
    if (!guideEl || !guideToggle) return;
    const open = !guideEl.classList.contains('is-open');
    guideEl.classList.toggle('is-open', open);
    guideToggle.setAttribute('aria-expanded', String(open));
  }

  function onKeyDown(e) {
    // Title: Enter / Space starts the ride when focus is not on a control.
    if (state.screen === 'title' && !state.photo) {
      const isEnter = e.key === 'Enter' || e.code === 'Enter' || e.code === 'NumpadEnter';
      const isSpace = e.key === ' ' || e.key === 'Spacebar' || e.code === 'Space';
      if (isEnter || isSpace) {
        const t = e.target;
        if (
          t &&
          t.closest &&
          t.closest('button, a[href], input, select, textarea, [role="button"], [role="radio"], [contenteditable="true"]')
        ) {
          return; // native activation handles it
        }
        if (e.repeat) return;
        e.preventDefault();
        requestStart();
        return;
      }
    }
    // Pause: keep keyboard focus inside the dialog.
    if (state.screen === 'riding' && state.paused && !state.photo && e.key === 'Tab') {
      const focusables = Array.from(
        pauseCard.querySelectorAll(
          'button:not([disabled]):not([tabindex="-1"]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => el.offsetParent !== null);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;
      if (e.shiftKey) {
        if (active === first || active === pauseCard || !pauseCard.contains(active)) {
          e.preventDefault();
          last.focus();
        }
      } else if (active === last) {
        e.preventDefault();
        first.focus();
      } else if (active === pauseCard) {
        e.preventDefault();
        first.focus();
      }
    }
  }

  host.addEventListener('click', onHostClick);
  window.addEventListener('keydown', onKeyDown);
  if (guideToggle) guideToggle.addEventListener('click', toggleGuide);
  // Close the mobile guide when clicking elsewhere on the title.
  titleEl.addEventListener('click', (e) => {
    if (!guideEl || !guideEl.classList.contains('is-open')) return;
    const t = e.target instanceof Element ? e.target : null;
    if (t && !t.closest('#how-to-ride')) {
      guideEl.classList.remove('is-open');
      if (guideToggle) guideToggle.setAttribute('aria-expanded', 'false');
    }
  });

  // ── Initial paint ─────────────────────────────────────────────────────────
  renderMuted();
  renderQuality();
  renderCamera();
  applySurface(false);
  updateDistance(0);
  renderSpeed();
  renderBoost();
  setLoading(0, 'Waking the hills…');
  sync();

  const api = {
    setLoading,
    ready,
    showTitle,
    beginRide,
    setPaused,
    setMuted,
    setCameraMode,
    setQuality,
    setHud,
    collectPulse,
    toast,
    setHudVisible,
    setPhotoMode,
    // Extra (non-contract) helpers for tests / previews.
    getState: () => ({ ...state }),
    debug: () => ({
      ...state,
      dispSpeed: +dispSpeed.toFixed(1),
      dispBoost: +dispBoost.toFixed(2),
      gaugeMax,
      activeElement: document.activeElement ? document.activeElement.id || document.activeElement.tagName : null,
    }),
  };

  if (typeof window !== 'undefined') {
    try {
      window.__UI__ = api;
    } catch (e) {
      /* ignore */
    }
  }
  return api;
}

export default createUI;
