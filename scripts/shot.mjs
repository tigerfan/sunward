#!/usr/bin/env node
// Usage: node scripts/shot.mjs screenshots/out.png [--url URL] [--wait 5000] [--w 1440] [--h 900]
//        [--click selector] [--press "KeyW:2500,KeyD:800"] [--eval "js"] [--wait-for selector]
import { chromium } from 'playwright';
import path from 'node:path';
import fs from 'node:fs';

const args = process.argv.slice(2);
let out = 'screenshots/shot.png';
const opts = { url: 'http://127.0.0.1:5173/', wait: 5000, w: 1440, h: 900, click: null, press: '', eval: '', waitFor: null, full: false, mobile: false };
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (!a.startsWith('--')) { out = a; continue; }
  const key = a.slice(2);
  if (key === 'full') { opts.full = true; continue; }
  if (key === 'mobile') { opts.mobile = true; continue; }
  const val = args[++i];
  if (key === 'wait') opts.wait = +val;
  else if (key === 'w') opts.w = +val;
  else if (key === 'h') opts.h = +val;
  else if (key === 'url') opts.url = val;
  else if (key === 'click') opts.click = val;
  else if (key === 'press') opts.press = val;
  else if (key === 'eval') opts.eval = val;
  else if (key === 'wait-for') opts.waitFor = val;
}

const exe = process.env.CHROME_EXE || process.env.HOME + '/Library/Caches/ms-playwright/chromium-1228/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing';
const browser = await chromium.launch({
  headless: true,
  executablePath: exe,
  args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required', '--disable-background-timer-throttling'],
});
const context = await browser.newContext({
  viewport: { width: opts.w, height: opts.h },
  deviceScaleFactor: 1,
  hasTouch: opts.mobile,
  isMobile: opts.mobile,
});
const page = await context.newPage();
const errors = [];
page.on('console', (m) => {
  if (m.type() === 'error' || m.type() === 'warning') errors.push(`[${m.type()}] ${m.text()}`);
});
page.on('pageerror', (e) => errors.push(`[pageerror] ${e.message}`));
try {
  await page.goto(opts.url, { waitUntil: 'load', timeout: 30000 });
  if (opts.waitFor) await page.waitForSelector(opts.waitFor, { timeout: 20000 }).catch(() => {});
  await page.waitForTimeout(opts.wait);
  if (opts.eval) { const r = await page.evaluate(opts.eval); if (r !== undefined) console.log('eval =>', JSON.stringify(r)); await page.waitForTimeout(600); }
  if (opts.click) {
    for (const sel of opts.click.split(';;')) {
      await page.click(sel, { timeout: 10000 }).catch((e) => errors.push(`[click ${sel}] ${e.message.split('\n')[0]}`));
      await page.waitForTimeout(300);
    }
    await page.waitForTimeout(1600);
  }
  if (opts.press) {
    for (const spec of opts.press.split(',')) {
      const [key, ms] = spec.split(':');
      await page.keyboard.down(key);
      await page.waitForTimeout(+(ms || 800));
      await page.keyboard.up(key);
      await page.waitForTimeout(150);
    }
  }
  fs.mkdirSync(path.dirname(out), { recursive: true });
  await page.screenshot({ path: out, fullPage: opts.full });
  const stats = await page.evaluate(() => {
    const w = window.__SUNWARD__;
    if (!w) return null;
    try { return w.stats ? w.stats() : null; } catch { return null; }
  }).catch(() => null);
  console.log('saved', out);
  if (stats) console.log('stats', JSON.stringify(stats));
  if (errors.length) console.log('console issues:\n' + [...new Set(errors)].slice(0, 20).join('\n'));
  else console.log('console: clean');
} catch (e) {
  console.error('FAILED:', e.message.split('\n').slice(0, 4).join('\n'));
  process.exitCode = 1;
} finally {
  await browser.close();
}
