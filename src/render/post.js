// Cinematic post-processing: HDR render -> bloom -> custom tone-map & color grade.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { THEME } from '../core/theme.js';

const GradeShader = {
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uExposure: { value: THEME.exposure },
    uSaturation: { value: THEME.saturation },
    uVignette: { value: THEME.vignette },
    uGrain: { value: THEME.grain },
    uChroma: { value: 0.5 },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    precision highp float;
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uExposure;
    uniform float uSaturation;
    uniform float uVignette;
    uniform float uGrain;
    uniform float uChroma;
    varying vec2 vUv;

    // ACES filmic approximation (Narkowicz), linear in -> linear out.
    vec3 aces(vec3 x) {
      const float a = 2.51, b = 0.03, c = 2.43, d = 0.59, e = 0.14;
      return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
    }

    vec3 linearToSRGB(vec3 c) {
      return mix(1.055 * pow(max(c, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055, c * 12.92, step(c, vec3(0.0031308)));
    }

    float hash12(vec2 p) {
      vec3 p3 = fract(vec3(p.xyx) * 0.1031);
      p3 += dot(p3, p3.yzx + 33.33);
      return fract((p3.x + p3.y) * p3.z);
    }

    void main() {
      vec2 uv = vUv;
      vec2 c = uv - 0.5;
      float r2 = dot(c, c);

      // Gentle lens chromatic aberration toward the edges.
      vec2 ca = c * r2 * (0.0030 * uChroma);
      vec3 col;
      col.r = texture2D(tDiffuse, uv + ca).r;
      col.g = texture2D(tDiffuse, uv).g;
      col.b = texture2D(tDiffuse, uv - ca).b;

      // Soft highlight roll-off before exposure to keep sun & clouds creamy.
      col = max(col, vec3(0.0));
      col *= uExposure;
      col = aces(col);
      col = linearToSRGB(col);

      // --- Storybook grade: golden highlights, cool lifted shadows, lush mids ---
      float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
      // Split tone: teal-violet in the shadows, honey gold in the lights.
      vec3 shadowTint = vec3(0.90, 0.97, 1.07);
      vec3 highlightTint = vec3(1.055, 1.012, 0.935);
      vec3 tint = mix(shadowTint, highlightTint, smoothstep(0.08, 0.78, luma));
      col *= tint;
      // Saturation.
      float l2 = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(vec3(l2), col, uSaturation);
      // Gentle S-curve contrast.
      col = clamp(col, 0.0, 1.0);
      col = mix(col, col * col * (3.0 - 2.0 * col), 0.22);
      // Lift the deepest blacks very slightly for a painterly matte finish.
      col = col * 0.988 + vec3(0.007, 0.008, 0.011);

      // Vignette (wide & soft, weighted toward the corners).
      float vig = smoothstep(0.28, 0.92, length(c * vec2(1.0, 0.92)) * 1.25);
      col *= 1.0 - uVignette * vig;

      // Fine film grain + dither.
      float n = hash12(gl_FragCoord.xy + floor(uTime * 24.0) * 17.0);
      col += (n - 0.5) * uGrain;
      col += (hash12(gl_FragCoord.xy * 1.7) - 0.5) * (1.0 / 255.0);

      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
    }
  `,
};

export function createPost(renderer, scene, camera) {
  const rt = new THREE.WebGLRenderTarget(4, 4, {
    type: THREE.HalfFloatType,
    samples: 4,
    depthBuffer: true,
    stencilBuffer: false,
  });
  rt.texture.name = 'Sunward.Composer';
  const composer = new EffectComposer(renderer, rt);
  composer.setPixelRatio(1);

  const renderPass = new RenderPass(scene, camera);
  renderPass.clearColor = new THREE.Color(0x9bd0ef);
  composer.addPass(renderPass);

  const bloomPass = new UnrealBloomPass(
    new THREE.Vector2(1, 1),
    THEME.bloomStrength,
    THEME.bloomRadius,
    THEME.bloomThreshold
  );
  bloomPass.threshold = THEME.bloomThreshold;
  bloomPass.strength = THEME.bloomStrength;
  bloomPass.radius = THEME.bloomRadius;
  composer.addPass(bloomPass);

  const finalPass = new ShaderPass(GradeShader);
  finalPass.uniforms.uExposure.value = THEME.exposure;
  composer.addPass(finalPass);

  let quality = 2;

  function pixelRatioFor(q, dpr) {
    const cap = q === 0 ? 1.0 : q === 1 ? 1.25 : 1.5;
    return Math.min(dpr || window.devicePixelRatio || 1, cap);
  }

  return {
    composer,
    bloomPass,
    finalPass,
    renderPass,
    render(dt, elapsed) {
      finalPass.uniforms.uTime.value = elapsed;
      composer.render(dt);
    },
    setSize(w, h, dpr = window.devicePixelRatio || 1) {
      const pr = pixelRatioFor(quality, dpr);
      renderer.setPixelRatio(pr);
      renderer.setSize(w, h, false);
      composer.setPixelRatio(pr);
      composer.setSize(w, h);
    },
    setQuality(q) {
      quality = q;
      const pr = pixelRatioFor(q, window.devicePixelRatio || 1);
      renderer.setPixelRatio(pr);
      renderer.setSize(window.innerWidth, window.innerHeight, false);
      composer.setPixelRatio(pr);
      composer.setSize(window.innerWidth, window.innerHeight);
      bloomPass.strength = q === 0 ? THEME.bloomStrength * 0.8 : THEME.bloomStrength;
      finalPass.uniforms.uGrain.value = q === 0 ? THEME.grain * 0.6 : THEME.grain;
    },
    setExposure(v) {
      finalPass.uniforms.uExposure.value = v;
    },
    dispose() {
      composer.dispose();
      rt.dispose();
    },
  };
}
