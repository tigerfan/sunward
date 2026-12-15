#!/usr/bin/env node
// Live-game integration test for the UI + soundscape (real world, index.html).
// Run: node dev/ui-live-test.mjs
import { chromium } from 'playwright';

const exe =
  process.env.CHROME_EXE ||
  process.env.HOME + '/Library/Caches/ms-playwright/chromium-1228/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing';

let failures = 0;
const results = [];
function check(name, cond, detail = '') {
  results.push({ name, ok: !!cond });
  if (!cond) failures++;
  console.log(`${cond ? '  ok  ' : ' FAIL '} ${name}${detail ? ' — ' + detail : ''}`);
}
class Reloaded extends Error {}

async function run(attempt) {
  results.length = 0;
  failures = 0;
  const browser = await chromium.launch({
    headless: true,
    executablePath: exe,
    args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required', '--disable-background-timer-throttling'],
  });
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  const page = await context.newPage();
  let nav = 0;
  const issues = [];
  page.on('framenavigated', (f) => { if (f === page.mainFrame()) nav++; });
  page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') issues.push(`[${m.type()}] ${m.text()}`); });
  page.on('pageerror', (e) => issues.push(`[pageerror] ${e.message}`));
  const sleep = (ms) => page.waitForTimeout(ms);
  const guard = () => { if (nav > 1) throw new Reloaded('reloaded'); };
  const snap = async () => {
    guard();
    return page.evaluate(() => {
      const q = (s) => document.querySelector(s);
      const sw = q('.sw');
      const audio = window.__SUNWARD__?.modules?.audio;
      return {
        stats: window.__SUNWARD__?.stats?.() || null,
        audio: audio?.debug ? audio.debug() : null,
        ui: window.__UI__?.getState ? window.__UI__.getState() : null,
        dom: {
          dataState: sw?.dataset.state,
          titleActive: q('#title-screen')?.classList.contains('is-active'),
          titleInert: q('#title-screen')?.hasAttribute('inert'),
          hudActive: q('#hud')?.classList.contains('is-active'),
          pauseActive: q('#pause-overlay')?.classList.contains('is-active'),
          photoActive: q('#photo-hint')?.classList.contains('is-active'),
          quality: sw?.dataset.quality,
          muted: sw?.dataset.muted,
          speed: q('#hud-speed')?.textContent,
          dist: q('#hud-distance')?.textContent + ' ' + q('#hud-distance-unit')?.textContent,
          petals: q('#hud-petals-count')?.textContent,
          camera: q('#pause-camera-label')?.textContent,
          titleSound: q('#title-sound-label')?.textContent,
          pauseSound: q('#pause-sound-label')?.textContent,
          toasts: [...document.querySelectorAll('.sw-toast')].map((e) => e.textContent),
        },
      };
    });
  };

  try {
    await page.goto('http://127.0.0.1:5173/', { waitUntil: 'load' });
    // Ready flips data-state to title; loading may still be fading.
    await page.waitForSelector(".sw[data-state='title']", { state: 'attached', timeout: 45000 });
    await sleep(2600);
    guard();
    let s = await snap();
    check('live: title shown after boot', s.stats?.phase === 'title' && s.dom.titleActive && !s.dom.titleInert);
    check('live: loading gone', await page.evaluate(() => getComputedStyle(document.querySelector('#loading-screen')).visibility === 'hidden'));
    check('live: audio not started before gesture', s.audio && s.audio.started === false);

    // Title controls on live game.
    await page.click('#title-sound');
    await sleep(350);
    s = await snap();
    check('live: title sound toggles mute', s.stats.muted === true && s.dom.muted === 'true' && s.dom.titleSound === 'Sound off');
    await page.click('#title-sound');
    await sleep(300);
    s = await snap();
    check('live: title sound unmutes', s.stats.muted === false && s.dom.titleSound === 'Sound on');
    await page.click('#title-quality [data-q="1"]');
    await sleep(450);
    s = await snap();
    check('live: title quality button updates game + toast', s.stats.quality === 1 && s.ui.quality === 1 && s.dom.toasts.some((t) => t.includes('Medium')), `q=${s.stats.quality} toast=${s.dom.toasts.join('|')}`);
    await page.click('#title-quality [data-q="2"]');
    await sleep(300);

    // Start via CTA.
    await page.click('#begin-ride');
    await sleep(2400);
    s = await snap();
    check('live: CTA starts the ride', s.stats.phase === 'riding' && s.dom.hudActive && !s.dom.titleActive);
    check('live: audio running after gesture', s.audio.started && s.audio.ctxState === 'running', `state=${s.audio.ctxState}`);
    check('live: HUD populates from real game', s.dom.dist.length > 1 && s.dom.petals !== '', `dist=${s.dom.dist} petals=${s.dom.petals}`);

    // Pedal and sample audio + HUD.
    await page.keyboard.down('KeyW');
    const samples = [];
    for (let i = 0; i < 8; i++) {
      await sleep(500);
      guard();
      samples.push(await snap());
    }
    await page.keyboard.up('KeyW');
    const last = samples[samples.length - 1];
    const rms = samples.map((x) => x.audio.rms).filter((v) => typeof v === 'number');
    const peaks = samples.map((x) => x.audio.peak).filter((v) => typeof v === 'number');
    check('live: pedaling raises speed + distance', parseFloat(last.dom.speed) > 8 && parseFloat(last.dom.dist) > 1, `speed=${last.dom.speed} dist=${last.dom.dist}`);
    check('live: audio has signal (rms > 0.012)', rms.length && rms.reduce((a, b) => a + b, 0) / rms.length > 0.012, `avg=${(rms.reduce((a, b) => a + b, 0) / rms.length).toFixed(4)}`);
    check('live: audio peaks conservative (<0.65)', Math.max(...peaks) < 0.65, `max=${Math.max(...peaks).toFixed(3)}`);
    check('live: wind/whirr follow speed', last.audio.windGain > 0.04 && last.audio.whirrGain > 0.012, `wind=${last.audio.windGain} whirr=${last.audio.whirrGain}`);

    // Camera cycle + toast.
    await page.keyboard.press('KeyC');
    await sleep(500);
    s = await snap();
    check('live: C cycles camera + toast', s.ui.camera !== 'Chase' && s.dom.camera === 'Camera · ' + s.ui.camera && s.dom.toasts.some((t) => t.includes('Camera')), `cam=${s.ui.camera} label=${s.dom.camera}`);

    // Pause via Esc.
    await page.keyboard.press('Escape');
    await sleep(950);
    s = await snap();
    check('live: Esc pauses + overlay + HUD hidden', s.stats.phase === 'paused' && s.dom.pauseActive && !s.dom.hudActive);
    check('live: audio ducked on pause', s.audio.paused && s.audio.musicGain < 0.2, `musicGain=${s.audio.musicGain}`);
    check('live: pause camera label matches', s.dom.camera === 'Camera · ' + s.ui.camera);

    // Pause: quality, camera, sound.
    await page.click('#pause-quality [data-q="0"]');
    await sleep(450);
    s = await snap();
    check('live: pause quality change applies to game', s.stats.quality === 0 && s.dom.quality === '0');
    await page.click('#pause-quality [data-q="2"]');
    await sleep(300);
    const camBefore = (await snap()).ui.camera;
    await page.click('#pause-camera');
    await sleep(450);
    s = await snap();
    check('live: pause camera button cycles game camera', s.ui.camera !== camBefore && s.dom.camera === 'Camera · ' + s.ui.camera, `${camBefore} -> ${s.ui.camera}`);
    await page.click('#pause-sound');
    await sleep(550);
    s = await snap();
    check('live: pause sound mutes game + audio', s.stats.muted === true && s.audio.muted === true && s.audio.master < 0.05 && s.dom.pauseSound === 'Sound · Off');
    await page.click('#pause-sound');
    await sleep(650);
    s = await snap();
    check('live: pause sound unmutes game + audio', s.stats.muted === false && s.audio.master > 0.7);

    // Resume button.
    await page.click('#resume-ride');
    await sleep(1300);
    s = await snap();
    check('live: Resume returns to riding + audio resumes', s.stats.phase === 'riding' && s.dom.hudActive && !s.dom.pauseActive && s.audio.paused === false, `phase=${s.stats.phase}`);

    // Photo mode via H.
    await page.keyboard.press('KeyH');
    await sleep(850);
    s = await snap();
    check('live: H photo mode hides HUD, shows hint', s.stats.photoMode === true && !s.dom.hudActive && s.dom.photoActive);
    await page.keyboard.press('KeyH');
    await sleep(1000);
    s = await snap();
    check('live: H exits photo mode, HUD back', s.stats.photoMode === false && s.dom.hudActive && !s.dom.photoActive);

    // Pause -> Restart ride.
    await page.keyboard.press('Escape');
    await sleep(850);
    const distBefore = parseFloat((await snap()).dom.dist);
    await page.click('#restart-ride');
    await sleep(1500);
    s = await snap();
    const distAfter = parseFloat(s.dom.dist);
    check('live: Restart ride resets journey + resumes', s.stats.phase === 'riding' && !s.dom.pauseActive && s.dom.hudActive && distAfter < distBefore, `${distBefore} -> ${distAfter}`);

    // Focused-control keyboard behaviour (diagnostic for main's key handler).
    await page.keyboard.press('Escape');
    await sleep(800);
    await page.evaluate(() => document.querySelector('#pause-quality-q0')?.focus());
    await page.keyboard.press('Enter');
    await sleep(700);
    s = await snap();
    const pauseEnterResumed = s.stats.phase === 'riding';
    console.log(`  note: Enter on focused pause Quality button ${pauseEnterResumed ? 'ALSO resumed the ride (main handleKeyDown needs onButton guard)' : 'only activated the button (good)'}`);
    if (pauseEnterResumed) {
      await page.keyboard.press('Escape');
      await sleep(700);
    }
    await page.click('#resume-ride').catch(() => {});
    await sleep(900);

    // Title focus diagnostic: pause -> restart to title is not supported; instead test on fresh page not needed.
    const clean = issues.filter((l) => !l.includes('[vite]')).length === 0;
    check('live: no console errors/warnings', clean, issues.slice(0, 4).join(' | '));
  } catch (e) {
    if (e instanceof Reloaded || /Execution context was destroyed|most likely because of a navigation|Target page, context or browser has been closed/i.test(e.message || '')) {
      console.log(`  … attempt ${attempt}: reloaded, retrying`);
      await browser.close().catch(() => {});
      return 'retry';
    }
    console.log('  ✗ aborted:', e.message.split('\n').slice(0, 4).join(' '));
    failures++;
    await browser.close().catch(() => {});
    return 'abort';
  }
  await browser.close();
  return failures ? 'fail' : 'pass';
}

let outcome = 'fail';
for (let i = 1; i <= 4; i++) {
  outcome = await run(i);
  if (outcome !== 'retry') break;
}
console.log(`\n${results.length - failures}/${results.length} live checks passed${failures ? ` — ${failures} FAILED` : ' ✓'}`);
process.exit(failures ? 1 : 0);
