#!/usr/bin/env node
// Final screenshot sweep for the rider/cape preview (single browser, sequential).
// Usage: node dev/rider-shots.mjs
import { chromium } from 'playwright';
import path from 'node:path';
import fs from 'node:fs';

const exe = process.env.CHROME_EXE || process.env.HOME + '/Library/Caches/ms-playwright/chromium-1228/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing';
const base = 'http://127.0.0.1:5173/dev/rider.html';
const shots = [
  ['rider-chase-title.png', 'state=ride&speed=7.4&view=chase&z=0&ui=0'],
  ['rider-chase-ride.png', 'state=ride&view=chase&z=0&ui=0'],
  ['rider-chase-boost.png', 'state=boost&view=chase&z=0&ui=0'],
  ['rider-chase-turn.png', 'state=turn&view=chase&z=0&ui=0'],
  ['rider-chase-idle.png', 'state=idle&view=chase&z=0&ui=0'],
  ['rider-chase-hop.png', 'state=hop&view=chase&z=0&ui=0'],
  ['rider-three-ride.png', 'state=ride&view=three&z=0&ui=0'],
  ['rider-three-boost.png', 'state=boost&view=three&z=0&ui=0'],
  ['rider-three-idle.png', 'state=idle&view=three&z=0&ui=0'],
  ['rider-side-ride.png', 'state=ride&view=side&z=0&ui=0'],
];
fs.mkdirSync('screenshots', { recursive: true });
const browser = await chromium.launch({ headless: true, executablePath: exe, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--disable-background-timer-throttling'] });
const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
const page = await context.newPage();
const issues = [];
page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') issues.push(`[${m.type()}] ${m.text()}`); });
page.on('pageerror', (e) => issues.push(`[pageerror] ${e.message}`));
for (const [name, qs] of shots) {
  await page.goto(`${base}?${qs}`, { waitUntil: 'load', timeout: 30000 });
  await page.waitForTimeout(2900);
  await page.screenshot({ path: path.join('screenshots', name) });
  if (name === 'rider-chase-ride.png') {
    const s = await page.evaluate(() => window.__SUNWARD__.stats());
    console.log('stats', JSON.stringify(s));
  }
  console.log('saved', name);
}
console.log(issues.length ? 'console issues:\n' + [...new Set(issues)].slice(0, 10).join('\n') : 'console: clean');
await browser.close();
