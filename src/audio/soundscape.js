// SUNWARD — procedural soundscape.
// Pure Web Audio, zero assets: a warm, sparse pastoral score (felt piano, harp,
// pad, soft bass, shimmer), a wind bed and freewheel whirr that follow speed,
// occasional birdsong and distant wind chimes, plus light SFX for pickups,
// boost, hop and landing.
//
// Design notes:
//  - Lazy: nothing is created until start() is called from a user gesture.
//  - Master chain: buses -> master gain -> compressor -> analyser -> destination.
//  - All level changes use ramps / setTargetAtTime (no zipper noise, no clicks).
//  - setSpeed() is allocation-free and throttled so it is safe to call per frame.
//  - Everything degrades to a silent no-op when Web Audio is unavailable.
//
// API: createSoundscape() -> { start, setMuted, setPaused, setSpeed, collect,
//      boostStart, jump, land, stop, isStarted } (+ debug() for tests).

const BPM = 80;
const BEAT = 60 / BPM; // 0.75 s
const BAR = BEAT * 4; // 3.0 s
const LOOKAHEAD = 0.42; // seconds of music scheduled ahead
const TICK_MS = 90;
const MASTER_LEVEL = 0.82;

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const rand = (a, b) => a + Math.random() * (b - a);
const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);

// ── Composition ─────────────────────────────────────────────────────────────
// D major, 80 bpm, 16-bar A/B pastoral loop:
//   A: Dmaj9 | Bm7 | Gmaj7 | A6 | Dmaj9 | Bm7 | Em9 | A7sus4
//   B: F#m7  | Bm7 | Gmaj7 | A6 | Dmaj9/F# | Bm7 | Em9 | A7sus4
// pad = midi notes for the warm pad, arp = harp pool (low -> high),
// bass/alt = root and answering bass note.
const PROG = [
  { name: 'Dmaj9', bass: 38, alt: 45, pad: [50, 57, 61, 64, 66], arp: [50, 54, 57, 61, 64, 66, 69, 73] },
  { name: 'Bm7', bass: 35, alt: 42, pad: [47, 54, 57, 62, 66], arp: [47, 50, 54, 57, 59, 62, 66, 69] },
  { name: 'Gmaj7', bass: 43, alt: 47, pad: [50, 54, 59, 62, 66], arp: [55, 59, 62, 66, 67, 71, 74, 78] },
  { name: 'A6', bass: 45, alt: 40, pad: [45, 52, 57, 61, 66], arp: [52, 57, 61, 64, 66, 69, 73, 76] },
  { name: 'Dmaj9', bass: 38, alt: 45, pad: [50, 57, 61, 64, 66], arp: [50, 54, 57, 61, 64, 66, 69, 73] },
  { name: 'Bm7', bass: 35, alt: 42, pad: [47, 54, 57, 62, 66], arp: [47, 50, 54, 57, 59, 62, 66, 69] },
  { name: 'Em9', bass: 40, alt: 47, pad: [52, 55, 59, 62, 66], arp: [52, 55, 59, 62, 64, 66, 71, 74] },
  { name: 'A7sus4', bass: 45, alt: 40, pad: [45, 52, 57, 62, 64], arp: [57, 62, 64, 67, 69, 74, 76, 79] },
  { name: 'F#m7', bass: 42, alt: 49, pad: [49, 54, 57, 61, 64], arp: [54, 57, 61, 64, 66, 69, 73, 76] },
  { name: 'Bm7', bass: 35, alt: 42, pad: [47, 54, 57, 62, 66], arp: [47, 50, 54, 57, 59, 62, 66, 69] },
  { name: 'Gmaj7', bass: 43, alt: 47, pad: [50, 54, 59, 62, 66], arp: [55, 59, 62, 66, 67, 71, 74, 78] },
  { name: 'A6', bass: 45, alt: 40, pad: [45, 52, 57, 61, 66], arp: [52, 57, 61, 64, 66, 69, 73, 76] },
  { name: 'Dmaj9/F#', bass: 42, alt: 38, pad: [54, 57, 61, 64, 66], arp: [50, 54, 57, 61, 64, 66, 69, 73] },
  { name: 'Bm7', bass: 35, alt: 42, pad: [47, 54, 57, 62, 66], arp: [47, 50, 54, 57, 59, 62, 66, 69] },
  { name: 'Em9', bass: 40, alt: 47, pad: [52, 55, 59, 62, 66], arp: [52, 55, 59, 62, 64, 66, 71, 74] },
  { name: 'A7sus4', bass: 45, alt: 40, pad: [45, 52, 57, 62, 64], arp: [57, 62, 64, 67, 69, 74, 76, 79] },
];

// Harp arpeggio figures: [beat, arpPoolIndex, velocity]
const ARP_PATTERNS = [
  [[0, 0, 0.92], [0.5, 2, 0.58], [1, 3, 0.68], [1.5, 4, 0.62], [2, 5, 0.78], [2.5, 4, 0.58], [3, 6, 0.68], [3.5, 3, 0.56]],
  [[0.5, 1, 0.62], [1, 2, 0.68], [1.5, 3, 0.72], [2, 4, 0.78], [2.5, 5, 0.64], [3, 4, 0.66], [3.5, 2, 0.56]],
  [[0, 0, 0.9], [0.5, 1, 0.58], [1, 3, 0.68], [1.5, 2, 0.6], [2, 5, 0.78], [2.5, 4, 0.6], [3, 6, 0.68], [3.5, 7, 0.6]],
  [[0.5, 2, 0.64], [1, 3, 0.68], [1.5, 4, 0.72], [2, 5, 0.78], [2.5, 6, 0.64], [3, 4, 0.62]],
];
const ARP_BY_BAR = [2, 0, 1, 0, 2, 0, 1, 3, 2, 0, 1, 0, 2, 0, 1, 3];

// Felt-piano melody: [beat, midi, durationBeats, velocity]. Sparse, with rests.
const MELODY = [
  [[0.5, 81, 1.0, 0.82], [1.5, 78, 0.5, 0.62], [2.0, 76, 0.5, 0.68], [2.5, 78, 1.0, 0.78], [3.5, 81, 0.5, 0.72]],
  [[0.0, 83, 1.5, 0.86], [1.5, 81, 0.5, 0.66], [2.0, 78, 1.5, 0.8], [3.5, 76, 0.5, 0.62]],
  [[0.0, 74, 1.0, 0.8], [1.0, 76, 0.5, 0.66], [1.5, 78, 0.5, 0.72], [2.0, 81, 1.5, 0.88], [3.5, 83, 0.5, 0.76]],
  [[0.0, 81, 2.0, 0.86], [2.5, 76, 0.5, 0.62], [3.0, 78, 0.5, 0.68], [3.5, 81, 0.5, 0.72]],
  [[0.5, 78, 0.5, 0.72], [1.0, 81, 0.5, 0.76], [1.5, 83, 1.5, 0.88], [3.0, 81, 0.5, 0.72], [3.5, 78, 0.5, 0.66]],
  [[0.0, 76, 1.0, 0.82], [1.0, 74, 1.0, 0.7], [2.0, 78, 1.5, 0.82], [3.5, 76, 0.5, 0.66]],
  [[0.0, 79, 1.0, 0.82], [1.0, 78, 0.5, 0.7], [1.5, 76, 1.5, 0.82], [3.0, 71, 0.5, 0.62], [3.5, 74, 0.5, 0.66]],
  [[0.0, 76, 1.5, 0.82], [1.5, 78, 0.5, 0.66], [2.0, 76, 2.0, 0.78]],
  [[0.5, 81, 1.0, 0.82], [1.5, 78, 0.5, 0.66], [2.0, 76, 1.0, 0.72], [3.0, 73, 1.0, 0.72]],
  [[0.0, 74, 1.5, 0.82], [1.5, 78, 0.5, 0.66], [2.0, 81, 1.0, 0.82], [3.0, 78, 1.0, 0.72]],
  [[0.5, 83, 1.0, 0.88], [1.5, 81, 0.5, 0.66], [2.0, 79, 1.0, 0.78], [3.0, 78, 1.0, 0.72]],
  [[0.0, 76, 1.5, 0.82], [1.5, 78, 0.5, 0.66], [2.0, 76, 1.0, 0.72], [3.0, 73, 1.0, 0.72]],
  [[0.5, 81, 1.0, 0.82], [1.5, 78, 0.5, 0.66], [2.0, 74, 1.0, 0.78], [3.0, 76, 1.0, 0.72]],
  [[0.0, 78, 1.5, 0.82], [1.5, 76, 0.5, 0.62], [2.0, 74, 1.0, 0.72], [3.0, 71, 1.0, 0.66]],
  [[0.5, 76, 0.5, 0.66], [1.0, 79, 0.5, 0.72], [1.5, 83, 1.5, 0.88], [3.0, 81, 0.5, 0.72], [3.5, 79, 0.5, 0.66]],
  [[0.0, 76, 1.0, 0.82], [1.0, 74, 0.5, 0.66], [1.5, 76, 1.5, 0.82], [3.0, 69, 1.0, 0.72]],
];

// D major pentatonic-ish chime notes (high register).
const CHIME_NOTES = [86, 88, 90, 93, 95, 98];

export function createSoundscape() {
  // ── Public-ish state ──────────────────────────────────────────────────────
  let ctx = null;
  let started = false;
  let muted = false;
  let paused = false;
  let closingCtx = null;
  let failed = false;

  // Graph nodes (rebuilt on every start()).
  let masterGain = null;
  let compressor = null;
  let analyser = null;
  let musicBus = null;
  let natureBus = null;
  let sfxBus = null;
  let ambienceBus = null;
  let reverbIn = null;
  let reverbOut = null;
  let windSrc = null;
  let windFilter = null;
  let windGain = null;
  let airSrc = null;
  let airFilter = null;
  let airGain = null;
  let gustOscA = null;
  let gustOscB = null;
  let whirrSrc = null;
  let whirrFilter = null;
  let whirrGain = null;
  let tickOsc = null;
  let tickDepth = null;
  let pinkBuf = null;
  let whiteBuf = null;
  let levelBuf = null;
  let sourcesStarted = false;
  let gestureResume = null;

  // Scheduler state.
  let timer = null;
  let nextBarTime = 0;
  let barIndex = 0;
  let scheduledBars = 0;
  let generation = 0;

  // Speed state (normalized to km/h, 0..~60) — allocation-free updates.
  let speedKmh = 0;
  let lastAppliedSpeed = -999;
  let lastAppliedOnPath = true;
  let lastAppliedBoost = false;
  let lastSpeedApplyAt = 0;
  let pendingOnPath = true;
  let pendingBoost = false;

  // ── Small helpers ─────────────────────────────────────────────────────────
  // Instruments / SFX only run once the context is actually running, so a
  // suspended (autoplay-blocked) context never spams warnings or queues stale
  // notes. Ambience sources are started lazily for the same reason.
  const active = () => !!(ctx && started && ctx.state === 'running');

  function now() {
    return ctx ? ctx.currentTime : 0;
  }

  function voiceOut(bus, pan) {
    if (pan && ctx.createStereoPanner) {
      const p = ctx.createStereoPanner();
      p.pan.value = clamp(pan, -1, 1);
      p.connect(bus);
      return p;
    }
    return bus;
  }

  function addOsc(dest, type, freq, amp, t, stopAt, detuneCents) {
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.value = freq;
    if (detuneCents) o.detune.value = detuneCents;
    const g = ctx.createGain();
    g.gain.value = amp;
    o.connect(g);
    g.connect(dest);
    o.start(t);
    o.stop(stopAt);
    return o;
  }

  // ── Noise buffers ─────────────────────────────────────────────────────────
  function makeWhiteBuffer(seconds) {
    const len = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    return buf;
  }

  function makePinkBuffer(seconds) {
    const len = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.969 * b2 + white * 0.153852;
        b3 = 0.8665 * b3 + white * 0.3104856;
        b4 = 0.55 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.016898;
        d[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
        b6 = white * 0.115926;
      }
    }
    return buf;
  }

  // Dark, smooth impulse response for a small warm room / valley air.
  function makeImpulse(seconds, decay) {
    const rate = ctx.sampleRate;
    const len = Math.floor(rate * seconds);
    const buf = ctx.createBuffer(2, len, rate);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      let lp = 0;
      for (let i = 0; i < len; i++) {
        const t = i / len;
        const env = Math.pow(1 - t, decay) * (1 - Math.exp(-i / (rate * 0.014)));
        const n = Math.random() * 2 - 1;
        lp += 0.36 * (n - lp);
        d[i] = lp * env * 0.86;
      }
    }
    return buf;
  }

  // ── Graph ─────────────────────────────────────────────────────────────────
  function buildGraph() {
    // Master chain: ... -> masterGain -> compressor -> analyser -> destination
    masterGain = ctx.createGain();
    masterGain.gain.value = muted ? 0 : MASTER_LEVEL;

    compressor = ctx.createDynamicsCompressor();
    compressor.threshold.value = -18;
    compressor.knee.value = 22;
    compressor.ratio.value = 3;
    compressor.attack.value = 0.012;
    compressor.release.value = 0.28;

    analyser = ctx.createAnalyser();
    analyser.fftSize = 1024;
    analyser.smoothingTimeConstant = 0.15;
    levelBuf = new Float32Array(analyser.fftSize);

    masterGain.connect(compressor);
    compressor.connect(analyser);
    analyser.connect(ctx.destination);

    // Buses.
    musicBus = ctx.createGain();
    musicBus.gain.value = paused ? 0.03 : 1;
    musicBus.connect(masterGain);

    natureBus = ctx.createGain();
    natureBus.gain.value = paused ? 0.25 : 1;
    natureBus.connect(masterGain);

    sfxBus = ctx.createGain();
    sfxBus.gain.value = 1;
    sfxBus.connect(masterGain);

    ambienceBus = ctx.createGain();
    ambienceBus.gain.value = 1;
    ambienceBus.connect(masterGain);

    // Shared reverb.
    reverbIn = ctx.createGain();
    reverbIn.gain.value = 1;
    const convolver = ctx.createConvolver();
    convolver.buffer = makeImpulse(2.6, 2.4);
    reverbOut = ctx.createGain();
    reverbOut.gain.value = 0.9;
    reverbIn.connect(convolver);
    convolver.connect(reverbOut);
    reverbOut.connect(masterGain);

    const musicWet = ctx.createGain();
    musicWet.gain.value = 0.3;
    musicBus.connect(musicWet);
    musicWet.connect(reverbIn);

    const natureWet = ctx.createGain();
    natureWet.gain.value = 0.55;
    natureBus.connect(natureWet);
    natureWet.connect(reverbIn);

    const sfxWet = ctx.createGain();
    sfxWet.gain.value = 0.32;
    sfxBus.connect(sfxWet);
    sfxWet.connect(reverbIn);

    // Noise sources.
    pinkBuf = makePinkBuffer(3.2);
    whiteBuf = makeWhiteBuffer(2.0);

    // Wind bed (low body + airy top), gently gusting.
    windSrc = ctx.createBufferSource();
    windSrc.buffer = pinkBuf;
    windSrc.loop = true;
    windFilter = ctx.createBiquadFilter();
    windFilter.type = 'lowpass';
    windFilter.frequency.value = 280;
    windFilter.Q.value = 0.6;
    windGain = ctx.createGain();
    windGain.gain.value = 0.0001;
    windSrc.connect(windFilter);
    windFilter.connect(windGain);
    windGain.connect(ambienceBus);

    airSrc = ctx.createBufferSource();
    airSrc.buffer = whiteBuf;
    airSrc.loop = true;
    airFilter = ctx.createBiquadFilter();
    airFilter.type = 'bandpass';
    airFilter.frequency.value = 1100;
    airFilter.Q.value = 0.7;
    airGain = ctx.createGain();
    airGain.gain.value = 0.0001;
    airSrc.connect(airFilter);
    airFilter.connect(airGain);
    airGain.connect(ambienceBus);

    // Slow gust LFOs add ±depth to the wind gains.
    gustOscA = ctx.createOscillator();
    gustOscA.type = 'sine';
    gustOscA.frequency.value = 0.07;
    const gustDepthA = ctx.createGain();
    gustDepthA.gain.value = 0.01;
    gustOscA.connect(gustDepthA);
    gustDepthA.connect(windGain.gain);

    gustOscB = ctx.createOscillator();
    gustOscB.type = 'sine';
    gustOscB.frequency.value = 0.11;
    const gustDepthB = ctx.createGain();
    gustDepthB.gain.value = 0.004;
    gustOscB.connect(gustDepthB);
    gustDepthB.connect(airGain.gain);

    // Bicycle freewheel / tyre whirr.
    whirrSrc = ctx.createBufferSource();
    whirrSrc.buffer = whiteBuf;
    whirrSrc.loop = true;
    whirrFilter = ctx.createBiquadFilter();
    whirrFilter.type = 'bandpass';
    whirrFilter.frequency.value = 1400;
    whirrFilter.Q.value = 2.4;
    whirrGain = ctx.createGain();
    whirrGain.gain.value = 0.0001;
    whirrSrc.connect(whirrFilter);
    whirrFilter.connect(whirrGain);
    whirrGain.connect(ambienceBus);

    tickOsc = ctx.createOscillator();
    tickOsc.type = 'sine';
    tickOsc.frequency.value = 9;
    tickDepth = ctx.createGain();
    tickDepth.gain.value = 0;
    tickOsc.connect(tickDepth);
    tickDepth.connect(whirrGain.gain);
    sourcesStarted = false;
  }

  // Start the long-lived ambience sources. Called lazily the first time the
  // context is running (avoids starting nodes on a suspended context).
  function startSources() {
    if (sourcesStarted || !ctx || !windSrc || ctx.state !== 'running') return;
    sourcesStarted = true;
    const t0 = ctx.currentTime + 0.02;
    try {
      windSrc.start(t0);
      airSrc.start(t0);
      gustOscA.start(t0);
      gustOscB.start(t0);
      whirrSrc.start(t0);
      tickOsc.start(t0);
    } catch (e) {
      /* already started */
    }
  }

  // ── Instrument voices ─────────────────────────────────────────────────────
  // Harp pluck for the arpeggio: triangle + soft octave sine, exp decay.
  function harp(t, midi, vel, pan) {
    if (!active()) return;
    t = Math.max(t, ctx.currentTime + 0.004);
    const f = mtof(midi) * (1 + (Math.random() - 0.5) * 0.0025);
    const out = voiceOut(musicBus, pan);
    const g = ctx.createGain();
    g.connect(out);
    const peak = 0.066 * vel;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(peak, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 1.75);
    const stopAt = t + 1.82;
    addOsc(g, 'triangle', f, 0.62, t, stopAt, 0);
    addOsc(g, 'sine', f * 1.003, 0.3, t, stopAt, 0);
    addOsc(g, 'sine', f * 2.002, 0.13, t, stopAt, 0);
  }

  // Felt-piano lead: warm triangle + sine through a closing lowpass.
  function piano(t, midi, vel, pan) {
    if (!active()) return;
    t = Math.max(t, ctx.currentTime + 0.004);
    const f = mtof(midi) * (1 + (Math.random() - 0.5) * 0.0018);
    const out = voiceOut(musicBus, pan);
    const g = ctx.createGain();
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.Q.value = 0.4;
    lp.frequency.setValueAtTime(2700, t);
    lp.frequency.exponentialRampToValueAtTime(680, t + 2.1);
    g.connect(lp);
    lp.connect(out);
    const peak = 0.098 * vel;
    const decay = 2.5;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(peak, t + 0.011);
    g.gain.exponentialRampToValueAtTime(0.0001, t + decay);
    const stopAt = t + decay + 0.08;
    addOsc(g, 'triangle', f, 0.5, t, stopAt, 0);
    addOsc(g, 'sine', f * 1.0015, 0.52, t, stopAt, 0);
    addOsc(g, 'sine', f * 2.0, 0.1, t, stopAt, 0);
    addOsc(g, 'sine', f * 3.0, 0.028, t, stopAt, 0);
  }

  // High glassy shimmer for phrase openings.
  function sparkle(t, midi, vel, pan) {
    if (!active()) return;
    t = Math.max(t, ctx.currentTime + 0.004);
    const f = mtof(midi);
    const out = voiceOut(musicBus, pan);
    const g = ctx.createGain();
    g.connect(out);
    const peak = 0.036 * vel;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(peak, t + 0.014);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 2.7);
    const stopAt = t + 2.78;
    addOsc(g, 'sine', f, 0.72, t, stopAt, 0);
    addOsc(g, 'sine', f * 2.004, 0.22, t, stopAt, 0);
    addOsc(g, 'sine', f * 3.01, 0.06, t, stopAt, 0);
  }

  // Bell / chime: slightly inharmonic partials with independent decays.
  function bell(t, midi, vel, opt) {
    if (!active()) return;
    opt = opt || {};
    const bus = opt.bus || sfxBus;
    const decay = opt.decay || 0.95;
    const peak = (opt.peak !== undefined ? opt.peak : 0.08) * vel;
    const f = mtof(midi);
    t = Math.max(t + (opt.delay || 0), ctx.currentTime + 0.004);
    const out = voiceOut(bus, opt.pan || 0);
    const parts = [
      [1, 1, decay],
      [2.0, 0.34, decay * 0.68],
      [2.76, 0.22, decay * 0.46],
      [5.4, 0.075, decay * 0.28],
    ];
    for (let i = 0; i < parts.length; i++) {
      const ratio = parts[i][0];
      const amp = parts[i][1];
      const d = parts[i][2];
      const g = ctx.createGain();
      g.connect(out);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(Math.max(0.0002, peak * amp), t + 0.005);
      g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      const stopAt = t + d + 0.06;
      const o = ctx.createOscillator();
      o.type = 'sine';
      o.frequency.value = f * ratio;
      o.connect(g);
      o.start(t);
      o.stop(stopAt);
    }
  }

  function bassNote(t, midi, vel, durBeats) {
    if (!active()) return;
    t = Math.max(t, ctx.currentTime + 0.004);
    const f = mtof(midi);
    const dur = durBeats * BEAT;
    const g = ctx.createGain();
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 320;
    lp.Q.value = 0.5;
    g.connect(lp);
    lp.connect(musicBus);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.135 * vel, t + 0.045);
    g.gain.setTargetAtTime(0.07 * vel, t + 0.07, 0.4);
    g.gain.setTargetAtTime(0.0001, t + Math.max(0.25, dur), 0.13);
    const stopAt = t + dur + 0.85;
    addOsc(g, 'sine', f, 0.8, t, stopAt, 0);
    addOsc(g, 'triangle', f, 0.34, t, stopAt, 0);
    addOsc(g, 'sine', f * 2, 0.1, t, stopAt, 0);
  }

  function padChord(t, notes, barDur) {
    if (!active()) return;
    t = Math.max(t, ctx.currentTime + 0.004);
    const attack = 0.9;
    const release = 1.5;
    const stopAt = t + barDur + release + 0.15;
    const count = notes.length;
    for (let i = 0; i < count; i++) {
      const midi = notes[i];
      const f = mtof(midi);
      const pan = count > 1 ? (i / (count - 1) - 0.5) * 0.62 : 0;
      const out = voiceOut(musicBus, pan);
      const env = ctx.createGain();
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.Q.value = 0.55;
      lp.frequency.setValueAtTime(880, t);
      lp.frequency.linearRampToValueAtTime(640, t + barDur);
      env.connect(lp);
      lp.connect(out);
      const peak = 0.02;
      env.gain.setValueAtTime(0.0001, t);
      env.gain.linearRampToValueAtTime(peak, t + attack);
      env.gain.setValueAtTime(peak, t + barDur - 0.12);
      env.gain.setTargetAtTime(0.0001, t + barDur - 0.12, 0.46);
      addOsc(env, 'sawtooth', f, 0.42, t, stopAt, -6);
      addOsc(env, 'sawtooth', f, 0.42, t, stopAt, 7);
      addOsc(env, 'triangle', f, 0.34, t, stopAt, 0);
    }
  }

  // ── Nature ────────────────────────────────────────────────────────────────
  function birdPhrase(t, pan) {
    if (!active()) return;
    const out = voiceOut(natureBus, pan);
    const syllables = 2 + Math.floor(Math.random() * 3);
    const base = rand(2350, 2900);
    let tt = Math.max(t, ctx.currentTime + 0.03);
    for (let i = 0; i < syllables; i++) {
      const dur = rand(0.055, 0.12);
      const peak = rand(0.014, 0.024);
      const g = ctx.createGain();
      g.connect(out);
      const o = ctx.createOscillator();
      o.type = 'sine';
      o.frequency.setValueAtTime(base + rand(-140, 140), tt);
      o.frequency.exponentialRampToValueAtTime(base + rand(380, 900), tt + dur * 0.42);
      o.frequency.exponentialRampToValueAtTime(base + rand(-350, 200), tt + dur);
      g.gain.setValueAtTime(0.0001, tt);
      g.gain.linearRampToValueAtTime(peak, tt + dur * 0.22);
      g.gain.exponentialRampToValueAtTime(0.0001, tt + dur);
      o.connect(g);
      o.start(tt);
      o.stop(tt + dur + 0.03);
      tt += dur + rand(0.035, 0.085);
    }
  }

  function windChime(t, pan) {
    if (!active()) return;
    const n = 3 + Math.floor(Math.random() * 3);
    const baseT = Math.max(t, ctx.currentTime + 0.03);
    for (let i = 0; i < n; i++) {
      const midi = CHIME_NOTES[Math.floor(Math.random() * CHIME_NOTES.length)];
      bell(baseT + i * rand(0.16, 0.42) + rand(0, 0.12), midi, rand(0.55, 1), {
        bus: natureBus,
        decay: rand(2.2, 3.0),
        peak: 0.024,
        pan: clamp((pan || 0) + rand(-0.25, 0.25), -0.9, 0.9),
      });
    }
  }

  // ── Arrangement / scheduler ───────────────────────────────────────────────
  function scheduleBar(t0, idx) {
    const bar = idx % PROG.length;
    const chord = PROG[bar];
    const turn = bar % 8;
    const humanize = () => (Math.random() - 0.5) * 0.014;

    // Warm pad sustains the harmony.
    padChord(t0 - 0.05, chord.pad, BAR);

    // Gentle bass: root, then an answering note at beat 2.
    bassNote(t0 + 0.005, chord.bass, 0.92, 1.8);
    bassNote(t0 + 2 * BEAT + humanize(), chord.alt, 0.62, 1.3);

    // Harp arpeggio.
    const pat = ARP_PATTERNS[ARP_BY_BAR[bar] % ARP_PATTERNS.length];
    for (let i = 0; i < pat.length; i++) {
      const beat = pat[i][0];
      const ni = pat[i][1];
      const vel = pat[i][2];
      if (ni >= chord.arp.length) continue;
      const accent = beat === 0 ? 1.06 : 1;
      harp(t0 + beat * BEAT + humanize(), chord.arp[ni], vel * accent * rand(0.86, 1.06), rand(-0.34, 0.34));
    }

    // Sparse felt-piano melody.
    const mel = MELODY[bar];
    if (mel) {
      for (let i = 0; i < mel.length; i++) {
        const beat = mel[i][0];
        const midi = mel[i][1];
        const vel = mel[i][3];
        piano(t0 + beat * BEAT + humanize() * 0.7, midi, vel * rand(0.9, 1.05), rand(-0.18, 0.18));
      }
    }

    // Glassy shimmer on phrase openings.
    if (bar % 4 === 0) {
      sparkle(t0 + 0.02, 86, 0.9, -0.26);
      sparkle(t0 + 0.11, 93, 0.62, 0.3);
    }

    // Occasional life: birdsong and far wind chimes.
    if (Math.random() < 0.55) birdPhrase(t0 + rand(0.55, 2.5), rand(-0.75, 0.75));
    if (Math.random() < 0.18) birdPhrase(t0 + rand(1.0, 2.4), rand(-0.85, 0.85));
    if (Math.random() < 0.24) windChime(t0 + rand(0.35, 2.0), rand(-0.6, 0.6));

    scheduledBars++;
  }

  function schedulerTick() {
    if (!ctx || !started || ctx.state !== 'running') return;
    if (!sourcesStarted) {
      startSources();
      applyAmbience(true);
    }
    const t = ctx.currentTime;
    // If the timer was throttled (background tab) skip missed bars instead of
    // firing a burst of stale notes.
    if (nextBarTime < t - 0.25) {
      const skip = Math.ceil((t - nextBarTime) / BAR);
      barIndex += skip;
      nextBarTime += skip * BAR;
    }
    let guard = 0;
    while (nextBarTime < t + LOOKAHEAD && guard++ < 4) {
      try {
        scheduleBar(nextBarTime, barIndex);
      } catch (e) {
        /* never let a scheduling hiccup break the loop */
      }
      barIndex++;
      nextBarTime += BAR;
    }
  }

  // ── Ambience mapping (speed -> wind / whirr) ──────────────────────────────
  function applyAmbience(force) {
    if (!ctx || !windGain || ctx.state === 'closed') return;
    const nowT = ctx.currentTime;
    const s = clamp(speedKmh / 44, 0, 1); // 0..1 over typical riding speeds
    const boost = pendingBoost ? 1 : 0;
    const pauseMul = paused ? 0.42 : 1;

    const lowTarget = (0.02 + 0.088 * s + 0.03 * boost) * pauseMul;
    const airTarget = (0.004 + 0.056 * s * s + 0.034 * boost) * pauseMul;
    windGain.gain.setTargetAtTime(lowTarget, nowT, 0.22);
    airGain.gain.setTargetAtTime(airTarget, nowT, 0.22);
    windFilter.frequency.setTargetAtTime(290 + 640 * s + 230 * boost, nowT, 0.28);
    airFilter.frequency.setTargetAtTime(1150 + 1450 * s + 520 * boost, nowT, 0.28);

    const onPath = pendingOnPath;
    const whirrMul = paused ? 0.12 : 1;
    const whirrTarget = (onPath ? 0.007 + 0.052 * s * (1 + 0.28 * boost) : 0.003 + 0.02 * s) * whirrMul;
    whirrGain.gain.setTargetAtTime(whirrTarget, nowT, 0.16);
    whirrFilter.frequency.setTargetAtTime(onPath ? 1350 + 2300 * s : 680 + 650 * s, nowT, 0.18);
    whirrFilter.Q.setTargetAtTime(onPath ? 2.5 : 1.1, nowT, 0.18);
    tickOsc.frequency.setTargetAtTime(9 + 29 * s + 6 * boost, nowT, 0.18);
    tickDepth.gain.setTargetAtTime(whirrTarget * 0.36, nowT, 0.16);

    lastAppliedSpeed = speedKmh;
    lastAppliedOnPath = onPath;
    lastAppliedBoost = pendingBoost;
    lastSpeedApplyAt = (typeof performance !== 'undefined' ? performance.now() : Date.now());
  }

  // ── SFX ───────────────────────────────────────────────────────────────────
  function sfxCollect() {
    if (!active()) return;
    const t = now() + 0.012;
    // Bright two-note pentatonic chime: D6 -> A6 (+ airy D7 sparkle).
    bell(t, 86, 0.95, { decay: 0.95, peak: 0.085, pan: -0.08 });
    bell(t + 0.085, 93, 0.9, { decay: 1.05, peak: 0.078, pan: 0.1 });
    bell(t + 0.17, 98, 0.42, { decay: 0.7, peak: 0.04, pan: 0.04 });
  }

  function sfxBoost() {
    if (!active()) return;
    const t = now() + 0.012;
    // Airy whoosh: bandpass-swept noise + soft rising body.
    const src = ctx.createBufferSource();
    src.buffer = whiteBuf;
    src.loop = true;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.Q.value = 1.1;
    bp.frequency.setValueAtTime(420, t);
    bp.frequency.exponentialRampToValueAtTime(2100, t + 0.34);
    bp.frequency.exponentialRampToValueAtTime(650, t + 1.1);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.14, t + 0.1);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 1.15);
    src.connect(bp);
    bp.connect(g);
    g.connect(sfxBus);
    src.start(t);
    src.stop(t + 1.2);

    // Warm body sweep underneath.
    const g2 = ctx.createGain();
    g2.connect(sfxBus);
    g2.gain.setValueAtTime(0.0001, t);
    g2.gain.linearRampToValueAtTime(0.05, t + 0.12);
    g2.gain.exponentialRampToValueAtTime(0.0001, t + 0.75);
    const o = ctx.createOscillator();
    o.type = 'sine';
    o.frequency.setValueAtTime(170, t);
    o.frequency.exponentialRampToValueAtTime(430, t + 0.42);
    o.connect(g2);
    o.start(t);
    o.stop(t + 0.8);
  }

  function sfxJump() {
    if (!active()) return;
    const t = now() + 0.008;
    // Soft spring: quick upward sine chirp + tiny airy fwip.
    const g = ctx.createGain();
    g.connect(sfxBus);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.085, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
    const o = ctx.createOscillator();
    o.type = 'sine';
    o.frequency.setValueAtTime(280, t);
    o.frequency.exponentialRampToValueAtTime(540, t + 0.14);
    o.connect(g);
    o.start(t);
    o.stop(t + 0.25);

    const src = ctx.createBufferSource();
    src.buffer = whiteBuf;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.Q.value = 1.4;
    bp.frequency.setValueAtTime(1100, t);
    bp.frequency.exponentialRampToValueAtTime(2400, t + 0.14);
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.0001, t);
    ng.gain.linearRampToValueAtTime(0.032, t + 0.02);
    ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
    src.connect(bp);
    bp.connect(ng);
    ng.connect(sfxBus);
    src.start(t);
    src.stop(t + 0.2);
  }

  function sfxLand() {
    if (!active()) return;
    const t = now() + 0.008;
    // Muted thud: falling low sine + lowpass noise puff.
    const g = ctx.createGain();
    g.connect(sfxBus);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.17, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
    const o = ctx.createOscillator();
    o.type = 'sine';
    o.frequency.setValueAtTime(128, t);
    o.frequency.exponentialRampToValueAtTime(52, t + 0.16);
    o.connect(g);
    o.start(t);
    o.stop(t + 0.23);

    const src = ctx.createBufferSource();
    src.buffer = whiteBuf;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(420, t);
    lp.frequency.exponentialRampToValueAtTime(140, t + 0.14);
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.0001, t);
    ng.gain.linearRampToValueAtTime(0.075, t + 0.012);
    ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.17);
    src.connect(lp);
    lp.connect(ng);
    ng.connect(sfxBus);
    src.start(t);
    src.stop(t + 0.2);
  }

  // ── Autoplay / gesture helpers ────────────────────────────────────────────
  // If start() ran before a user gesture, the context stays suspended. Resume
  // automatically on the first pointer/key gesture so audio never gets stuck.
  function disarmGestureResume() {
    if (!gestureResume || typeof window === 'undefined') return;
    window.removeEventListener('pointerdown', gestureResume, true);
    window.removeEventListener('keydown', gestureResume, true);
    gestureResume = null;
  }

  function armGestureResume() {
    if (gestureResume || typeof window === 'undefined') return;
    gestureResume = () => {
      const c = ctx;
      disarmGestureResume();
      if (c && started && c.state === 'suspended') {
        try {
          const p = c.resume();
          if (p && p.catch) p.catch(() => {});
        } catch (e) {
          /* ignore */
        }
      }
    };
    window.addEventListener('pointerdown', gestureResume, true);
    window.addEventListener('keydown', gestureResume, true);
  }

  function tryResume() {
    if (!ctx || ctx.state !== 'suspended') return;
    try {
      const p = ctx.resume();
      if (p && p.catch) p.catch(() => {});
    } catch (e) {
      /* ignore */
    }
    armGestureResume();
  }

  // ── Public API ────────────────────────────────────────────────────────────
  function start() {
    if (failed) return false;
    if (started && ctx && ctx.state !== 'closed') {
      if (ctx.state === 'suspended') tryResume();
      return true;
    }
    if (typeof window === 'undefined') return false;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) {
      failed = true;
      return false;
    }
    const myGen = ++generation;
    try {
      if (closingCtx) {
        try {
          closingCtx.close().catch(() => {});
        } catch (e) {
          /* ignore */
        }
        closingCtx = null;
      }
      disarmGestureResume();
      ctx = new Ctx({ latencyHint: 'interactive' });
      started = true;
      buildGraph();
      barIndex = 0;
      nextBarTime = ctx.currentTime + 0.16;
      ctx.onstatechange = () => {
        if (!ctx || !started) return;
        if (ctx.state === 'running') {
          disarmGestureResume();
          if (!sourcesStarted) {
            startSources();
            applyAmbience(true);
          }
          schedulerTick();
        }
      };
      if (ctx.state === 'suspended') tryResume();
      if (timer) clearInterval(timer);
      timer = setInterval(() => {
        if (generation === myGen) schedulerTick();
      }, TICK_MS);
      schedulerTick();
      return true;
    } catch (e) {
      started = false;
      failed = true;
      try {
        if (ctx && ctx.state !== 'closed') ctx.close().catch(() => {});
      } catch (e2) {
        /* ignore */
      }
      ctx = null;
      return false;
    }
  }

  function stop() {
    started = false;
    disarmGestureResume();
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
    const c = ctx;
    if (!c || c.state === 'closed') {
      ctx = null;
      return;
    }
    const myGen = ++generation;
    closingCtx = c;
    try {
      if (masterGain) {
        const t = c.currentTime;
        masterGain.gain.cancelScheduledValues(t);
        masterGain.gain.setTargetAtTime(0.0001, t, 0.04);
      }
    } catch (e) {
      /* ignore */
    }
    setTimeout(() => {
      if (generation !== myGen) return;
      try {
        if (c.state !== 'closed') c.close().catch(() => {});
      } catch (e) {
        /* ignore */
      }
      if (ctx === c) {
        ctx = null;
        sourcesStarted = false;
        masterGain = null;
        musicBus = null;
        natureBus = null;
        sfxBus = null;
        ambienceBus = null;
        analyser = null;
        compressor = null;
        windGain = null;
        airGain = null;
        whirrGain = null;
        tickDepth = null;
      }
      if (closingCtx === c) closingCtx = null;
    }, 160);
  }

  function setMuted(m) {
    muted = !!m;
    if (!ctx || !masterGain || ctx.state === 'closed') return;
    try {
      const t = ctx.currentTime;
      masterGain.gain.cancelScheduledValues(t);
      masterGain.gain.setTargetAtTime(muted ? 0 : MASTER_LEVEL, t, 0.07);
    } catch (e) {
      /* ignore */
    }
  }

  function setPaused(p) {
    paused = !!p;
    if (!ctx || !musicBus || ctx.state === 'closed') return;
    try {
      const t = ctx.currentTime;
      musicBus.gain.cancelScheduledValues(t);
      musicBus.gain.setTargetAtTime(paused ? 0.025 : 1, t, 0.13);
      natureBus.gain.cancelScheduledValues(t);
      natureBus.gain.setTargetAtTime(paused ? 0.22 : 1, t, 0.18);
      applyAmbience(true);
    } catch (e) {
      /* ignore */
    }
  }

  // Cheap, allocation-free; safe to call every frame.
  // `speed` may be m/s (<= 25) or km/h (> 25); normalized to km/h internally.
  function setSpeed(state) {
    if (!state) return;
    let sp = +state.speed;
    if (!isFinite(sp) || sp < 0) sp = 0;
    if (sp <= 25) sp *= 3.6;
    if (sp > 90) sp = 90;
    speedKmh = sp;
    pendingOnPath = state.onPath !== false;
    pendingBoost = !!state.boosting;
    if (!ctx || ctx.state !== 'running') return;
    const perf = typeof performance !== 'undefined' ? performance.now() : Date.now();
    const changed =
      Math.abs(speedKmh - lastAppliedSpeed) > 0.7 ||
      pendingOnPath !== lastAppliedOnPath ||
      pendingBoost !== lastAppliedBoost;
    if (changed && perf - lastSpeedApplyAt > 85) applyAmbience(false);
  }

  function collect() {
    sfxCollect();
  }
  function boostStart() {
    sfxBoost();
  }
  function jump() {
    sfxJump();
  }
  function land() {
    sfxLand();
  }

  function isStarted() {
    return started;
  }

  function readLevels() {
    if (!analyser || !levelBuf) return { rms: 0, peak: 0 };
    try {
      analyser.getFloatTimeDomainData(levelBuf);
      let sum = 0;
      let peak = 0;
      for (let i = 0; i < levelBuf.length; i++) {
        const v = levelBuf[i];
        sum += v * v;
        const a = v < 0 ? -v : v;
        if (a > peak) peak = a;
      }
      return { rms: Math.sqrt(sum / levelBuf.length), peak };
    } catch (e) {
      return { rms: 0, peak: 0 };
    }
  }

  function debug() {
    const out = {
      started,
      muted,
      paused,
      failed,
      ctxState: ctx ? ctx.state : 'none',
      bars: scheduledBars,
      barIndex,
      speedKmh: Math.round(speedKmh),
      musicGain: musicBus ? +musicBus.gain.value.toFixed(3) : 0,
      natureGain: natureBus ? +natureBus.gain.value.toFixed(3) : 0,
      windGain: windGain ? +windGain.gain.value.toFixed(4) : 0,
      whirrGain: whirrGain ? +whirrGain.gain.value.toFixed(4) : 0,
      master: masterGain ? +masterGain.gain.value.toFixed(3) : 0,
    };
    if (ctx && analyser) {
      const lv = readLevels();
      out.rms = +lv.rms.toFixed(4);
      out.peak = +lv.peak.toFixed(4);
      out.time = +ctx.currentTime.toFixed(2);
    }
    return out;
  }

  const api = {
    start,
    setMuted,
    setPaused,
    setSpeed,
    collect,
    boostStart,
    jump,
    land,
    stop,
    isStarted,
    debug,
  };

  if (typeof window !== 'undefined') {
    try {
      window.__AUDIO__ = api;
    } catch (e) {
      /* ignore */
    }
  }

  return api;
}
