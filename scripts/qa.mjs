#!/usr/bin/env node
// Full automated playthrough + visual capture for SUNWARD.
// Usage: node scripts/qa.mjs [--url URL] [--outdir screenshots/qa] [--w 1440] [--h 900]
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const opts = { url: 'http://127.0.0.1:5173/', outdir: 'screenshots/qa', w: 1440, h: 900 };
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--url') opts.url = args[++i];
  else if (args[i] === '--outdir') opts.outdir = args[++i];
  else if (args[i] === '--w') opts.w = +args[++i];
  else if (args[i] === '--h') opts.h = +args[++i];
}
fs.mkdirSync(opts.outdir, { recursive: true });
const exe = process.env.CHROME_EXE || process.env.HOME + '/Library/Caches/ms-playwright/chromium-1228/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing';
const browser = await chromium.launch({
  headless: true,
  executablePath: exe,
  args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required', '--disable-background-timer-throttling'],
});
const ctx = await browser.newContext({ viewport: { width: opts.w, height: opts.h }, deviceScaleFactor: 1 });
const page = await ctx.newPage();
const issues = [];
page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') issues.push(`[${m.type()}] ${m.text()}`); });
page.on('pageerror', (e) => issues.push(`[pageerror] ${e.message}`));
page.on('requestfailed', (r) => issues.push(`[requestfailed] ${r.url()} ${r.failure()?.errorText}`));

const report = { startTime: new Date().toISOString(), shots: [], steps: [], issues: [] };
const t0 = Date.now();
async function stats() {
  return await page.evaluate(() => {
    try { return window.__SUNWARD__?.stats?.() || null; } catch (e) { return { err: String(e) }; }
  });
}
async function shot(name, wait = 500) {
  if (wait) await page.waitForTimeout(wait);
  const file = path.join(opts.outdir, name + '.png');
  await page.screenshot({ path: file });
  const st = await stats();
  report.shots.push({ name, file, stats: st });
  console.log(`shot ${name}`, st ? `fps=${st.fps} pos=${st.pos?.z} speed=${st.speedKmh} phase=${st.phase}` : '');
  return st;
}
async function step(name, fn) {
  try { await fn(); } catch (e) { report.steps.push({ name, error: e.message.split('\n')[0] }); console.log(`STEP FAIL ${name}: ${e.message.split('\n')[0]}`); }
}

try {
  await page.goto(opts.url, { waitUntil: 'load', timeout: 30000 });
  await page.waitForFunction(() => window.__SUNWARD__?.stats?.().ready === true, null, { timeout: 40000 });
  report.loadMs = Date.now() - t0;
  console.log('ready in', report.loadMs, 'ms');
  await page.waitForTimeout(1800);
  await shot('01-title');
  await step('start', async () => {
    await page.click('#begin-ride', { timeout: 6000 });
    await page.waitForTimeout(2200);
    await shot('02-chase-start');
  });
  await step('cruise', async () => {
    await page.keyboard.down('KeyW');
    await page.waitForTimeout(3200);
    await shot('03-cruise');
    await page.keyboard.up('KeyW');
  });
  await step('boost', async () => {
    await page.keyboard.down('KeyW');
    await page.keyboard.down('ShiftLeft');
    await page.waitForTimeout(2300);
    await shot('04-boost');
    await page.keyboard.up('ShiftLeft');
  });
  await step('hop', async () => {
    await page.keyboard.press('Space');
    await page.waitForTimeout(260);
    await shot('05-hop');
    await page.keyboard.up('KeyW');
  });
  await step('cameras', async () => {
    await page.keyboard.down('KeyW');
    await page.waitForTimeout(500);
    await page.keyboard.press('KeyC');
    await page.waitForTimeout(1700);
    await shot('07-cinematic');
    await page.keyboard.press('KeyC');
    await page.waitForTimeout(1700);
    await shot('08-low');
    await page.keyboard.press('KeyC');
    await page.waitForTimeout(1700);
    await shot('09-vista');
    await page.keyboard.press('KeyC');
    await page.waitForTimeout(900);
    await page.keyboard.up('KeyW');
    await page.waitForTimeout(700);
  });
  await step('steer-offroad', async () => {
    await page.keyboard.down('KeyD');
    await page.waitForTimeout(1100);
    await page.keyboard.up('KeyD');
    await page.keyboard.down('KeyW');
    await page.waitForTimeout(1600);
    await page.keyboard.up('KeyW');
    await page.waitForTimeout(300);
    await shot('06-meadow');
  });
  await step('orbit-look', async () => {
    await page.mouse.move(900, 430);
    await page.mouse.down();
    await page.mouse.move(640, 390, { steps: 24 });
    await page.mouse.up();
    await page.waitForTimeout(500);
    await shot('06b-orbit-look');
    await page.waitForTimeout(3400);
  });
  await step('mute', async () => {
    await page.keyboard.press('KeyM');
    await page.waitForTimeout(500);
    report.muted = (await stats())?.muted;
    await page.keyboard.press('KeyM');
    await page.waitForTimeout(300);
  });
  await step('teleport-mid', async () => {
    await page.evaluate(() => window.__SUNWARD__.teleport(-240));
    await page.waitForTimeout(2200);
    await shot('10-route-240');
    await page.keyboard.down('KeyW');
    await page.waitForTimeout(2200);
    await shot('11-route-240-riding');
    await page.keyboard.up('KeyW');
  });
  await step('teleport-far', async () => {
    await page.evaluate(() => window.__SUNWARD__.teleport(-520));
    await page.waitForTimeout(2400);
    await shot('12-route-520');
    await page.keyboard.down('KeyW');
    await page.waitForTimeout(2500);
    await shot('13-route-520-riding');
    await page.keyboard.up('KeyW');
  });
  await step('pause', async () => {
    await page.keyboard.press('Escape');
    await page.waitForTimeout(900);
    await shot('14-pause');
    await page.keyboard.press('Escape');
    await page.waitForTimeout(600);
  });
  await step('quality', async () => {
    await page.evaluate(() => window.__SUNWARD__.setQuality(1));
    await page.waitForTimeout(1400);
    await shot('14b-quality-medium');
    await page.evaluate(() => window.__SUNWARD__.setQuality(2));
    await page.waitForTimeout(1200);
  });
  await step('photo', async () => {
    await page.keyboard.press('KeyH');
    await page.waitForTimeout(800);
    await shot('15-photo');
    await page.keyboard.press('KeyH');
    await page.waitForTimeout(500);
  });
  await step('sustained-fps', async () => {
    await page.keyboard.down('KeyW');
    await page.waitForTimeout(1000);
    const s1 = await page.evaluate(() => new Promise((res) => {
      let n = 0; const st = performance.now();
      function f() { n++; if (performance.now() - st < 4000) requestAnimationFrame(f); else res({ fps: +(n / ((performance.now() - st) / 1000)).toFixed(1), stats: window.__SUNWARD__.stats() }); }
      requestAnimationFrame(f);
    }));
    await page.keyboard.up('KeyW');
    report.sustained = s1;
    console.log('sustained fps', s1.fps, 'drawCalls', s1.stats.drawCalls, 'tris', s1.stats.triangles);
  });
  await step('restart', async () => {
    await page.keyboard.press('Escape');
    await page.waitForTimeout(600);
    await page.click('#restart-ride');
    await page.waitForTimeout(2000);
    await shot('16-restart');
    const st = await stats();
    report.restartCheck = st ? { phase: st.phase, pos: st.pos, speedKmh: st.speedKmh, petals: st.petals } : null;
  });
  report.finalStats = await stats();
  report.endTime = new Date().toISOString();
} catch (e) {
  report.fatal = e.message;
  console.error('FATAL', e.message);
  try { await page.screenshot({ path: path.join(opts.outdir, 'fatal.png') }); } catch {}
} finally {
  report.issues = [...new Set(issues)].slice(0, 40);
  fs.writeFileSync(path.join(opts.outdir, 'report.json'), JSON.stringify(report, null, 2));
  console.log('issues:', report.issues.length ? '\n' + report.issues.join('\n') : 'clean');
  await browser.close();
}
