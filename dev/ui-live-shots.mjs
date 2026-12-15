#!/usr/bin/env node
// Captures live-game title/HUD screenshots at 1280x720 and 390x844.
// Run: node dev/ui-live-shots.mjs
import { chromium } from 'playwright';

const exe =
  process.env.CHROME_EXE ||
  process.env.HOME + '/Library/Caches/ms-playwright/chromium-1228/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing';
const browser = await chromium.launch({
  headless: true,
  executablePath: exe,
  args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required', '--disable-background-timer-throttling'],
});

async function shoot(name, viewport, mobile) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 1, hasTouch: !!mobile, isMobile: !!mobile });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  try {
    await page.goto('http://127.0.0.1:5173/', { waitUntil: 'load' });
    await page.waitForSelector(".sw[data-state='title']", { state: 'attached', timeout: 60000 });
    await page.waitForTimeout(3200);
    await page.screenshot({ path: `screenshots/ui-live-title-${name}.png` });
    await page.click('#begin-ride', { timeout: 8000 });
    await page.waitForTimeout(900);
    await page.keyboard.down('KeyW');
    await page.waitForTimeout(1900);
    await page.keyboard.up('KeyW');
    await page.waitForTimeout(1100);
    await page.screenshot({ path: `screenshots/ui-live-hud-${name}.png` });
    const stats = await page.evaluate(() => window.__SUNWARD__?.stats?.());
    console.log(`saved ${name}:`, JSON.stringify({ phase: stats?.phase, fps: stats?.fps, speed: stats?.speedKmh, dist: stats?.distance, cam: stats?.cameraMode }), errors.length ? `errors: ${errors.slice(0, 2).join(' | ')}` : 'console clean');
  } finally {
    await context.close();
  }
}

try {
  await shoot('1280', { width: 1280, height: 720 }, false);
  await shoot('mobile', { width: 390, height: 844 }, true);
} catch (e) {
  console.error('FAILED:', e.message.split('\n').slice(0, 3).join(' '));
  process.exitCode = 1;
} finally {
  await browser.close();
}
