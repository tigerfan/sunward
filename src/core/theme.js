// Visual identity: palette, atmosphere, wind and post-processing constants.
// Shared by the sky, lighting, vegetation shaders, cape and UI.

export const THEME = {
  // Warm late-afternoon Ghibli light.
  sunColor: 0xffe8b8,
  sunIntensity: 3.85,
  hemiSkyColor: 0xa9d8ff,
  hemiGroundColor: 0x8a9646,
  hemiIntensity: 1.12,
  ambientColor: 0xffe4bd,
  ambientIntensity: 0.16,

  fogColor: 0xecd7b0,
  fogNear: 85,
  fogFar: 430,

  // Post-processing.
  exposure: 0.94,
  bloomStrength: 0.24,
  bloomRadius: 0.34,
  bloomThreshold: 1.02,
  saturation: 1.2,
  vignette: 0.36,
  grain: 0.022,

  // Global breeze blowing from ahead-right toward the rider's left/back.
  windX: -3.8,
  windZ: 2.6,
  windGustX: 1.4,
  windGustZ: 0.9,
};

export const QUALITY = {
  LOW: 0,
  MEDIUM: 1,
  HIGH: 2,
};
