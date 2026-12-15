#!/usr/bin/env node
// Builds dev/ui-mock.svg — a hand-tuned Ghibli golden-hour placeholder vista used
// only by dev/ui.html to design/test the interface before the live 3D scene is wired.
// Run: node dev/ui-mock-build.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const W = 1440;
const H = 900;

// Deterministic RNG so the mock is stable between screenshots.
function mulberry32(a) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rng = mulberry32(20261215);
const r = (a, b) => a + rng() * (b - a);

const parts = [];
const push = (s) => parts.push(s);

// ── Sunflower symbol ────────────────────────────────────────────────────────
function sunflowerPetals(count, rx, ry, cy, fill, offset = 0) {
  let out = '';
  for (let i = 0; i < count; i++) {
    const a = offset + (360 / count) * i;
    out += `<ellipse cx="0" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" transform="rotate(${a.toFixed(1)})"/>`;
  }
  return out;
}

function seedDots() {
  let out = '';
  for (let i = 0; i < 26; i++) {
    const a = r(0, Math.PI * 2);
    const rad = r(2, 9.5);
    const rr = r(0.9, 1.8);
    out += `<circle cx="${(Math.cos(a) * rad).toFixed(1)}" cy="${(Math.sin(a) * rad).toFixed(1)}" r="${rr.toFixed(1)}" fill="${rng() > 0.5 ? '#2f1f10' : '#7a4e22'}" opacity=".85"/>`;
  }
  return out;
}

// ── SVG header / defs ───────────────────────────────────────────────────────
push(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice">
<defs>
  <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#246cae"/>
    <stop offset="0.18" stop-color="#3f86c8"/>
    <stop offset="0.36" stop-color="#74b0da"/>
    <stop offset="0.5" stop-color="#c5dcdc"/>
    <stop offset="0.58" stop-color="#f7e0b8"/>
    <stop offset="0.68" stop-color="#ffd397"/>
    <stop offset="0.82" stop-color="#ffc17c"/>
    <stop offset="1" stop-color="#f4a65d"/>
  </linearGradient>
  <radialGradient id="sunGlow" cx="0.5" cy="0.5" r="0.5">
    <stop offset="0" stop-color="#fffbe9" stop-opacity="1"/>
    <stop offset="0.16" stop-color="#fff0c0" stop-opacity="0.95"/>
    <stop offset="0.42" stop-color="#ffd88a" stop-opacity="0.55"/>
    <stop offset="0.72" stop-color="#ffc478" stop-opacity="0.2"/>
    <stop offset="1" stop-color="#ffbe70" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="sunDisc" cx="0.42" cy="0.38" r="0.62">
    <stop offset="0" stop-color="#fffdf2"/>
    <stop offset="0.55" stop-color="#fff4cb"/>
    <stop offset="1" stop-color="#ffe39a"/>
  </radialGradient>
  <linearGradient id="cloudGrad" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#fffaf0"/>
    <stop offset="0.6" stop-color="#fff1d8"/>
    <stop offset="1" stop-color="#ffdfb6"/>
  </linearGradient>
  <linearGradient id="cloudGradWarm" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#fff6e6"/>
    <stop offset="0.55" stop-color="#ffe8c6"/>
    <stop offset="1" stop-color="#ffd3a2"/>
  </linearGradient>
  <linearGradient id="mtnFar" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#8ea6c8"/>
    <stop offset="0.6" stop-color="#a9b8ce"/>
    <stop offset="1" stop-color="#d8c9b4"/>
  </linearGradient>
  <linearGradient id="mtnMid" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#6f8aa8"/>
    <stop offset="1" stop-color="#a7b3b4"/>
  </linearGradient>
  <linearGradient id="hillBack" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#9db85b"/>
    <stop offset="0.5" stop-color="#82a34a"/>
    <stop offset="1" stop-color="#5f8439"/>
  </linearGradient>
  <linearGradient id="hillMid" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#8bb04e"/>
    <stop offset="0.55" stop-color="#6d9540"/>
    <stop offset="1" stop-color="#4f7636"/>
  </linearGradient>
  <linearGradient id="hillRight" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#7ba346"/>
    <stop offset="1" stop-color="#3f6931"/>
  </linearGradient>
  <linearGradient id="hillFront" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#5c8a38"/>
    <stop offset="1" stop-color="#2f562a"/>
  </linearGradient>
  <linearGradient id="pathGrad" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#f0d3a1"/>
    <stop offset="0.35" stop-color="#e7c48c"/>
    <stop offset="0.75" stop-color="#d8ae70"/>
    <stop offset="1" stop-color="#c99a5b"/>
  </linearGradient>
  <linearGradient id="petalGrad" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#ffe789"/>
    <stop offset="0.55" stop-color="#ffc83d"/>
    <stop offset="1" stop-color="#e9a41b"/>
  </linearGradient>
  <linearGradient id="petalGrad2" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#ffdd63"/>
    <stop offset="1" stop-color="#e3941a"/>
  </linearGradient>
  <radialGradient id="seedGrad" cx="0.42" cy="0.38" r="0.65">
    <stop offset="0" stop-color="#8a5a2a"/>
    <stop offset="0.55" stop-color="#5a3b1e"/>
    <stop offset="1" stop-color="#33220f"/>
  </radialGradient>
  <linearGradient id="capeGrad" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#e14a3b"/>
    <stop offset="0.5" stop-color="#cf3a2e"/>
    <stop offset="1" stop-color="#9c261d"/>
  </linearGradient>
  <linearGradient id="shirtGrad" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#fdf5e2"/>
    <stop offset="0.6" stop-color="#f3e5c6"/>
    <stop offset="1" stop-color="#dcc9a2"/>
  </linearGradient>
  <linearGradient id="rockGrad" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#7c6a48"/>
    <stop offset="0.5" stop-color="#5e5438"/>
    <stop offset="1" stop-color="#3c3f2c"/>
  </linearGradient>
  <linearGradient id="waterfallGrad" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#f4fbff" stop-opacity="0.95"/>
    <stop offset="1" stop-color="#cfeaf5" stop-opacity="0"/>
  </linearGradient>
  <linearGradient id="fadeHaze" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#fff0cf" stop-opacity="0"/>
    <stop offset="1" stop-color="#fff0cf" stop-opacity="0.55"/>
  </linearGradient>
  <radialGradient id="lampGlow" cx="0.5" cy="0.5" r="0.5">
    <stop offset="0" stop-color="#fff3c4" stop-opacity="0.75"/>
    <stop offset="0.5" stop-color="#ffd77a" stop-opacity="0.3"/>
    <stop offset="1" stop-color="#ffd77a" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="lensWarm" cx="0.5" cy="0.5" r="0.5">
    <stop offset="0" stop-color="#fff8e2" stop-opacity="0.5"/>
    <stop offset="1" stop-color="#fff8e2" stop-opacity="0"/>
  </radialGradient>
  <filter id="cloudBlur" x="-20%" y="-40%" width="140%" height="180%">
    <feGaussianBlur stdDeviation="7"/>
  </filter>
  <filter id="softBlur" x="-30%" y="-60%" width="160%" height="220%">
    <feGaussianBlur stdDeviation="4"/>
  </filter>
  <filter id="softBlur2" x="-30%" y="-60%" width="160%" height="220%">
    <feGaussianBlur stdDeviation="10"/>
  </filter>
  <filter id="tinyBlur" x="-30%" y="-30%" width="160%" height="160%">
    <feGaussianBlur stdDeviation="1.2"/>
  </filter>

  <g id="sf-petals">
    ${sunflowerPetals(14, 5.4, 13.5, -20, 'url(#petalGrad)')}
    ${sunflowerPetals(12, 4.2, 10.5, -15.5, 'url(#petalGrad2)', 12)}
  </g>
  <g id="sf-big">
    <path d="M0 0 C -5 -36, 4 -76, 0 -118" stroke="#3f6b32" stroke-width="5.5" fill="none" stroke-linecap="round"/>
    <path d="M-1 -38 C -20 -44, -32 -62, -28 -74 C -12 -72, -2 -58, 0 -46 Z" fill="#4f7c38"/>
    <path d="M1 -58 C 18 -62, 30 -78, 28 -90 C 12 -90, 3 -78, 0 -66 Z" fill="#5b8a3e"/>
    <path d="M-1 -34 C -14 -36, -24 -46, -25 -56" stroke="#79a454" stroke-width="1.6" fill="none" opacity=".7"/>
    <g transform="translate(0 -120) rotate(-7)">
      <circle r="30" fill="#f3b42a" opacity=".16"/>
      <use href="#sf-petals"/>
      <circle r="12" fill="url(#seedGrad)"/>
      <circle r="12" fill="none" stroke="#2f1f10" stroke-width="1.2" opacity=".55"/>
      ${seedDots()}
      <path d="M-9 -8 C -5 -12, 3 -13, 9 -9" stroke="#c99a5a" stroke-width="1.6" fill="none" opacity=".55" stroke-linecap="round"/>
    </g>
  </g>
  <g id="sf-field">
    <path d="M0 0 L-1 -22" stroke="#3e6a31" stroke-width="2.4" stroke-linecap="round"/>
    <g transform="translate(0 -24) rotate(-6)">
      ${sunflowerPetals(10, 3.4, 8.4, -12.5, 'url(#petalGrad)')}
      ${sunflowerPetals(8, 2.6, 6.6, -9.5, 'url(#petalGrad2)', 18)}
      <circle r="7.4" fill="url(#seedGrad)"/>
    </g>
  </g>
  <g id="tree">
    <rect x="-4" y="-44" width="8" height="48" rx="3" fill="#5c4526"/>
    <circle cx="-24" cy="-56" r="26" fill="#426a31"/>
    <circle cx="16" cy="-62" r="30" fill="#4c7636"/>
    <circle cx="-4" cy="-84" r="31" fill="#5a883c"/>
    <circle cx="26" cy="-90" r="21" fill="#6a9844"/>
    <circle cx="-20" cy="-94" r="19" fill="#66943f"/>
    <path d="M-34 -82 C -22 -100, 4 -112, 28 -104" stroke="#e2cd7e" stroke-width="3" fill="none" opacity=".32" stroke-linecap="round"/>
    <path d="M-26 -58 C -16 -70, -2 -78, 14 -80" stroke="#2c4c25" stroke-width="3" fill="none" opacity=".32" stroke-linecap="round"/>
  </g>
  <g id="pylon" fill="none" stroke="#35452f" stroke-linecap="round" stroke-linejoin="round">
    <path d="M-30 0 L-8 -230 M30 0 L8 -230" stroke-width="4.2"/>
    <path d="M-27 -18 L26 -48 L-23 -78 L22 -108 L-19 -138 L17 -168 L-13 -198 L11 -228" stroke-width="2" opacity=".85"/>
    <path d="M-27 -18 L-23 -78 L-19 -138 L-13 -198" stroke-width="2" opacity=".85"/>
    <path d="M-47 -186 L47 -186 M-39 -208 L39 -208 M-27 -230 L27 -230" stroke-width="3.6"/>
    <path d="M-47 -186 L-39 -208 M47 -186 L39 -208 M-39 -208 L-27 -230 M39 -208 L27 -230" stroke-width="2"/>
    <path d="M-47 -186 v11 M47 -186 v11 M-39 -208 v11 M39 -208 v11 M-27 -230 v11 M27 -230 v11" stroke-width="2.4"/>
    <path d="M0 -230 L0 -252" stroke-width="3"/>
  </g>
</defs>

<!-- SKY -->
<rect width="${W}" height="${H}" fill="url(#sky)"/>
<circle cx="1060" cy="338" r="430" fill="url(#sunGlow)"/>
<circle cx="1060" cy="338" r="46" fill="url(#sunDisc)" filter="url(#softBlur)"/>
<circle cx="1060" cy="338" r="34" fill="#fffdf4" opacity=".9"/>
`);

// ── Clouds ──────────────────────────────────────────────────────────────────
function cloud(cx, cy, s, warm = false, flip = 1) {
  const g = warm ? 'url(#cloudGradWarm)' : 'url(#cloudGrad)';
  return `<g transform="translate(${cx} ${cy}) scale(${s * flip} ${s})" filter="url(#cloudBlur)" opacity=".95">
    <ellipse cx="-70" cy="20" rx="110" ry="34" fill="${g}"/>
    <ellipse cx="30" cy="6" rx="115" ry="48" fill="${g}"/>
    <ellipse cx="120" cy="22" rx="95" ry="36" fill="${g}"/>
    <ellipse cx="-120" cy="34" rx="70" ry="22" fill="${g}" opacity=".8"/>
    <ellipse cx="10" cy="38" rx="160" ry="24" fill="#ffe6c2" opacity=".75"/>
    <ellipse cx="-20" cy="-26" rx="64" ry="34" fill="#fffdf6"/>
    <ellipse cx="64" cy="-22" rx="52" ry="28" fill="#fffdf6"/>
  </g>`;
}
push(`<g>
  ${cloud(1150, 250, 1.05)}
  ${cloud(520, 160, 0.82, false, 1)}
  ${cloud(840, 105, 0.5, false, -1)}
  ${cloud(1340, 430, 0.62, true, -1)}
  ${cloud(720, 430, 0.42, true, 1)}
  <g filter="url(#softBlur2)" opacity=".55">
    <ellipse cx="420" cy="300" rx="210" ry="20" fill="#fff5e2"/>
    <ellipse cx="1220" cy="360" rx="190" ry="16" fill="#fff1d8"/>
  </g>
</g>`);

// ── Floating castle ─────────────────────────────────────────────────────────
push(`<g transform="translate(868 268)">
  <!-- soft clouds wrapping the base -->
  <g filter="url(#cloudBlur)" opacity=".9">
    <ellipse cx="-10" cy="112" rx="120" ry="25" fill="#fff8ea"/>
    <ellipse cx="78" cy="124" rx="90" ry="20" fill="#fff2dc"/>
    <ellipse cx="-82" cy="122" rx="74" ry="18" fill="#ffeed3"/>
    <ellipse cx="30" cy="138" rx="120" ry="18" fill="#ffe6c4" opacity=".8"/>
  </g>
  <!-- waterfall -->
  <path d="M52 40 C 56 68, 50 96, 58 126 C 62 138, 54 146, 48 150" stroke="url(#waterfallGrad)" stroke-width="7" fill="none" stroke-linecap="round" opacity=".9"/>
  <path d="M48 44 C 52 70, 47 94, 52 120" stroke="#ffffff" stroke-width="2.2" fill="none" opacity=".75" stroke-linecap="round"/>
  <!-- rock base -->
  <path d="M-108 26 C -84 34, -62 66, -32 94 C -14 110, 6 116, 26 100 C 48 82, 70 52, 96 28 Z" fill="url(#rockGrad)"/>
  <path d="M-96 32 C -74 46, -56 68, -36 88" stroke="#b29a6c" stroke-width="2" fill="none" opacity=".4"/>
  <path d="M-30 44 C -26 68, -20 88, -8 102 M 22 42 C 26 64, 34 82, 46 92" stroke="#3a3d2a" stroke-width="2.4" fill="none" opacity=".45"/>
  <!-- grassy crown -->
  <path d="M-112 26 C -74 12, 64 10, 100 28 C 62 40, -70 40, -112 26 Z" fill="#739b48"/>
  <path d="M-104 26 C -66 16, 58 14, 92 28" stroke="#b7cc6b" stroke-width="2.4" fill="none" opacity=".6"/>
  <!-- great tree -->
  <rect x="-82" y="-6" width="7" height="34" rx="3" fill="#5a4326"/>
  <circle cx="-86" cy="-16" r="19" fill="#4a7335"/>
  <circle cx="-68" cy="-22" r="21" fill="#57833b"/>
  <circle cx="-100" cy="-28" r="16" fill="#5f8c3f"/>
  <circle cx="-78" cy="-40" r="18" fill="#6a9944"/>
  <circle cx="-68" cy="-34" r="12" fill="#79a84c"/>
  <!-- curtain wall -->
  <rect x="-34" y="-8" width="86" height="34" fill="#f2e6cd"/>
  <rect x="-34" y="-8" width="86" height="9" fill="#d9c9a9"/>
  <rect x="-34" y="-8" width="86" height="34" fill="none" stroke="#b9a887" stroke-width="1.2" opacity=".6"/>
  <!-- crenellations -->
  ${[-33, -23, -13, -3, 7, 17, 27, 37, 47].map((x) => `<rect x="${x}" y="-14" width="6" height="7" fill="#f2e6cd"/>`).join('')}
  <!-- gate + windows -->
  <path d="M2 26 v-13 a7 7 0 0 1 14 0 v13 Z" fill="#6b4b2a"/>
  <rect x="-24" y="2" width="5" height="8" rx="2.5" fill="#ffd873"/>
  <rect x="30" y="2" width="5" height="8" rx="2.5" fill="#ffd873"/>
  <rect x="40" y="10" width="4" height="6" rx="2" fill="#ffcf6a" opacity=".8"/>
  <!-- keep -->
  <rect x="2" y="-72" width="34" height="66" fill="#f8f0dd"/>
  <rect x="2" y="-72" width="9" height="66" fill="#e4d8bd"/>
  <rect x="2" y="-72" width="34" height="66" fill="none" stroke="#b7a584" stroke-width="1.2" opacity=".55"/>
  <path d="M-4 -72 L19 -116 L42 -72 Z" fill="#3e6ea6"/>
  <path d="M19 -116 L42 -72 L28 -72 Z" fill="#2f5a8e" opacity=".8"/>
  <path d="M19 -118 L19 -132" stroke="#e9b93f" stroke-width="2.4"/>
  <circle cx="19" cy="-133" r="3" fill="#ffd25a"/>
  <path d="M19 -132 L32 -127 L19 -122 Z" fill="#cf3a2e"/>
  <rect x="13" y="-50" width="6" height="11" rx="3" fill="#ffd873"/>
  <rect x="24" y="-50" width="6" height="11" rx="3" fill="#ffd873"/>
  <rect x="13" y="-28" width="6" height="11" rx="3" fill="#ffd873"/>
  <!-- left tower -->
  <rect x="-48" y="-44" width="20" height="42" fill="#f5ecd9"/>
  <rect x="-48" y="-44" width="6" height="42" fill="#e0d3b7"/>
  <path d="M-53 -44 L-38 -76 L-23 -44 Z" fill="#3e6ea6"/>
  <path d="M-38 -78 L-38 -90" stroke="#e9b93f" stroke-width="2"/>
  <circle cx="-38" cy="-91" r="2.6" fill="#ffd25a"/>
  <rect x="-42" y="-30" width="4" height="8" rx="2" fill="#ffd873"/>
  <rect x="-34" y="-30" width="4" height="8" rx="2" fill="#ffd873"/>
  <!-- right tower -->
  <rect x="46" y="-38" width="18" height="38" fill="#f5ecd9"/>
  <rect x="46" y="-38" width="5" height="38" fill="#e0d3b7"/>
  <path d="M41 -38 L55 -68 L69 -38 Z" fill="#3e6ea6"/>
  <path d="M55 -70 L55 -81" stroke="#e9b93f" stroke-width="2"/>
  <circle cx="55" cy="-82" r="2.4" fill="#ffd25a"/>
  <rect x="52" y="-26" width="4" height="8" rx="2" fill="#ffd873"/>
  <!-- small side turret -->
  <rect x="66" y="-20" width="13" height="24" fill="#f2e8d2"/>
  <path d="M63 -20 L72.5 -40 L82 -20 Z" fill="#35649a"/>
  <!-- tiny banners -->
  <path d="M-98 -24 L-98 -44" stroke="#d8b25a" stroke-width="1.8"/>
  <path d="M-98 -44 L-84 -40 L-98 -35 Z" fill="#cf3a2e"/>
  <!-- orbiting rocks -->
  <ellipse cx="-122" cy="52" rx="11" ry="8" fill="#6b6047"/>
  <ellipse cx="116" cy="64" rx="8" ry="6" fill="#6b6047"/>
  <ellipse cx="96" cy="90" rx="6" ry="4.5" fill="#7a6d50"/>
  <ellipse cx="-102" cy="84" rx="6" ry="4" fill="#7a6d50"/>
  <!-- warm haze to push it back -->
  <ellipse cx="0" cy="20" rx="160" ry="120" fill="#fff0cf" opacity=".16"/>
</g>`);

// birds
push(`<g fill="none" stroke="#3d4a3a" stroke-width="2" stroke-linecap="round" opacity=".6">
  <path d="M660 230 q 8 -8 16 0 q 8 -8 16 0"/>
  <path d="M706 208 q 6 -6 12 0 q 6 -6 12 0"/>
  <path d="M634 262 q 5 -5 10 0 q 5 -5 10 0"/>
  <path d="M1250 150 q 7 -7 14 0 q 7 -7 14 0" opacity=".5"/>
</g>`);

// ── Mountains ───────────────────────────────────────────────────────────────
push(`<g>
  <path d="M0 636 C 110 594, 210 604, 320 572 C 420 544, 500 590, 610 600 C 730 611, 820 570, 940 580 C 1070 591, 1200 566, 1440 596 L1440 720 L0 720 Z" fill="url(#mtnFar)" opacity=".82"/>
  <path d="M0 660 C 150 624, 280 646, 430 622 C 570 600, 680 640, 830 632 C 990 624, 1130 638, 1280 616 C 1350 606, 1400 610, 1440 616 L1440 740 L0 740 Z" fill="url(#mtnMid)" opacity=".72"/>
  <path d="M0 686 C 200 656, 380 676, 560 668 C 760 660, 940 676, 1140 660 C 1260 650, 1360 656, 1440 650 L1440 780 L0 780 Z" fill="#7c9860" opacity=".85"/>
  <rect x="0" y="590" width="1440" height="150" fill="url(#fadeHaze)" opacity=".6"/>
</g>`);

// ── Hills ───────────────────────────────────────────────────────────────────
push(`<g>
  <path d="M0 676 C 140 636, 290 650, 450 668 C 610 686, 760 646, 940 652 C 1110 658, 1280 676, 1440 650 L1440 900 L0 900 Z" fill="url(#hillBack)"/>
  <path d="M0 712 C 170 676, 340 690, 510 716 C 690 744, 820 700, 1000 706 C 1160 712, 1310 732, 1440 712 L1440 900 L0 900 Z" fill="url(#hillMid)"/>
  <!-- sunlit bands on hills -->
  <path d="M110 690 C 280 664, 430 678, 580 700 C 470 704, 260 700, 110 706 Z" fill="#c7d47a" opacity=".35"/>
  <path d="M1040 682 C 1170 674, 1300 688, 1430 674 C 1330 700, 1170 704, 1040 696 Z" fill="#d4d97e" opacity=".4"/>
</g>`);

// ── Dirt path (winding toward the castle) ───────────────────────────────────
push(`<g>
  <path d="M 690 900 C 722 838, 770 808, 788 774 C 806 738, 846 716, 884 690 C 914 668, 944 656, 966 636 L 980 640 C 960 664, 928 682, 902 706 C 868 738, 846 762, 854 794 C 864 830, 900 858, 946 900 Z" fill="url(#pathGrad)"/>
  <!-- sunlit center -->
  <path d="M 750 900 C 774 844, 806 808, 818 776 C 832 742, 866 716, 902 692 C 928 674, 952 660, 968 644 L 972 646 C 950 668, 922 686, 898 708 C 866 738, 840 764, 838 794 C 836 830, 854 860, 864 900 Z" fill="#f6dfb2" opacity=".5"/>
  <!-- wheel ruts -->
  <path d="M 758 900 C 778 848, 806 812, 816 778 C 830 742, 862 718, 898 694 C 924 676, 948 662, 966 646" stroke="#b4854b" stroke-width="4" fill="none" opacity=".45" stroke-linecap="round"/>
  <path d="M 860 900 C 840 850, 828 818, 834 786 C 842 748, 876 718, 910 696 C 936 678, 958 662, 974 646" stroke="#b4854b" stroke-width="3.4" fill="none" opacity=".4" stroke-linecap="round"/>
  <!-- pebbles -->
  ${Array.from({ length: 26 }, () => {
    const t = rng();
    const x = 760 + t * 170 + r(-30, 40);
    const y = 640 + t * 250 + r(-20, 20);
    return `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${(r(1.4, 4.5) * (0.4 + t)).toFixed(1)}" ry="${(r(0.8, 2.2) * (0.4 + t)).toFixed(1)}" fill="${rng() > 0.5 ? '#a87c46' : '#f5e3bd'}" opacity="${r(0.35, 0.65).toFixed(2)}"/>`;
  }).join('')}
  <!-- irregular grassy edges -->
  <path d="M 690 900 C 722 838, 770 808, 788 774 C 806 738, 846 716, 884 690 C 914 668, 944 656, 966 636" stroke="#5f8f3a" stroke-width="9" fill="none" opacity=".32" stroke-linecap="round"/>
  <path d="M 946 900 C 900 858, 864 830, 854 794 C 846 762, 868 738, 902 706 C 928 682, 960 664, 980 640" stroke="#5f8f3a" stroke-width="9" fill="none" opacity=".32" stroke-linecap="round"/>
</g>`);

// ── Mid-distance sunflower fields ───────────────────────────────────────────
push(`<g>`);
// Left field patch on mid hill
for (let i = 0; i < 90; i++) {
  const x = r(120, 660);
  const y = r(668, 760) + Math.sin(x * 0.012) * 8;
  const s = 0.16 + (y - 660) / 480 + r(0, 0.1);
  push(`<use href="#sf-field" transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${s.toFixed(2)}) rotate(${r(-8, 8).toFixed(0)})" opacity="${r(0.7, 0.95).toFixed(2)}"/>`);
}
// Right field patch (dense golden hillside)
for (let i = 0; i < 180; i++) {
  const x = r(920, 1440);
  const y = r(650, 780) + Math.sin(x * 0.01) * 6;
  if (x > 1150 && y > 740) continue;
  const s = 0.16 + (y - 650) / 430 + r(0, 0.12);
  push(`<use href="#sf-field" transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${s.toFixed(2)}) rotate(${r(-9, 9).toFixed(0)})" opacity="${r(0.72, 0.96).toFixed(2)}"/>`);
}
// small patch near path on left
for (let i = 0; i < 40; i++) {
  const x = r(560, 760);
  const y = r(712, 790);
  const s = 0.2 + (y - 700) / 420;
  push(`<use href="#sf-field" transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${s.toFixed(2)}) rotate(${r(-8, 8).toFixed(0)})" opacity="${r(0.75, 0.95).toFixed(2)}"/>`);
}
push(`</g>`);

// ── Trees ───────────────────────────────────────────────────────────────────
const trees = [
  [520, 718, 0.9, 0.9],
  [596, 700, 0.7, 1.05],
  [452, 696, 0.62, 0.9],
  [1040, 664, 0.55, 0.95],
  [1160, 690, 0.8, 1.05],
  [1300, 704, 1.0, 0.92],
  [1370, 680, 0.7, 1.0],
  [1350, 760, 1.25, 0.9],
  [280, 760, 1.05, 0.95],
  [360, 786, 1.2, 0.88],
];
for (const [x, y, s, sy] of trees) {
  push(`<use href="#tree" transform="translate(${x} ${y}) scale(${s} ${sy})" opacity=".96"/>`);
}

// ── Power lines ─────────────────────────────────────────────────────────────
const pylons = [
  { x: 1240, y: 712, s: 0.95 },
  { x: 1132, y: 676, s: 0.66 },
  { x: 1062, y: 656, s: 0.44 },
  { x: 1016, y: 644, s: 0.29 },
];
const armLevels = [
  { y: -186, w: 47 },
  { y: -208, w: 39 },
  { y: -230, w: 27 },
];
push(`<g>`);
for (let i = 0; i < pylons.length - 1; i++) {
  const a = pylons[i];
  const b = pylons[i + 1];
  for (const arm of armLevels) {
    for (const side of [-1, 1]) {
      const x1 = a.x + arm.w * a.s * side;
      const y1 = a.y + arm.y * a.s;
      const x2 = b.x + arm.w * b.s * side;
      const y2 = b.y + arm.y * b.s;
      const mx = (x1 + x2) / 2;
      const my = (y1 + y2) / 2 + 24 * a.s + 8;
      push(`<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="#3b4a35" stroke-width="${(1.5 * (0.5 + a.s * 0.5)).toFixed(2)}" fill="none" opacity=".62"/>`);
    }
  }
}
// far wires leaving to the right off-screen
for (const arm of armLevels) {
  for (const side of [-1, 1]) {
    const a = pylons[0];
    const x1 = a.x + arm.w * a.s * side;
    const y1 = a.y + arm.y * a.s;
    push(`<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${(x1 + 110).toFixed(1)} ${(y1 + 26).toFixed(1)} 1450 ${(y1 - 26).toFixed(1)}" stroke="#3b4a35" stroke-width="1.6" fill="none" opacity=".55"/>`);
  }
}
for (let i = pylons.length - 1; i >= 0; i--) {
  const p = pylons[i];
  push(`<use href="#pylon" transform="translate(${p.x} ${p.y}) scale(${p.s})"/>`);
}
push(`</g>`);

// ── Foreground hills & framing ──────────────────────────────────────────────
push(`<g>
  <path d="M0 742 C 160 700, 330 716, 500 760 C 650 798, 750 842, 850 900 L0 900 Z" fill="url(#hillFront)"/>
  <path d="M1100 900 C 1170 828, 1262 772, 1440 738 L1440 900 Z" fill="url(#hillRight)"/>
  <path d="M0 780 C 120 752, 250 762, 380 790 C 260 792, 120 790, 0 800 Z" fill="#92b354" opacity=".35"/>
  <path d="M 840 900 C 780 852, 690 820, 600 806 C 680 830, 760 862, 800 900 Z" fill="#3c6630" opacity=".7"/>
</g>`);

// ── Big foreground sunflowers (left & right) ────────────────────────────────
function bigFlower(x, y, s, rot = 0, op = 1) {
  return `<use href="#sf-big" transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" opacity="${op}"/>`;
}
// Left side cluster (mostly beneath the scrim / beside guide card)
const leftFlowers = [
  [40, 898, 1.55, 5], [118, 900, 1.75, -4], [205, 892, 1.35, 7], [286, 900, 1.5, -3],
  [352, 896, 1.1, 6], [96, 866, 1.15, -8], [250, 858, 1.0, 4], [430, 900, 0.95, -5],
  [498, 898, 0.82, 4], [22, 830, 1.0, -3], [160, 848, 0.9, 5], [560, 900, 0.7, 0],
];
for (const [x, y, s, rot] of leftFlowers) push(bigFlower(x, y, s, rot, 0.97));

// Right side cluster (hero foreground framing)
const rightFlowers = [
  [1288, 900, 1.9, -4], [1372, 900, 2.1, 5], [1424, 880, 1.65, -6], [1216, 902, 1.45, 6],
  [1332, 862, 1.3, -7], [1400, 846, 0.95, 4], [1250, 842, 0.95, -3], [1180, 900, 1.15, 3],
  [1300, 810, 0.72, 2], [1392, 800, 0.62, -4],
];
for (const [x, y, s, rot] of rightFlowers) push(bigFlower(x, y, s, rot, 0.98));

// a couple of mid-size sunflowers along path edges
push(bigFlower(650, 872, 0.62, -5, 0.96));
push(bigFlower(688, 860, 0.48, 4, 0.95));
push(bigFlower(1006, 856, 0.58, 5, 0.96));
push(bigFlower(1046, 880, 0.7, -4, 0.97));

// ── Cyclist (rear three-quarter, centre-bottom) ─────────────────────────────
push(`<g transform="translate(878 868)">
  <!-- ground shadow -->
  <ellipse cx="8" cy="4" rx="78" ry="11" fill="#1c2f1c" opacity=".42" filter="url(#softBlur)"/>
  <!-- headlamp pool on the path ahead -->
  <ellipse cx="116" cy="-72" rx="86" ry="24" fill="url(#lampGlow)"/>
  <g>
    <!-- front wheel (partly hidden) -->
    <g transform="translate(44 -42)">
      <ellipse cx="0" cy="0" rx="12" ry="26" fill="none" stroke="#2b2723" stroke-width="6.5"/>
      <ellipse cx="0" cy="0" rx="12" ry="26" fill="none" stroke="#f0e2c0" stroke-width="2" opacity=".85"/>
      <ellipse cx="0" cy="0" rx="8" ry="21" fill="none" stroke="#cbb990" stroke-width="1.8"/>
    </g>
    <!-- rear wheel -->
    <g transform="translate(-10 -34)">
      <ellipse cx="0" cy="0" rx="18" ry="35" fill="none" stroke="#26221f" stroke-width="8"/>
      <ellipse cx="0" cy="0" rx="18" ry="35" fill="none" stroke="#f4e7c8" stroke-width="2.6" opacity=".9"/>
      <ellipse cx="0" cy="0" rx="13" ry="28" fill="none" stroke="#d9c69a" stroke-width="2"/>
      <g stroke="#cdbb92" stroke-width="1.2" opacity=".8">
        <path d="M0 -28 V 28 M-13 0 H 13 M-9 -20 L 9 20 M9 -20 L -9 20"/>
      </g>
      <circle r="4.6" fill="#e2b24c"/>
    </g>
    <!-- frame -->
    <g fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M-10 -34 L-4 -78 L14 -58 L30 -44 L36 -78" stroke="#2f6f73" stroke-width="5.4"/>
      <path d="M-4 -78 L36 -78" stroke="#2f6f73" stroke-width="5.4"/>
      <path d="M-4 -78 L14 -58" stroke="#2f6f73" stroke-width="5"/>
      <path d="M14 -58 L30 -44" stroke="#2f6f73" stroke-width="4.6"/>
      <path d="M36 -78 L44 -42" stroke="#2f6f73" stroke-width="4.6"/>
      <path d="M-4 -78 L-12 -86" stroke="#c9b585" stroke-width="4"/>
      <!-- fenders -->
      <path d="M-30 -44 C -30 -68, 4 -80, 12 -64" stroke="#f4e8cc" stroke-width="4.6"/>
      <path d="M32 -64 C 46 -76, 58 -68, 58 -48" stroke="#f4e8cc" stroke-width="4.2"/>
      <!-- chainstay -->
      <path d="M-10 -34 L14 -58" stroke="#c9b585" stroke-width="3"/>
    </g>
    <!-- cranks & pedals -->
    <circle cx="14" cy="-56" r="7" fill="#e2b24c"/>
    <circle cx="14" cy="-56" r="3.4" fill="#8c6b2e"/>
    <path d="M14 -56 L26 -42 M14 -56 L2 -70" stroke="#b99a5a" stroke-width="3.4" stroke-linecap="round"/>
    <rect x="23" y="-44" width="11" height="4.5" rx="2" fill="#3b3a36"/>
    <rect x="-4" y="-74" width="11" height="4.5" rx="2" fill="#3b3a36"/>
    <!-- saddle -->
    <path d="M-20 -82 C -12 -88, 8 -88, 16 -82 C 8 -78, -12 -78, -20 -82 Z" fill="#6d4728"/>
    <path d="M-16 -82 C -8 -85, 6 -85, 12 -82" stroke="#9a6a3e" stroke-width="2" fill="none"/>
    <!-- basket -->
    <g transform="translate(44 -82)">
      <rect x="-4" y="-2" width="40" height="26" rx="6" fill="#c99a5b"/>
      <rect x="-4" y="-2" width="40" height="26" rx="6" fill="none" stroke="#9c7038" stroke-width="2"/>
      <path d="M2 4 H30 M2 11 H30 M2 18 H30 M8 0 V24 M16 0 V24 M24 0 V24" stroke="#a97a3f" stroke-width="1.6" opacity=".7"/>
      <!-- sunflowers in basket -->
      <g transform="translate(12 -8)">
        <circle r="8" fill="url(#petalGrad)"/>
        ${sunflowerPetals(8, 3, 6, -8, '#ffd257')}
        <circle r="4.4" fill="url(#seedGrad)"/>
      </g>
      <g transform="translate(28 -12)">
        <circle r="7" fill="url(#petalGrad)"/>
        ${sunflowerPetals(8, 2.7, 5.4, -7, '#ffd257')}
        <circle r="4" fill="url(#seedGrad)"/>
      </g>
      <path d="M6 -2 C 4 -14, 12 -20, 16 -16" stroke="#4f7c38" stroke-width="3" fill="none"/>
      <path d="M25 -4 C 26 -16, 32 -20, 36 -16" stroke="#4f7c38" stroke-width="3" fill="none"/>
    </g>
    <!-- handlebar -->
    <path d="M34 -82 C 42 -88, 52 -88, 60 -82 C 64 -79, 68 -80, 70 -84" stroke="#b9a36a" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="44" cy="-88" r="3.6" fill="#e2b24c"/>
    <!-- headlamp -->
    <circle cx="66" cy="-78" r="5.4" fill="#fff0b8"/>
    <circle cx="66" cy="-78" r="8.5" fill="#ffd873" opacity=".35"/>

    <!-- RIDER -->
    <!-- far leg -->
    <path d="M 2 -80 C 14 -74, 26 -68, 28 -56 C 28 -50, 24 -46, 22 -42" stroke="#2f3f42" stroke-width="9" fill="none" stroke-linecap="round"/>
    <path d="M 19 -43 C 24 -43, 30 -42, 33 -39 L 33 -35 L 20 -35 Z" fill="#5a3d26"/>
    <!-- torso -->
    <path d="M -8 -84 C -12 -102, -4 -122, 12 -132 C 28 -136, 42 -126, 42 -108 C 42 -94, 34 -84, 20 -80 Z" fill="url(#shirtGrad)"/>
    <path d="M -8 -86 C -12 -102, -4 -120, 8 -130 C 2 -116, 2 -100, 6 -86 Z" fill="#d9c6a0" opacity=".8"/>
    <path d="M 12 -130 C 24 -133, 36 -126, 40 -112" stroke="#fffaf0" stroke-width="2.4" fill="none" opacity=".7"/>
    <!-- near leg -->
    <path d="M -2 -82 C -14 -76, -20 -66, -16 -56 C -12 -48, -6 -44, -4 -40" stroke="#36474b" stroke-width="9.5" fill="none" stroke-linecap="round"/>
    <path d="M -9 -41 C -4 -42, 3 -40, 5 -36 L 4 -32 L -10 -32 Z" fill="#63442b"/>
    <!-- arms -->
    <path d="M 22 -126 C 34 -120, 42 -106, 46 -94" stroke="#f3e5c6" stroke-width="9" fill="none" stroke-linecap="round"/>
    <path d="M 46 -94 C 49 -91, 53 -89, 56 -88" stroke="#e9bd92" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M 10 -122 C 20 -112, 28 -100, 32 -90" stroke="#f8eed8" stroke-width="9" fill="none" stroke-linecap="round"/>
    <path d="M 32 -90 C 35 -87, 39 -86, 43 -86" stroke="#e9bd92" stroke-width="7" fill="none" stroke-linecap="round"/>
    <!-- neck & head -->
    <rect x="14" y="-140" width="11" height="10" rx="5" fill="#e7bb90"/>
    <circle cx="22" cy="-146" r="11.5" fill="#efc59a"/>
    <path d="M 12 -150 C 12 -160, 26 -164, 33 -156 C 28 -158, 20 -156, 16 -148 Z" fill="#5a3e26"/>
    <!-- straw hat -->
    <ellipse cx="22" cy="-154" rx="35" ry="10" fill="#f2d27a"/>
    <ellipse cx="22" cy="-154" rx="35" ry="10" fill="none" stroke="#d8b357" stroke-width="1.6"/>
    <path d="M 10 -156 C 8 -172, 16 -180, 24 -180 C 32 -180, 38 -172, 36 -156 C 30 -151, 16 -151, 10 -156 Z" fill="#f7dc8c"/>
    <path d="M 10 -160 C 16 -155, 29 -154, 36 -158 L 36 -164 C 29 -160, 17 -160, 10 -164 Z" fill="#cf3a2e"/>
    <path d="M 36 -161 C 44 -160, 50 -156, 54 -150 C 48 -153, 42 -154, 36 -155 Z" fill="#cf3a2e"/>
    <path d="M 10 -159 C 4 -156, -2 -150, -5 -144 C 1 -148, 7 -151, 12 -153 Z" fill="#cf3a2e"/>
    <path d="M 14 -174 C 18 -178, 24 -180, 29 -178" stroke="#fff3c6" stroke-width="2" fill="none" opacity=".8" stroke-linecap="round"/>

    <!-- CAPE — flowing to the right -->
    <g>
      <path d="M 12 -134 C 32 -146, 62 -154, 92 -150 C 128 -146, 156 -124, 172 -92 C 154 -98, 136 -100, 120 -96 C 132 -76, 134 -56, 126 -38 C 106 -56, 82 -64, 56 -62 C 38 -60, 24 -56, 14 -48 C 14 -76, 14 -106, 12 -134 Z" fill="url(#capeGrad)"/>
      <path d="M 14 -134 C 34 -146, 62 -153, 90 -150 C 122 -146, 148 -128, 164 -102" stroke="#f2715c" stroke-width="4.5" fill="none" opacity=".75" stroke-linecap="round"/>
      <path d="M 40 -128 C 66 -124, 92 -110, 108 -88 C 118 -74, 124 -60, 128 -46" stroke="#8f2119" stroke-width="4" fill="none" opacity=".62" stroke-linecap="round"/>
      <path d="M 28 -116 C 48 -100, 64 -82, 74 -62" stroke="#8f2119" stroke-width="3.4" fill="none" opacity=".5" stroke-linecap="round"/>
      <path d="M 120 -96 C 132 -76, 134 -56, 126 -38 C 106 -56, 82 -64, 56 -62 C 38 -60, 24 -56, 14 -48" stroke="#ffd067" stroke-width="2.8" fill="none" opacity=".9" stroke-linecap="round"/>
      <path d="M 68 -148 C 90 -148, 112 -138, 128 -122" stroke="#ffb09c" stroke-width="2.2" fill="none" opacity=".55" stroke-linecap="round"/>
      <!-- sun clasp -->
      <circle cx="14" cy="-132" r="5.2" fill="#ffce54" stroke="#b97a14" stroke-width="1.3"/>
      <circle cx="14" cy="-132" r="2" fill="#fff6d4"/>
    </g>
  </g>
</g>`);

// ── Foreground grass, wildflowers, pollen ───────────────────────────────────
push(`<g>`);
// grass blades along bottom corners
for (let i = 0; i < 90; i++) {
  const side = rng() > 0.48 ? 'right' : 'left';
  const x = side === 'right' ? r(1120, 1440) : r(-10, 520);
  const y = 900 - r(0, 46);
  const h = r(26, 78);
  const bend = r(-22, 22);
  push(`<path d="M ${x.toFixed(0)} ${y.toFixed(0)} C ${(x + bend * 0.3).toFixed(0)} ${(y - h * 0.5).toFixed(0)}, ${(x + bend).toFixed(0)} ${(y - h * 0.8).toFixed(0)}, ${(x + bend * 1.4).toFixed(0)} ${(y - h).toFixed(0)}" stroke="${rng() > 0.5 ? '#33572b' : '#4f7a36'}" stroke-width="${r(2, 4.4).toFixed(1)}" fill="none" stroke-linecap="round" opacity="${r(0.65, 0.95).toFixed(2)}"/>`);
}
// wildflower accents
for (let i = 0; i < 46; i++) {
  const x = rng() > 0.5 ? r(1150, 1440) : r(0, 560);
  const y = 900 - r(4, 70);
  const c = ['#fff6e2', '#ffd85c', '#f4a7b8', '#c9b5f0'][Math.floor(rng() * 4)];
  push(`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r(2.2, 4.2).toFixed(1)}" fill="${c}" opacity="${r(0.75, 0.95).toFixed(2)}"/>`);
}
// pollen / dandelion motes
for (let i = 0; i < 40; i++) {
  const x = r(560, 1390);
  const y = r(440, 860);
  push(`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r(1.2, 3.2).toFixed(1)}" fill="#fff6d2" opacity="${r(0.35, 0.85).toFixed(2)}"/>`);
}
push(`</g>`);

// warm light wash & subtle vignette baked into the mock
push(`<rect width="${W}" height="${H}" fill="url(#lensWarm)" opacity=".35"/>
<rect width="${W}" height="${H}" fill="none"/>
</svg>`);

const out = parts.join('\n');
fs.writeFileSync(path.join(__dirname, 'ui-mock.svg'), out);
console.log('wrote dev/ui-mock.svg', (out.length / 1024).toFixed(1) + ' KB');
