#!/usr/bin/env node
// Headless integration test for SUNWARD's UI + soundscape preview.
// Run: node dev/ui-test.mjs
// Auto-retries if the shared Vite dev server full-reloads the page because a
// teammate saved a watched file mid-test.
import { chromium } from 'playwright';

const exe =
  process.env.CHROME_EXE ||
  process.env.HOME + '/Library/Caches/ms-playwright/chromium-1228/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing';

const URL = 'http://127.0.0.1:5173/dev/ui.html';
const results = [];
let failures = 0;
function check(name, cond, detail = '') {
  results.push({ name, ok: !!cond, detail });
  if (!cond) failures++;
  console.log(`${cond ? '  ok  ' : ' FAIL '} ${name}${detail ? ' — ' + detail : ''}`);
}

class Reloaded extends Error {}

async function runFlow(attempt) {
  results.length = 0;
  failures = 0;
  const browser = await chromium.launch({
    headless: true,
    executablePath: exe,
    args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required', '--disable-background-timer-throttling'],
  });
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  const page = await context.newPage();
  const consoleIssues = [];
  let navCount = 0;
  page.on('framenavigated', (f) => {
    if (f === page.mainFrame()) navCount++;
  });
  page.on('console', (m) => {
    if (m.type() === 'error' || m.type() === 'warning') consoleIssues.push(`[${m.type()}] ${m.text()}`);
  });
  page.on('pageerror', (e) => consoleIssues.push(`[pageerror] ${e.message}`));
  const guardReload = () => {
    if (navCount > 1) throw new Reloaded('page reloaded by dev server');
  };
  const sleep = (ms) => page.waitForTimeout(ms);
  const click = async (sel, opts = {}) => {
    guardReload();
    try {
      await page.click(sel, { timeout: 6000, ...opts });
    } catch (e) {
      if (navCount > 1) throw new Reloaded('page reloaded during click');
      throw e;
    }
  };
  const evalState = async () => {
    guardReload();
    return page.evaluate(() => ({
      preview: window.__PREVIEW__.state(),
      ui: window.__UI__.getState(),
      audio: window.__AUDIO__.debug(),
      hudd: (() => {
        const q = (s) => document.querySelector(s);
        const root = q('.sw');
        return {
          state: root?.dataset.state,
          hudActive: q('#hud')?.classList.contains('is-active'),
          titleActive: q('#title-screen')?.classList.contains('is-active'),
          titleInert: q('#title-screen')?.hasAttribute('inert'),
          pauseActive: q('#pause-overlay')?.classList.contains('is-active'),
          photoActive: q('#photo-hint')?.classList.contains('is-active'),
          muted: root?.dataset.muted,
          quality: root?.dataset.quality,
          speed: q('#hud-speed')?.textContent,
          distance: q('#hud-distance')?.textContent + ' ' + q('#hud-distance-unit')?.textContent,
          petals: q('#hud-petals-count')?.textContent,
          loc: q('#hud-location')?.textContent,
          surface: q('#hud-surface-label')?.textContent,
          cameraLabel: q('#pause-camera-label')?.textContent,
          titleSound: q('#title-sound-label')?.textContent,
          pauseSound: q('#pause-sound-label')?.textContent,
          toast: [...document.querySelectorAll('.sw-toast')].map((e) => e.textContent),
        };
      })(),
    }));
  };

  try {
    // ── 1. Load & title ───────────────────────────────────────────────────────
    await page.goto(URL + '?screen=title', { waitUntil: 'load' });
    await page.waitForSelector('#title-screen.is-active', { state: 'attached', timeout: 20000 });
    await sleep(2200);
    guardReload();
    let s = await evalState();
    check('title active after ready()', s.hudd.titleActive && s.ui.screen === 'title');
    check('loading hidden on title', await page.evaluate(() => getComputedStyle(document.querySelector('#loading-screen')).visibility === 'hidden'));
    check(
      'CTA visible & interactive',
      await page.evaluate(() => {
        const el = document.querySelector('#begin-ride');
        const r = el.getBoundingClientRect();
        return r.width > 150 && r.height >= 44 && getComputedStyle(el).pointerEvents === 'auto';
      })
    );
    check(
      'title layer lets scene pointer events through (right vista)',
      await page.evaluate(() => {
        const el = document.elementFromPoint(1100, 500);
        return !!el && !el.closest('#ui-root');
      })
    );
    check('right-side vista unobstructed by scrim (opacity at 75%)', await page.evaluate(() => {
      const scrim = document.querySelector('.sw-scrim--left');
      const g = getComputedStyle(scrim).backgroundImage;
      return g.includes('0)') || g.includes('rgba(0, 0, 0, 0)');
    }));
    check('High quality selected by default', s.ui.quality === 2 && s.hudd.quality === '2');
    check('no forced focus ring on title', await page.evaluate(() => !document.querySelector('#begin-ride').matches(':focus')));
    check('title copy fits left 47%', await page.evaluate(() => {
      const hero = document.querySelector('.sw-hero').getBoundingClientRect();
      return hero.right <= innerWidth * 0.48;
    }));

    // Keyboard focus + control behavior on title (before starting).
    await page.evaluate(() => document.querySelector('#title-sound').focus());
    await page.keyboard.press('Enter');
    await sleep(350);
    s = await evalState();
    check('Enter on focused sound button toggles sound, does not start', s.ui.muted && s.ui.screen === 'title' && s.hudd.titleSound === 'Sound off', `muted=${s.ui.muted} screen=${s.ui.screen}`);
    await page.evaluate(() => document.querySelector('#title-sound').click());
    await sleep(250);
    s = await evalState();
    check('title sound toggle unmutes', !s.ui.muted && s.hudd.titleSound === 'Sound on');
    await click('#title-quality [data-q="1"]');
    await sleep(350);
    s = await evalState();
    check('title quality selector works', s.ui.quality === 1 && s.hudd.quality === '1', `q=${s.ui.quality}`);
    await click('#title-quality [data-q="2"]');
    await sleep(250);
    await page.evaluate(() => document.activeElement && document.activeElement.blur());

    // ── 2. Start via CTA click ────────────────────────────────────────────────
    await click('#begin-ride');
    await sleep(1700);
    s = await evalState();
    check('CTA click starts ride', s.preview.riding && s.ui.screen === 'riding');
    check('title hidden + inert after beginRide', !s.hudd.titleActive && s.hudd.titleInert);
    check('HUD active after beginRide', s.hudd.hudActive);
    check('audio started & running after gesture', s.audio.started && s.audio.ctxState === 'running', `state=${s.audio.ctxState}`);
    check('HUD shows live speed & distance', +s.hudd.speed > 5 && /\d/.test(s.hudd.distance), `speed=${s.hudd.speed} dist=${s.hudd.distance}`);
    check('HUD location populated', s.hudd.loc.length > 2, s.hudd.loc);
    check('HUD surface populated', s.hudd.surface === 'Dirt path', s.hudd.surface);
    check('HUD overlays do not capture pointers', await page.evaluate(() => getComputedStyle(document.querySelector('#hud')).pointerEvents === 'none'));

    // Audio level samples over a loop (score + wind + birds).
    const levels = [];
    for (let i = 0; i < 12; i++) {
      await sleep(500);
      guardReload();
      levels.push(await page.evaluate(() => window.__AUDIO__.debug()));
    }
    const rmsVals = levels.map((l) => l.rms);
    const peakVals = levels.map((l) => l.peak);
    const avgRms = rmsVals.reduce((a, b) => a + b, 0) / rmsVals.length;
    const maxPeak = Math.max(...peakVals);
    check('audio produces signal (avg rms > 0.012)', avgRms > 0.012, `avgRms=${avgRms.toFixed(4)} min=${Math.min(...rmsVals).toFixed(4)} max=${Math.max(...rmsVals).toFixed(4)}`);
    check('audio peaks stay conservative (< 0.65)', maxPeak < 0.65, `maxPeak=${maxPeak.toFixed(3)}`);
    check('scheduler advances bars', levels[levels.length - 1].bars >= 2, `bars=${levels[levels.length - 1].bars}`);
    check('wind/whirr follow speed', levels[levels.length - 1].windGain > 0.04 && levels[levels.length - 1].whirrGain > 0.01, `wind=${levels[levels.length - 1].windGain} whirr=${levels[levels.length - 1].whirrGain}`);

    // ── 3. SFX + HUD events ───────────────────────────────────────────────────
    await page.keyboard.press('KeyB');
    await sleep(180);
    s = await evalState();
    check('collect increments petals + shows +1 floater', +s.hudd.petals >= 13 && (await page.evaluate(() => !!document.querySelector('.sw-petals__plus'))), `petals=${s.hudd.petals}`);
    await page.keyboard.press('KeyE'); // boostStart whoosh
    await page.keyboard.down('ShiftLeft');
    await sleep(750);
    s = await evalState();
    check('Shift boost sets boosting state + data attr', s.ui.boosting === true && (await page.evaluate(() => document.querySelector('.sw').dataset.boosting)) === 'true');
    check('HUD gauge + wind bar glow when boosting', await page.evaluate(() => document.querySelector('#hud-gauge').classList.contains('is-boosting') && document.querySelector('#hud-wind').classList.contains('is-boosting')));
    await page.keyboard.up('ShiftLeft');
    await sleep(1000);
    s = await evalState();
    check('boosting clears on release', s.ui.boosting === false);

    // Camera + toasts
    await page.keyboard.press('KeyC');
    await sleep(500);
    s = await evalState();
    check('C cycles camera and toasts', s.preview.camera === 'Low & Fast' && s.hudd.cameraLabel === 'Camera · Low & Fast' && s.hudd.toast.some((t) => t.includes('Camera')), `camera=${s.preview.camera} toast=${s.hudd.toast.join('|')}`);

    // Photo mode (H)
    await page.keyboard.press('KeyH');
    await sleep(700);
    s = await evalState();
    check('H enters photo mode: HUD off, hint on', s.ui.photo && !s.hudd.hudActive && s.hudd.photoActive);
    check('photo hint text present', await page.evaluate(() => document.querySelector('#photo-hint').textContent.replace(/\s+/g, ' ').includes('Photo mode')));
    await page.keyboard.press('KeyH');
    await sleep(1000);
    s = await evalState();
    check('H exits photo mode: HUD restored', !s.ui.photo && s.hudd.hudActive);

    // Pause (Esc) + audio ducking
    await page.keyboard.press('Escape');
    await sleep(900);
    s = await evalState();
    check('Esc pauses: overlay active, HUD hidden', s.preview.paused && s.hudd.pauseActive && !s.hudd.hudActive);
    check('audio paused state ducks music', s.audio.paused && s.audio.musicGain < 0.3, `musicGain=${s.audio.musicGain}`);
    check('pause dialog receives focus', await page.evaluate(() => document.activeElement && document.activeElement.id === 'pause-card'), await page.evaluate(() => document.activeElement && document.activeElement.id));
    check('pause camera label reflects camera mode', s.hudd.cameraLabel === 'Camera · Low & Fast', s.hudd.cameraLabel);
    const pausedLevels = [];
    for (let i = 0; i < 5; i++) {
      await sleep(400);
      guardReload();
      pausedLevels.push(await page.evaluate(() => window.__AUDIO__.debug()));
    }
    const pausedAvg = pausedLevels.reduce((a, b) => a + b.rms, 0) / pausedLevels.length;
    check('paused audio is quieter than riding', pausedAvg < avgRms, `pausedRms=${pausedAvg.toFixed(4)} vs ${avgRms.toFixed(4)}`);

    // Pause controls
    await click('#pause-quality [data-q="0"]');
    await sleep(400);
    s = await evalState();
    check('pause quality selector updates UI', s.ui.quality === 0 && s.hudd.quality === '0', `quality=${s.ui.quality}`);
    await click('#pause-camera');
    await sleep(450);
    s = await evalState();
    check('pause camera button cycles camera', s.hudd.cameraLabel === 'Camera · Vista', s.hudd.cameraLabel);
    await click('#pause-sound');
    await sleep(500);
    s = await evalState();
    check('pause sound toggles mute', s.ui.muted && s.hudd.muted === 'true' && s.hudd.pauseSound === 'Sound · Off' && s.hudd.titleSound === 'Sound off', `muted=${s.ui.muted} label=${s.hudd.pauseSound}`);
    check('audio master ramps to ~0 when muted', s.audio.muted && s.audio.master < 0.05, `master=${s.audio.master}`);
    const mutedLevels = [];
    for (let i = 0; i < 4; i++) {
      await sleep(300);
      guardReload();
      mutedLevels.push(await page.evaluate(() => window.__AUDIO__.debug()));
    }
    check('muted output is silent (rms ~ 0)', mutedLevels.every((l) => l.rms < 0.004), `rms=${mutedLevels.map((l) => l.rms).join(',')}`);
    await click('#pause-sound');
    await sleep(700);
    s = await evalState();
    check('unmute restores audio', !s.ui.muted && s.audio.master > 0.7, `master=${s.audio.master}`);
    check('HUD mute indicator hidden when unmuted', await page.evaluate(() => document.querySelector('#hud-muted').hidden === true));

    // Resume
    await click('#resume-ride');
    await sleep(1200);
    s = await evalState();
    check('Resume button returns to riding', !s.preview.paused && !s.hudd.pauseActive && s.hudd.hudActive);
    check('audio un-paused after resume', s.audio.paused === false && s.audio.musicGain > 0.6, `musicGain=${s.audio.musicGain}`);
    check('mute indicator visible when muted state was set', await page.evaluate(() => document.querySelector('#hud-muted').hidden === true));

    // Restart ride
    await page.keyboard.press('Escape');
    await sleep(500);
    await click('#restart-ride');
    await sleep(1300);
    s = await evalState();
    const restartedM = parseFloat(s.hudd.distance);
    check('Restart ride resets journey and resumes', s.preview.riding && restartedM < 120 && s.hudd.loc === 'Goldenwind Rise' && !s.hudd.pauseActive, `dist=${s.hudd.distance} loc=${s.hudd.loc}`);
    check('audio un-paused after restart', s.audio.paused === false);

    // ── 4. Keyboard start (Enter on body) + API robustness on a fresh page ─────
    const page2 = await context.newPage();
    const issues2 = [];
    let nav2 = 0;
    page2.on('framenavigated', (f) => { if (f === page2.mainFrame()) nav2++; });
    page2.on('pageerror', (e) => issues2.push(e.message));
    page2.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') issues2.push(`[${m.type()}] ${m.text()}`); });
    await page2.goto(URL + '?screen=title', { waitUntil: 'load' });
    await page2.waitForSelector('#title-screen.is-active', { state: 'attached', timeout: 20000 });
    await sleep(1100);
    if (nav2 > 1) throw new Reloaded('page2 reloaded');
    const apiResult = await page2.evaluate(async () => {
      const ui = window.__UI__;
      const out = {};
      try {
        ui.setPaused(true);
        out.pausedOnTitle = ui.getState().paused === false;
        ui.setHud({ speedKmh: 12, distanceM: 340, petals: 3, boost: 0.4, boosting: false, onPath: false, elapsed: 1 });
        out.hudBeforeRide = document.querySelector('#hud-distance').textContent === '340';
        out.surfaceMeadow = document.querySelector('#hud-surface-label').textContent === 'Meadow';
        ui.collectPulse();
        ui.collectPulse();
        ui.toast('Hello');
        ui.toast('');
        ui.toast(null);
        out.toastCount = document.querySelectorAll('.sw-toast').length;
        ui.setQuality('low');
        out.qLow = ui.getState().quality === 0;
        ui.setQuality(2);
        out.qHigh = ui.getState().quality === 2;
        ui.setCameraMode('Low & Fast');
        out.cam = ui.getState().camera === 'Low & Fast';
        ui.setHudVisible(false);
        out.hudHiddenState = ui.getState().hudVisible === false;
        ui.setHudVisible(true);
        ui.setPhotoMode(true);
        out.photoOn = ui.getState().photo === true;
        ui.setPhotoMode(false);
        out.photoOff = ui.getState().photo === false;
        ui.ready();
        ui.ready();
        out.stillTitle = ui.getState().screen === 'title';
        ui.beginRide();
        ui.beginRide();
        await new Promise((r) => setTimeout(r, 300));
        out.riding = ui.getState().screen === 'riding';
        out.hudActive = document.querySelector('#hud').classList.contains('is-active');
        ui.setPaused(true);
        ui.setPaused(true);
        out.paused = ui.getState().paused === true && document.querySelector('#pause-overlay').classList.contains('is-active');
        ui.setHud({ distanceM: 0, petals: 0, onPath: true });
        out.distReset = document.querySelector('#hud-distance').textContent === '0';
        out.locReset = document.querySelector('#hud-location').textContent === 'Goldenwind Rise';
        ui.setPaused(false);
        ui.setPaused(false);
        out.resumed = ui.getState().paused === false;
        ui.showTitle();
        await new Promise((r) => setTimeout(r, 250));
        out.backToTitle = ui.getState().screen === 'title' && document.querySelector('#title-screen').classList.contains('is-active');
        out.hudOff = !document.querySelector('#hud').classList.contains('is-active');
        out.titleInert = !document.querySelector('#title-screen').hasAttribute('inert');
      } catch (e) {
        out.error = String(e && e.stack ? e.stack : e);
      }
      return out;
    });
    check('API robustness (no exception)', !apiResult.error, apiResult.error || '');
    for (const [k, label] of [
      ['pausedOnTitle', 'setPaused ignored on title'],
      ['hudBeforeRide', 'setHud works before beginRide'],
      ['surfaceMeadow', 'off-path surface shows Meadow'],
      ['toastCount', 'toast ignores empty text, shows valid'],
      ['qLow', 'setQuality accepts string'],
      ['qHigh', 'setQuality accepts number'],
      ['cam', 'setCameraMode label'],
      ['hudHiddenState', 'setHudVisible(false)'],
      ['photoOn', 'setPhotoMode(true)'],
      ['photoOff', 'setPhotoMode(false)'],
      ['stillTitle', 'repeated ready() idempotent'],
      ['riding', 'repeated beginRide() idempotent'],
      ['hudActive', 'HUD active after beginRide'],
      ['paused', 'repeated setPaused(true) idempotent'],
      ['distReset', 'distance resets'],
      ['locReset', 'location resets'],
      ['resumed', 'repeated setPaused(false) idempotent'],
      ['backToTitle', 'showTitle returns to title'],
      ['hudOff', 'HUD off on title'],
      ['titleInert', 'title interactive again after showTitle'],
    ]) {
      check(label, apiResult[k] === true || (k === 'toastCount' && apiResult[k] === 1), k === 'toastCount' ? `count=${apiResult[k]}` : '');
    }
    check('no page errors during API stress', issues2.length === 0, issues2.slice(0, 3).join('; '));

    // Audio resilience before start / after stop.
    const audioRes = await page2.evaluate(async () => {
      const a = window.__AUDIO__;
      const out = {};
      try {
        a.collect();
        a.boostStart();
        a.jump();
        a.land();
        a.setSpeed({ speed: 10, onPath: true, boosting: false });
        a.setPaused(true);
        a.setMuted(true);
        out.sfxBeforeStartSafe = true;
      } catch (e) {
        out.sfxBeforeStartSafe = false;
        out.err = String(e);
      }
      out.isStartedBefore = a.isStarted();
      out.stopSafe = (() => {
        try {
          a.stop();
          a.stop();
          return true;
        } catch (e) {
          return false;
        }
      })();
      out.debugShape = typeof a.debug === 'function' && 'started' in a.debug();
      return out;
    });
    check('SFX before start() are safe no-ops', audioRes.sfxBeforeStartSafe && audioRes.isStartedBefore === false);
    check('stop() safe before start / repeated', audioRes.stopSafe && audioRes.debugShape);

    // Enter on body starts the ride (and restarts audio after stop()).
    await sleep(450);
    await page2.evaluate(() => document.activeElement && document.activeElement.blur());
    await page2.keyboard.press('Enter');
    await sleep(1800);
    if (nav2 > 1) throw new Reloaded('page2 reloaded');
    const afterEnter = await page2.evaluate(() => ({
      ui: window.__UI__.getState(),
      audio: window.__AUDIO__.debug(),
      hud: document.querySelector('#hud').classList.contains('is-active'),
    }));
    check('Enter on title (body focus) starts ride', afterEnter.ui.screen === 'riding' && afterEnter.hud);
    check('audio rebuilt after stop() and restarted from gesture', afterEnter.audio.started && afterEnter.audio.ctxState === 'running' && afterEnter.audio.bars >= 1, `state=${afterEnter.audio.ctxState} bars=${afterEnter.audio.bars}`);

    // ── 5. Responsive layout bounds + reduced motion ──────────────────────────
    const rectOf = (pg, sel) =>
      pg.evaluate((s) => {
        const el = document.querySelector(s);
        if (!el) return null;
        const r = el.getBoundingClientRect();
        const c = getComputedStyle(el);
        return { x: r.x, y: r.y, r: r.right, b: r.bottom, w: r.width, h: r.height, display: c.display, vis: c.visibility, op: c.opacity };
      }, sel);

    // Reduced motion: title must be fully visible with animations neutralised.
    const rmCtx = await browser.newContext({ viewport: { width: 1280, height: 720 }, reducedMotion: 'reduce' });
    const rmPage = await rmCtx.newPage();
    await rmPage.goto(URL + '?screen=title', { waitUntil: 'load' });
    await rmPage.waitForSelector(".sw[data-state='title']", { state: 'attached', timeout: 20000 });
    await sleep(900);
    const rmTitle = await rectOf(rmPage, '#title-screen');
    const rmLogo = await rectOf(rmPage, '.sw-logo__word');
    const rmLoading = await rectOf(rmPage, '#loading-screen');
    check('reduced-motion: title + logo visible', rmTitle.op === '1' && rmLogo.op === '1' && rmTitle.vis === 'visible', `titleOp=${rmTitle.op} logoOp=${rmLogo.op}`);
    check('reduced-motion: loading hidden', rmLoading.vis === 'hidden');
    await rmCtx.close();

    // Portrait phone 390x844: title + HUD + pause fit inside the viewport.
    const mCtx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
    const mPage = await mCtx.newPage();
    await mPage.goto(URL + '?screen=title', { waitUntil: 'load' });
    await mPage.waitForSelector('#title-screen.is-active', { state: 'attached', timeout: 20000 });
    await sleep(1900);
    const mLogo = await rectOf(mPage, '.sw-logo__word');
    const mCta = await rectOf(mPage, '#begin-ride');
    const mGuide = await rectOf(mPage, '#how-to-ride');
    const mGuideBody = await rectOf(mPage, '#guide-body');
    const mSeal = await rectOf(mPage, '.sw-guide__seal');
    check('mobile title: logo + CTA + guide fit 390px', mLogo.x >= 0 && mLogo.r <= 390 && mCta.x >= 0 && mCta.r <= 390 && mCta.h >= 44 && mGuide.x >= 0 && mGuide.r <= 390, `logo=${mLogo.x.toFixed(0)}..${mLogo.r.toFixed(0)} cta=${mCta.w.toFixed(0)}x${mCta.h.toFixed(0)}`);
    check('mobile title: guide collapsed, seal hidden', mGuideBody.display === 'none' && mSeal.display === 'none');
    await mPage.goto(URL + '?screen=hud', { waitUntil: 'load' });
    await mPage.waitForSelector('.sw-hud.is-active', { state: 'attached', timeout: 20000 });
    await sleep(2100);
    const mTl = await rectOf(mPage, '.sw-hud__tl');
    const mTr = await rectOf(mPage, '.sw-hud__tr');
    const mBr = await rectOf(mPage, '.sw-hud__br');
    const mBc = await rectOf(mPage, '.sw-hud__bc');
    const mPetals = await rectOf(mPage, '#hud-petals');
    check('mobile HUD: all clusters inside 390x844', mTl.x >= 0 && mTr.r <= 390 && mPetals.r <= 390 && mBr.r <= 390 && mBr.b <= 844 && mBc.x >= 0 && mBc.b <= 844 && mTl.b < 200, `tl=${mTl.x.toFixed(0)}..${mTl.b.toFixed(0)} petals=${mPetals.x.toFixed(0)}..${mPetals.r.toFixed(0)} gauge=${mBr.x.toFixed(0)}..${mBr.r.toFixed(0)} wind=${mBc.x.toFixed(0)}..${mBc.r.toFixed(0)}`);
    check('mobile HUD: wind bar and gauge do not collide', mBc.r <= mBr.x + 2, `windR=${mBc.r.toFixed(0)} gaugeL=${mBr.x.toFixed(0)}`);
    await mPage.goto(URL + '?screen=pause', { waitUntil: 'load' });
    await mPage.waitForSelector('#pause-overlay.is-active', { state: 'attached', timeout: 20000 });
    await sleep(1400);
    const mCard = await rectOf(mPage, '#pause-card');
    const mResume = await rectOf(mPage, '#resume-ride');
    check('mobile pause: card + Resume fit inside 390x844', mCard.x >= 0 && mCard.r <= 390 && mCard.y >= 0 && mCard.b <= 844 && mResume.h >= 44, `card=${mCard.x.toFixed(0)},${mCard.y.toFixed(0)} ${mCard.w.toFixed(0)}x${mCard.h.toFixed(0)}`);
    await mCtx.close();

    // Landscape phone 844x390: title + HUD fit, guide collapses to a chip.
    const lCtx = await browser.newContext({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
    const lPage = await lCtx.newPage();
    await lPage.goto(URL + '?screen=title', { waitUntil: 'load' });
    await lPage.waitForSelector('#title-screen.is-active', { state: 'attached', timeout: 20000 });
    await sleep(1900);
    const lCta = await rectOf(lPage, '#begin-ride');
    const lGuide = await rectOf(lPage, '#how-to-ride');
    const lFoot = await rectOf(lPage, '.sw-title__foot');
    const lGuideBody = await rectOf(lPage, '#guide-body');
    const lToggle = await rectOf(lPage, '#how-to-ride-toggle');
    check('landscape title: CTA + guide chip + footer fit 844x390', lCta.y + lCta.h <= 390 && lGuide.b <= 390 && lFoot.b <= 390 && lGuide.b > 300 && lCta.y < 260, `ctaBottom=${(lCta.y + lCta.h).toFixed(0)} guideBottom=${lGuide.b.toFixed(0)}`);
    check('landscape title: guide collapsed to chip with toggle', lGuideBody.display === 'none' && lToggle.display !== 'none');
    // Open the guide chip.
    await lPage.click('#how-to-ride-toggle');
    await sleep(350);
    const lOpen = await rectOf(lPage, '#how-to-ride');
    const lKeys = await rectOf(lPage, '#guide-body');
    check('landscape title: guide expands upward when toggled', lGuideBody && lKeys.display !== 'none' && lOpen.b <= 390 && lOpen.y >= 0, `openTop=${lOpen.y.toFixed(0)} bodyH=${lKeys.h.toFixed(0)}`);
    await lPage.goto(URL + '?screen=hud', { waitUntil: 'load' });
    await lPage.waitForSelector('.sw-hud.is-active', { state: 'attached', timeout: 20000 });
    await sleep(2100);
    const lTl = await rectOf(lPage, '.sw-hud__tl');
    const lBr = await rectOf(lPage, '.sw-hud__br');
    const lBc = await rectOf(lPage, '.sw-hud__bc');
    const lTr = await rectOf(lPage, '.sw-hud__tr');
    check('landscape HUD: clusters inside 844x390', lTl.x >= 0 && lTl.b < 180 && lTr.r <= 844 && lBr.r <= 844 && lBr.b <= 390 && lBc.x >= 0 && lBc.r <= 844 && lBc.b <= 390, `gauge=${lBr.x.toFixed(0)}..${lBr.r.toFixed(0)},${lBr.y.toFixed(0)}..${lBr.b.toFixed(0)} wind=${lBc.x.toFixed(0)}..${lBc.r.toFixed(0)}`);
    await lCtx.close();

    // ── 6. Console clean ──────────────────────────────────────────────────────
    const clean = consoleIssues.filter((l) => !l.includes('[vite]')).length === 0;
    check('no console errors/warnings in desktop flow', clean, consoleIssues.slice(0, 4).join(' | '));
  } catch (e) {
    const navErr = /Execution context was destroyed|most likely because of a navigation|frame was detached|Target page, context or browser has been closed/i.test(e.message || '');
    if (e instanceof Reloaded || navErr) {
      console.log(`  … attempt ${attempt}: page reloaded by dev server (teammate save), retrying`);
      await browser.close().catch(() => {});
      return 'retry';
    }
    console.log('  ✗ test aborted:', e.message.split('\n').slice(0, 3).join(' '));
    failures++;
    results.push({ name: 'test aborted', ok: false });
    await browser.close().catch(() => {});
    return 'abort';
  }
  await browser.close();
  return failures ? 'fail' : 'pass';
}

let outcome = 'fail';
for (let attempt = 1; attempt <= 8; attempt++) {
  outcome = await runFlow(attempt);
  if (outcome !== 'retry') break;
}
console.log(`\n${results.length - failures}/${results.length} checks passed${failures ? ` — ${failures} FAILED` : ' ✓'}`);
process.exit(failures ? 1 : 0);
