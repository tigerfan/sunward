// SUNWARD — sky dome with raymarched volumetric Ghibli cumulus.
//
// Architecture:
//   * The visible sky is a big BackSide sphere (r=4000) parented to the camera.
//     Its fragment shader draws the full-resolution gradient, sun disc, golden
//     corona, soft crepuscular rays, subtle wispy cirrus and finally composites
//     the cloud pass.
//   * The volumetric cumulus raymarch is rendered by a separate fullscreen pass
//     into a half-float render target at a quality-scaled resolution (clouds
//     are soft, so this is nearly indistinguishable and several times faster).
//     The cloud pass runs lazily right before the dome is drawn, using the
//     exact camera that draws the dome; the dome samples the result by
//     projecting its own view direction through the saved camera matrices, so
//     the mapping is exact regardless of render-target resolution. A small
//     5-tap filter hides jitter grain.
//   * The cloud pass outputs premultiplied linear HDR scattering + transmittance
//     in alpha; the dome composites `sky * T + clouds`. Everything is linear
//     HDR calibrated for the final post pipeline (~0.95 ACES exposure, bloom
//     threshold ~1.0, strength ~0.3): sky gradient ~0.02–1.15, clouds
//     ~0.12–2.3, sun disc ~5.
//
// `createSky(scene, renderer)` -> { mesh, update(dt, elapsed, camera), setQuality(q) }
// No fog. No scene lights. No external assets.

import * as THREE from 'three';
import { SUN_DIR } from '../core/world.js';

const SUN = new THREE.Vector3(SUN_DIR.x, SUN_DIR.y, SUN_DIR.z).normalize();

// Per-quality cloud presets. `budget` is the target cloud-pass pixel count.
const QUALITY_PRESETS = [
  { steps: 20, oct: 2, lightSteps: 1, covOct: 2, billow: 1, budget: 0.12e6, detail: 0 },
  { steps: 32, oct: 2, lightSteps: 2, covOct: 2, billow: 1, budget: 0.30e6, detail: 0 },
  { steps: 46, oct: 2, lightSteps: 2, covOct: 2, billow: 1, budget: 0.48e6, detail: 1 },
];

// ---------------------------------------------------------------------------
// Shared GLSL: cheap hashes and value noise.
// ---------------------------------------------------------------------------
const GLSL_NOISE = /* glsl */ `
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float hash13(vec3 p3) {
  p3 = fract(p3 * 0.1031);
  p3 += dot(p3, p3.zyx + 31.32);
  return fract((p3.x + p3.y) * p3.z);
}
float vnoise2(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash12(i);
  float b = hash12(i + vec2(1.0, 0.0));
  float c = hash12(i + vec2(0.0, 1.0));
  float d = hash12(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float vnoise3(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  vec3 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float n000 = hash13(i);
  float n100 = hash13(i + vec3(1.0, 0.0, 0.0));
  float n010 = hash13(i + vec3(0.0, 1.0, 0.0));
  float n110 = hash13(i + vec3(1.0, 1.0, 0.0));
  float n001 = hash13(i + vec3(0.0, 0.0, 1.0));
  float n101 = hash13(i + vec3(1.0, 0.0, 1.0));
  float n011 = hash13(i + vec3(0.0, 1.0, 1.0));
  float n111 = hash13(i + vec3(1.0, 1.0, 1.0));
  return mix(
    mix(mix(n000, n100, u.x), mix(n010, n110, u.x), u.y),
    mix(mix(n001, n101, u.x), mix(n011, n111, u.x), u.y),
    u.z
  );
}
`;

// ---------------------------------------------------------------------------
// Cloud pass (fullscreen raymarch into RT). Output: rgb = premultiplied linear
// HDR cloud radiance, a = transmittance.
// ---------------------------------------------------------------------------
const CLOUD_VERT = /* glsl */ `
varying vec2 vNdc;
void main() {
  vNdc = position.xy;
  gl_Position = vec4(position.xy, 1.0, 1.0);
}
`;

function cloudFrag(preset) {
  return /* glsl */ `
precision highp float;

varying vec2 vNdc;

uniform vec3 uCamPos;
uniform vec3 uCamRight;
uniform vec3 uCamUp;
uniform vec3 uCamFwd;
uniform float uTanHalfFov;
uniform float uAspect;
uniform float uTime;
uniform vec3 uSunDir;

// Tunables (exposed for the dev preview, fixed defaults in production).
uniform float uCovBias;
uniform float uTower;
uniform float uDensity;
uniform float uLightAbsorb;
uniform float uSunPow;
uniform float uAmbPow;
uniform float uSilver;
uniform vec2 uWind;

#define CLOUD_STEPS ${preset.steps}
#define CLOUD_OCT ${preset.oct}
#define COV_OCT ${preset.covOct}
#define LIGHT_STEPS ${preset.lightSteps}
#define BILLOW_OCT ${preset.billow}
#define USE_DETAIL ${preset.detail}

#define Y_BASE 240.0
#define Y_TOP 1700.0
#define SLAB_H (Y_TOP - Y_BASE)
#define MAX_DIST 10500.0
#define SIGMA_EXT 0.0058
#define SIGMA_LIGHT 0.0135

${GLSL_NOISE}

float fbm2c(vec2 p) {
  float s = 0.0;
  float a = 0.5;
  float n = 0.0;
  for (int i = 0; i < COV_OCT; i++) {
    s += a * vnoise2(p);
    n += a;
    p = p * 2.03 + vec2(17.1, 3.7);
    a *= 0.5;
  }
  return s / n;
}

// 3D fbm in [0,1].
float fbm3(vec3 p) {
  float s = 0.0;
  float a = 0.5;
  float n = 0.0;
  for (int i = 0; i < CLOUD_OCT; i++) {
    s += a * vnoise3(p);
    n += a;
    p = p * 2.03 + vec3(17.1, 3.7, 9.2);
    a *= 0.5;
  }
  return s / n;
}

// Cheap 2-sample fbm for the sun-shadow march.
float fbm3Light(vec3 p) {
  float s = 0.64 * vnoise3(p);
  p = p * 2.07 + vec3(11.3, 5.1, 2.9);
  s += 0.36 * vnoise3(p);
  return s;
}

// Billow: puffy cauliflower lobes in [0,1].
float billow3(vec3 p) {
  float s = 0.0;
  float a = 0.5;
  float n = 0.0;
  for (int i = 0; i < BILLOW_OCT; i++) {
    float v = 1.0 - abs(vnoise3(p) * 2.0 - 1.0);
    s += a * v * v;
    n += a;
    p = p * 2.07 + vec3(4.3, 8.1, 2.7);
    a *= 0.5;
  }
  return s / n;
}

// One cheap billow octave for the shadow march.
float billow1(vec3 p) {
  float v = 1.0 - abs(vnoise3(p) * 2.0 - 1.0);
  return v * v;
}

// Hand-placed hero cumulus clusters (km, cloud space before wind drift) so the
// opening composition always has billowing towers framing the sun & castle
// with plenty of azure between them. The procedural field fills the rest of
// the sky in every direction.
float heroCoverage(vec2 q) {
  float c = 0.0;
  // A. Big billowing tower left of centre (chase view hero; title copy sits over it).
  c = max(c, 1.00 * (1.0 - smoothstep(0.30, 1.26, length((q - vec2(-2.10, -4.90)) * vec2(0.92, 1.14)))));
  // B. Medium tower left-centre, further back.
  c = max(c, 0.82 * (1.0 - smoothstep(0.26, 1.02, length((q - vec2(-0.78, -5.25)) * vec2(1.02, 1.08)))));
  // C. Right-of-centre tower between the castle and the sun (warm rim light).
  c = max(c, 0.94 * (1.0 - smoothstep(0.22, 0.84, length((q - vec2(1.58, -4.86)) * vec2(0.94, 1.16)))));
  // D. Low bank behind the castle / centre horizon — gives the island a cloud bed.
  c = max(c, 0.46 * (1.0 - smoothstep(0.30, 1.18, length((q - vec2(0.35, -5.85)) * vec2(1.9, 0.82)))));
  // E. Low sunlit bank to the right of the sun, near the frame edge.
  c = max(c, 0.62 * (1.0 - smoothstep(0.30, 1.18, length((q - vec2(3.72, -4.35)) * vec2(1.05, 1.0)))));
  // F. Low far-left bank.
  c = max(c, 0.60 * (1.0 - smoothstep(0.32, 1.32, length((q - vec2(-4.45, -4.55)) * vec2(1.16, 1.0)))));
  // G. 360° companions behind / beside the rider for turnarounds and wide turns.
  c = max(c, 0.86 * (1.0 - smoothstep(0.30, 1.24, length((q - vec2(2.35, 4.65)) * vec2(1.05, 1.0)))));
  c = max(c, 0.84 * (1.0 - smoothstep(0.30, 1.24, length((q - vec2(-3.25, 4.25)) * vec2(1.0, 1.1)))));
  c = max(c, 0.72 * (1.0 - smoothstep(0.28, 1.18, length((q - vec2(0.20, 6.15)) * vec2(1.5, 1.0)))));
  c = max(c, 0.80 * (1.0 - smoothstep(0.28, 1.2, length((q - vec2(6.15, -0.20)) * vec2(1.1, 1.2)))));
  c = max(c, 0.80 * (1.0 - smoothstep(0.28, 1.2, length((q - vec2(-6.15, -0.95)) * vec2(1.1, 1.2)))));
  return c;
}

// Large-scale coverage in [0,1] for cloud space position q (km).
float coverage(vec2 q) {
  float r = length(q);
  // Keep the zenith open: clouds live in a ring beyond ~3.3 km, only rising
  // above the horizon band once the cloud slab is intersected out there.
  float ring = smoothstep(3.10, 4.45, r) * (1.0 - smoothstep(8.2, 10.4, r));
  if (ring <= 0.0) return 0.0;

  // Scattered fair-weather puffs away from the hand-placed hero clusters.
  float nA = fbm2c(q * 0.50 + vec2(13.7, 5.1));
  float nB = vnoise2(q * 1.35 + vec2(-4.2, 8.9));
  float cov = smoothstep(0.695, 0.875, nA + uCovBias) * (0.28 + 0.72 * smoothstep(0.34, 0.76, nB + nA * 0.28));
  cov *= 0.72;

  // Irregular, organically lobed hero clusters.
  float warp = (vnoise2(q * 2.1 + vec2(7.3, 2.6)) - 0.5) * 0.42;
  float warp2 = (vnoise2(q * 4.3 + vec2(-2.1, 5.8)) - 0.5) * 0.14;
  vec2 hq = q + vec2(warp + warp2, warp * 0.7 - warp2 * 0.6);
  float hero = heroCoverage(hq);
  cov = max(cov, hero);

  // Tear a few gaps / lobes into cloud edges so they read organic, not blobby.
  float tear = vnoise2(q * 2.6 + vec2(2.2, 7.4)) * 0.65 + vnoise2(q * 5.1 + vec2(9.1, 1.3)) * 0.35;
  cov *= mix(0.62, 1.0, smoothstep(0.24, 0.66, tear + hero * 0.42));
  return clamp(cov * ring, 0.0, 1.0);
}

float topHeight(float cov) {
  return clamp((0.10 + 0.94 * pow(cov, 1.6)) * uTower, 0.11, 1.02);
}

// Cumulus profile: rounded, lumpy tops whose height grows with coverage and
// varies with a low-frequency 2D field so towers never read as flat plateaus.
float cloudTop(float cov, vec2 q) {
  float lump = fbm2c(q * 1.12 + vec2(4.1, 8.7)) - 0.5;
  float lump2 = vnoise2(q * 2.35 + vec2(-2.6, 3.4)) - 0.5;
  return clamp((0.24 + 0.70 * cov + lump * 0.80 + lump2 * 0.20) * uTower, 0.15, 1.0);
}

// Primary density. Returns density 0..1; outputs coverage and topH for the
// (reused) sun-shadow march.
float cloudDensity(vec3 p, out float oCov, out float oTopH) {
  vec3 q = p * 0.001;
  q.xz += uWind;
  float h = (p.y - Y_BASE) / SLAB_H;
  oCov = 0.0;
  oTopH = 0.0;
  if (h < 0.0 || h > 1.02) return 0.0;
  float ramp = smoothstep(0.012, 0.085, h);
  if (ramp <= 0.0) return 0.0;
  float cov = coverage(q.xz);
  if (cov < 0.04) return 0.0;
  float top = cloudTop(cov, q.xz);
  oCov = cov;
  oTopH = top;
  if (h > top * 1.08) return 0.0;
  float topFade = 1.0 - smoothstep(top * 0.42, top * 1.02, h);
  float shape = cov * ramp * topFade;
  if (shape < 0.018) return 0.0;

  // Big soft billows carved by low-frequency 3D noise (smooth for the march,
  // but with enough contrast to sculpt cauliflower lobes and shadowed pockets).
  float n = fbm3(q * vec3(0.74, 0.88, 0.74) + vec3(0.0, h * 1.05, 0.0));
  float b = billow3(q * vec3(1.32, 1.58, 1.32) + vec3(3.7, 1.1, 8.3));
  float field = shape * 1.74 + (n - 0.5) * 1.38 + (b - 0.55) * 1.36 - 0.98;
  return smoothstep(0.0, 0.34, field);
}

// Cheap density for the sun-shadow march.
float cloudDensityLight(vec3 p, float cov, float topH) {
  vec3 q = p * 0.001;
  q.xz += uWind;
  float h = (p.y - Y_BASE) / SLAB_H;
  if (h < 0.0 || h > topH * 1.08 || cov < 0.04) return 0.0;
  float ramp = smoothstep(0.012, 0.085, h);
  if (ramp <= 0.0) return 0.0;
  float topFade = 1.0 - smoothstep(topH * 0.42, topH * 1.02, h);
  if (topFade <= 0.0) return 0.0;
  float shape = cov * ramp * topFade;
  float n = fbm3Light(q * vec3(0.74, 0.88, 0.74) + vec3(0.0, h * 1.05, 0.0));
  float b = billow1(q * vec3(1.32, 1.58, 1.32) + vec3(3.7, 1.1, 8.3));
  float field = shape * 1.74 + (n - 0.5) * 1.38 + (b - 0.55) * 1.36 - 0.98;
  return smoothstep(0.0, 0.34, field);
}

// Transmittance to the sun from p.
float sunTransmittance(vec3 p, float cov, float topH) {
  float tau = 0.0;
  tau += cloudDensityLight(p + uSunDir * 70.0, cov, topH) * 70.0;
#if LIGHT_STEPS > 1
  tau += cloudDensityLight(p + uSunDir * 210.0, cov, topH) * 205.0;
#endif
  return exp(-tau * SIGMA_LIGHT * uLightAbsorb);
}

vec3 horizonHaze() {
  return vec3(0.86, 0.62, 0.40);
}

vec3 cloudLight(vec3 p, vec3 rd, float h, float cov, float topH, out float Ts, out float silver) {
  Ts = sunTransmittance(p, cov, topH);
  silver = pow(Ts, 4.0);
  float Ts2 = pow(Ts, 0.42); // cheap multiple-scattering fill
  float cosT = clamp(dot(rd, uSunDir), 0.0, 1.0);
  // Forward scattering: clouds glow when looking toward the sun.
  float phase = 0.62 + 0.58 * pow(cosT, 4.0) + 0.42 * pow(cosT, 14.0);

  float hh = smoothstep(0.06, 0.72, h);
  // Sun colour: warm cream-gold.
  vec3 sunLow = vec3(1.50, 0.98, 0.50);
  vec3 sunHigh = vec3(2.15, 1.72, 1.24);
  vec3 sunCol = mix(sunLow, sunHigh, hh);
  // Soft sky/ambient fill: cool blue in the body, cream lift on the sunlit flank.
  vec3 ambLow = vec3(0.105, 0.135, 0.255);
  vec3 ambHigh = vec3(0.20, 0.25, 0.42);
  vec3 ambCol = mix(ambLow, ambHigh, smoothstep(0.04, 0.72, h));

  vec3 col = ambCol * uAmbPow + sunCol * (Ts * 1.30 + Ts2 * 0.36) * phase * uSunPow;
  // Warm multiple-scattering glow through the body toward the sun.
  col += vec3(0.58, 0.42, 0.27) * (0.30 + 0.70 * phase) * (0.35 + 0.65 * Ts2) * uSunPow;
  // Cool sky fill on the upper lobes so they read as luminous, not gray.
  col += vec3(0.10, 0.145, 0.25) * smoothstep(0.30, 0.90, h);

  // Backlit translucency: thin cloud near the sun glows warm gold through.
  col += vec3(1.28, 0.82, 0.38) * pow(cosT, 7.0) * (1.0 - Ts) * 0.46;

  // Warm underlighting on cloud bases near the sun.
  col += vec3(0.78, 0.40, 0.15) * (1.0 - hh) * Ts * (0.25 + 0.75 * pow(cosT, 2.0)) * 0.70;

  // Deepen the shaded underside so the lit crowns pop with volume.
  col *= mix(0.58, 1.0, smoothstep(0.02, 0.52, h));

  // Silver lining: thin sunlit edges near the sun blaze warm-white.
  float rim = silver * uSilver;
  col += vec3(2.05, 1.68, 1.16) * rim * (0.28 + 1.65 * pow(cosT, 2.6));

  return col;
}

void main() {
  vec2 ndc = vNdc;
  vec3 rdView = normalize(vec3(ndc.x * uTanHalfFov * uAspect, ndc.y * uTanHalfFov, -1.0));
  vec3 rd = normalize(uCamRight * rdView.x + uCamUp * rdView.y + uCamFwd * (-rdView.z));

  vec3 acc = vec3(0.0);
  float T = 1.0;

  if (rd.y > 0.004) {
    float t0 = max((Y_BASE - uCamPos.y) / rd.y, 0.0);
    float t1 = min((Y_TOP - uCamPos.y) / rd.y, 10200.0);
    // Bounded uniform march: every ray spends its budget inside the cloud band
    // (uniform steps resolve billows far better than geometric stepping, which
    // took only 3-4 samples through a 1 km tower). Jitter + 9-tap filter hides
    // the step pattern.
    float tStart = t0;
    float tEnd = min(t1, t0 + 5600.0);
    if (tStart < tEnd && tStart < 9600.0) {
      float jitter = hash12(gl_FragCoord.xy + 17.31);
      float dt = (tEnd - tStart) / float(CLOUD_STEPS);
      float t = tStart + jitter * dt;
      for (int i = 0; i < CLOUD_STEPS; i++) {
        vec3 p = uCamPos + rd * t;
        float cov, topH;
        float dens = cloudDensity(p, cov, topH);
        dens *= (1.0 - smoothstep(8000.0, 9700.0, t)) * uDensity;
        if (dens > 0.004) {
          float h = (p.y - Y_BASE) / SLAB_H;
          float Ts, silver;
          vec3 lit = cloudLight(p, rd, h, cov, topH, Ts, silver);
          // Aerial perspective: distant clouds lift gently toward warm haze.
          float hazeMix = smoothstep(4500.0, 10000.0, t) * 0.26;
          lit = mix(lit, horizonHaze() * (0.66 + 0.34 * uSunPow), hazeMix);
          float a = 1.0 - exp(-dens * dt * SIGMA_EXT);
          acc += T * a * lit;
          T *= 1.0 - a;
          if (T < 0.02) break;
        }
        t += dt;
      }
    }
  }

  gl_FragColor = vec4(acc, clamp(T, 0.0, 1.0));
}
`;
}

// ---------------------------------------------------------------------------
// Sky dome shaders: full-res gradient, sun, cirrus, rays + cloud composite.
// ---------------------------------------------------------------------------
const DOME_VERT = /* glsl */ `
varying vec3 vDir;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vDir = wp.xyz - cameraPosition;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const DOME_FRAG = /* glsl */ `
precision highp float;

varying vec3 vDir;

uniform vec3 uSunDir;
uniform float uTime;
uniform sampler2D uCloudTex;
uniform vec2 uCloudTexel;
uniform mat4 uSkyVP;
uniform vec3 uSkyCamPos;
uniform float uSunDisc;
uniform float uSunHalo;
uniform float uCirrus;
uniform float uDebugView;

${GLSL_NOISE}

float fbm2d(vec2 p, int oct) {
  float s = 0.0;
  float a = 0.5;
  float n = 0.0;
  for (int i = 0; i < oct; i++) {
    s += a * vnoise2(p);
    n += a;
    p = p * 2.03 + vec2(13.1, 7.7);
    a *= 0.5;
  }
  return s / n;
}

vec3 skyGradient(vec3 d) {
  float e = d.y;
  float ee = clamp(e, 0.0, 1.0);
  vec2 dxz = d.xz / max(length(d.xz), 1e-4);
  vec2 sunXZ = normalize(uSunDir.xz);
  float az = max(dot(dxz, sunXZ), 0.0);

  // Horizon: warm cream-peach, heating to gold toward the sun.
  vec3 horCool = vec3(0.80, 0.60, 0.40);
  vec3 horWarm = vec3(1.32, 0.72, 0.30);
  vec3 hor = mix(horCool, horWarm, pow(az, 3.0) * 0.94);

  // Low-mid sky: luminous pale azure.
  vec3 low = mix(vec3(0.155, 0.34, 0.72), vec3(0.24, 0.40, 0.68), pow(az, 2.6) * 0.45);
  // Upper sky: rich saturated azure.
  vec3 mid = mix(vec3(0.040, 0.175, 0.62), vec3(0.065, 0.215, 0.63), pow(az, 2.0) * 0.42);
  // Zenith: deep clear azure.
  vec3 zen = vec3(0.014, 0.070, 0.46);

  vec3 col = mix(hor, low, smoothstep(0.0, 0.095, ee));
  col = mix(col, mid, smoothstep(0.075, 0.32, ee));
  col = mix(col, zen, smoothstep(0.30, 0.88, ee));

  // Below the horizon: warm haze so no seam ever shows under terrain.
  if (e < 0.0) {
    col = mix(hor, vec3(0.58, 0.44, 0.31), clamp(-e * 3.5, 0.0, 1.0));
  }
  return col;
}

float sunRays(vec3 d, float c) {
  vec3 sx = normalize(cross(uSunDir, vec3(0.0, 1.0, 0.0)));
  vec3 sy = cross(uSunDir, sx);
  float a = atan(dot(d, sy), dot(d, sx));
  float r = 1.0 - c;
  float r1 = vnoise2(vec2(a * 4.0 + 3.0, 1.3));
  float r2 = vnoise2(vec2(a * 9.0 - 2.0, 7.9));
  float streak = smoothstep(0.48, 0.88, r1 * 0.62 + r2 * 0.38);
  float falloff = smoothstep(0.0, 0.05, r) * (1.0 - smoothstep(0.11, 0.52, r));
  return streak * falloff;
}

void main() {
  vec3 dir = normalize(vDir);
  vec3 col = skyGradient(dir);

  float c = max(dot(dir, uSunDir), 0.0);

  // --- wispy high cirrus (very subtle, sun-warmed) --------------------------
  {
    float e = dir.y;
    vec2 cuv = dir.xz / max(e + 0.20, 0.06);
    cuv = cuv * vec2(0.50, 1.0);
    cuv += vec2(uTime * 0.005, uTime * 0.002);
    float w1 = fbm2d(cuv * 0.40 + vec2(2.3, 9.1), 3);
    float w2 = fbm2d(cuv * vec2(1.0, 1.5) + vec2(-7.4, 3.2), 2);
    float wisp = smoothstep(0.58, 0.88, w1 * 0.68 + w2 * 0.32);
    float band = smoothstep(0.12, 0.28, e) * (1.0 - smoothstep(0.60, 1.0, e) * 0.6);
    float a = wisp * band * 0.075 * uCirrus;
    vec3 cirrusCol = mix(vec3(0.86, 0.78, 0.70), vec3(1.18, 0.86, 0.60), pow(max(dot(normalize(dir.xz + 1e-4), normalize(uSunDir.xz)), 0.0), 3.0));
    col = mix(col, cirrusCol, a);
  }

  // --- golden-hour sun: warm mix nearby, golden corona, cream disc ----------
  float disc = smoothstep(0.99988, 0.999955, c);
  // Wide warm blend around the sun (mix, not add, so it stays golden instead
  // of turning lavender where it meets the azure).
  float wWide = pow(c, 34.0);
  col = mix(col, vec3(1.38, 0.88, 0.44), wWide * 0.60);
  // Golden glow layers (tight; broad additives wash the sky out).
  col += vec3(1.34, 0.76, 0.30) * pow(c, 80.0) * 0.55 * uSunHalo;
  col += vec3(1.55, 1.12, 0.64) * pow(c, 700.0) * 0.62 * uSunHalo;
  float rays = sunRays(dir, c);
  col += vec3(1.0, 0.74, 0.42) * rays * (0.018 + 0.09 * pow(c, 9.0));
  // --- composite volumetric clouds (5-tap soft sample) ----------------------
  vec4 clip = uSkyVP * vec4(uSkyCamPos + dir * 100.0, 1.0);
  vec2 uv = clip.xy / max(clip.w, 1e-4) * 0.5 + 0.5;
  vec2 tx = uCloudTexel * 1.5;
  vec4 cl = texture2D(uCloudTex, clamp(uv, 0.0, 1.0)) * 0.25;
  cl += texture2D(uCloudTex, clamp(uv + vec2(tx.x, 0.0), 0.0, 1.0)) * 0.125;
  cl += texture2D(uCloudTex, clamp(uv + vec2(-tx.x, 0.0), 0.0, 1.0)) * 0.125;
  cl += texture2D(uCloudTex, clamp(uv + vec2(0.0, tx.y), 0.0, 1.0)) * 0.125;
  cl += texture2D(uCloudTex, clamp(uv + vec2(0.0, -tx.y), 0.0, 1.0)) * 0.125;
  cl += texture2D(uCloudTex, clamp(uv + vec2(tx.x, tx.y), 0.0, 1.0)) * 0.0625;
  cl += texture2D(uCloudTex, clamp(uv + vec2(-tx.x, tx.y), 0.0, 1.0)) * 0.0625;
  cl += texture2D(uCloudTex, clamp(uv + vec2(tx.x, -tx.y), 0.0, 1.0)) * 0.0625;
  cl += texture2D(uCloudTex, clamp(uv + vec2(-tx.x, -tx.y), 0.0, 1.0)) * 0.0625;
  col = col * cl.a + cl.rgb;

  // Soft highlight knee: keep sky, clouds and sun haze just under the bloom
  // threshold so the image stays crisp; only the sun disc (added below) and
  // true emissives in the scene are allowed to bloom.
  {
    float m = max(col.r, max(col.g, col.b));
    const float knee = 0.92;
    if (m > knee) {
      float ex = m - knee;
      float nm = knee + ex / (1.0 + ex * 2.6);
      col *= nm / m;
    }
  }

  // Sun disc + hot inner corona, composited after the knee so they bloom.
  col += vec3(5.2, 3.6, 1.65) * disc * uSunDisc;
  col += vec3(1.6, 1.16, 0.66) * pow(c, 900.0) * 0.95 * uSunHalo;

  if (uDebugView > 0.5) {
    if (uDebugView < 1.5) col = vec3(1.0 - cl.a);
    else if (uDebugView < 2.5) col = cl.rgb * 0.5;
    else col = vec3(0.2 + 0.8 * cl.a, 0.2 + 0.8 * cl.a, 0.2 + 0.8 * cl.a);
  }

  // Dither to defeat banding in the smooth gradients after tone mapping.
  float dth = hash12(gl_FragCoord.xy * 0.7 + 13.0) - 0.5;
  col += dth * (0.0026 + 0.0026 * length(col));

  gl_FragColor = vec4(max(col, vec3(0.0)), 1.0);
}
`;

// ---------------------------------------------------------------------------
// Factory
// ---------------------------------------------------------------------------
export function createSky(scene, renderer) {
  const state = {
    quality: 2,
    elapsed: 0,
    hasCloudPass: false,
  };

  // Shared tunables for the cloud pass.
  const tune = {
    uCovBias: { value: 0.0 },
    uTower: { value: 0.90 },
    uDensity: { value: 1.08 },
    uLightAbsorb: { value: 2.15 },
    uSunPow: { value: 1.08 },
    uAmbPow: { value: 0.78 },
    uSilver: { value: 0.85 },
    uWind: { value: new THREE.Vector2(0, 0) },
  };

  // --- cloud render target & pass -----------------------------------------
  const cloudScene = new THREE.Scene();
  const cloudCamera = new THREE.Camera();
  const cloudGeo = new THREE.BufferGeometry();
  cloudGeo.setAttribute(
    'position',
    new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3)
  );

  let cloudMat = null;
  let cloudRT = null;
  let rtW = 0;
  let rtH = 0;

  const cloudUniforms = {
    uCamPos: { value: new THREE.Vector3() },
    uCamRight: { value: new THREE.Vector3(1, 0, 0) },
    uCamUp: { value: new THREE.Vector3(0, 1, 0) },
    uCamFwd: { value: new THREE.Vector3(0, 0, -1) },
    uTanHalfFov: { value: Math.tan((55 * Math.PI) / 360) },
    uAspect: { value: 16 / 10 },
    uTime: { value: 0 },
    uSunDir: { value: SUN.clone() },
    ...tune,
  };

  function buildCloudMaterial(q) {
    const preset = QUALITY_PRESETS[q] || QUALITY_PRESETS[2];
    if (cloudMat) cloudMat.dispose();
    cloudMat = new THREE.ShaderMaterial({
      uniforms: cloudUniforms,
      vertexShader: CLOUD_VERT,
      fragmentShader: cloudFrag(preset),
      depthTest: false,
      depthWrite: false,
      fog: false,
      toneMapped: false,
    });
    const mesh = new THREE.Mesh(cloudGeo, cloudMat);
    mesh.frustumCulled = false;
    cloudScene.clear();
    cloudScene.add(mesh);
  }

  // --- visible dome ---------------------------------------------------------
  const domeUniforms = {
    uSunDir: { value: SUN.clone() },
    uTime: { value: 0 },
    uCloudTex: { value: null },
    uCloudTexel: { value: new THREE.Vector2(1 / 800, 1 / 500) },
    uSkyVP: { value: new THREE.Matrix4() },
    uSkyCamPos: { value: new THREE.Vector3() },
    uSunDisc: { value: 1.0 },
    uSunHalo: { value: 1.0 },
    uCirrus: { value: 1.0 },
    uDebugView: { value: 0.0 },
  };

  const domeMat = new THREE.ShaderMaterial({
    uniforms: domeUniforms,
    vertexShader: DOME_VERT,
    fragmentShader: DOME_FRAG,
    side: THREE.BackSide,
    depthWrite: false,
    depthTest: true,
    fog: false,
    toneMapped: false,
  });

  const domeGeo = new THREE.SphereGeometry(4000, 48, 32);
  const dome = new THREE.Mesh(domeGeo, domeMat);
  dome.name = 'SkyDome';
  dome.renderOrder = -1000;
  dome.frustumCulled = false;
  dome.matrixAutoUpdate = true;
  scene.add(dome);

  // Camera state used for the cloud pass (kept for dome sampling).
  const savedCam = {
    pos: new THREE.Vector3(0, 10, 0),
    world: new THREE.Matrix4(),
    proj: new THREE.Matrix4(),
    valid: false,
  };
  const _size = new THREE.Vector2();

  function ensureRT() {
    const preset = QUALITY_PRESETS[state.quality] || QUALITY_PRESETS[2];
    renderer.getDrawingBufferSize(_size);
    const bufW = Math.max(2, Math.floor(_size.x));
    const bufH = Math.max(2, Math.floor(_size.y));
    const scale = Math.min(1, Math.sqrt(preset.budget / (bufW * bufH)));
    const w = Math.max(64, Math.round(bufW * scale));
    const h = Math.max(64, Math.round(bufH * scale));
    if (cloudRT && w === rtW && h === rtH) return;
    rtW = w;
    rtH = h;
    if (cloudRT) cloudRT.dispose();
    cloudRT = new THREE.WebGLRenderTarget(w, h, {
      type: THREE.HalfFloatType,
      format: THREE.RGBAFormat,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      wrapS: THREE.ClampToEdgeWrapping,
      wrapT: THREE.ClampToEdgeWrapping,
      depthBuffer: false,
      stencilBuffer: false,
      generateMipmaps: false,
    });
    cloudRT.texture.colorSpace = THREE.NoColorSpace;
    cloudRT.texture.name = 'SkyCloudRT';
    domeUniforms.uCloudTex.value = cloudRT.texture;
    domeUniforms.uCloudTexel.value.set(1 / w, 1 / h);
  }

  function renderCloudPass(camera, elapsed) {
    ensureRT();
    if (!cloudMat || !cloudRT) return;

    camera.updateMatrixWorld();
    const me = camera.matrixWorld.elements;
    cloudUniforms.uCamPos.value.copy(camera.position);
    cloudUniforms.uCamRight.value.set(me[0], me[1], me[2]);
    cloudUniforms.uCamUp.value.set(me[4], me[5], me[6]);
    cloudUniforms.uCamFwd.value.set(-me[8], -me[9], -me[10]);
    const fov = camera.isPerspectiveCamera ? camera.fov : 55;
    cloudUniforms.uTanHalfFov.value = Math.tan((fov * Math.PI) / 360);
    cloudUniforms.uAspect.value = camera.isPerspectiveCamera
      ? camera.aspect || 16 / 10
      : 16 / 10;
    cloudUniforms.uTime.value = elapsed;
    tune.uWind.value.set(-0.0075 * elapsed, 0.0032 * elapsed);

    // Save camera for resolution-independent dome sampling of the cloud RT.
    savedCam.pos.copy(camera.position);
    savedCam.world.copy(camera.matrixWorld);
    savedCam.proj.copy(camera.projectionMatrix);
    savedCam.valid = true;
    domeUniforms.uSkyVP.value.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    domeUniforms.uSkyCamPos.value.copy(camera.position);
    domeUniforms.uTime.value = elapsed;

    const prevTarget = renderer.getRenderTarget();
    const prevAutoClear = renderer.autoClear;
    renderer.autoClear = true;
    renderer.setRenderTarget(cloudRT);
    renderer.render(cloudScene, cloudCamera);
    renderer.setRenderTarget(prevTarget);
    renderer.autoClear = prevAutoClear;
    state.hasCloudPass = true;
    domeMat.uniformsNeedUpdate = true;
  }

  function cameraMatches(camera) {
    if (!savedCam.valid) return false;
    const m = camera.matrixWorld.elements;
    const s = savedCam.world.elements;
    for (let i = 0; i < 16; i++) {
      if (Math.abs(m[i] - s[i]) > 1e-5) return false;
    }
    const p = camera.projectionMatrix.elements;
    const sp = savedCam.proj.elements;
    for (let i = 0; i < 16; i++) {
      if (Math.abs(p[i] - sp[i]) > 1e-6) return false;
    }
    return true;
  }

  // If the renderer's camera differs from the one used in update() (e.g. the
  // lead updates the camera after calling sky.update), refresh the cloud pass
  // right before the dome is drawn so the sky is never one frame stale.
  dome.onBeforeRender = function (r, sc, camera, geometry, material) {
    if (camera && camera.isPerspectiveCamera) {
      camera.updateMatrixWorld();
      if (!cameraMatches(camera)) {
        renderCloudPass(camera, state.elapsed);
      }
      if (dome.position.distanceToSquared(camera.position) > 4.0) {
        dome.position.copy(camera.position);
        dome.updateMatrixWorld();
      }
    }
  };

  // First-time setup.
  buildCloudMaterial(state.quality);
  ensureRT();

  function setQuality(q) {
    const nq = Math.max(0, Math.min(2, Math.round(q ?? 2)));
    if (nq === state.quality && cloudMat) return;
    state.quality = nq;
    buildCloudMaterial(nq);
    rtW = 0;
    rtH = 0;
    ensureRT();
    domeMat.uniformsNeedUpdate = true;
  }

  function update(dt, elapsed, camera) {
    const t = typeof elapsed === 'number' ? elapsed : state.elapsed + (dt || 0);
    state.elapsed = t;
    if (camera) {
      camera.updateMatrixWorld();
      dome.position.copy(camera.position);
      dome.updateMatrixWorld();
      renderCloudPass(camera, t);
    }
  }

  return {
    mesh: dome,
    update,
    setQuality,
    // Extras for lead integration / debugging (non-breaking).
    tune,
    domeUniforms,
    get quality() {
      return state.quality;
    },
    get cloudRenderTarget() {
      return cloudRT;
    },
    get cloudSize() {
      return { w: rtW, h: rtH };
    },
    dispose() {
      scene.remove(dome);
      domeGeo.dispose();
      domeMat.dispose();
      cloudGeo.dispose();
      if (cloudMat) cloudMat.dispose();
      if (cloudRT) cloudRT.dispose();
    },
  };
}

export default createSky;
