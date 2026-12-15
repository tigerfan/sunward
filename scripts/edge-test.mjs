import { chromium } from 'playwright';
const exe = process.env.HOME + '/Library/Caches/ms-playwright/chromium-1228/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing';
const browser = await chromium.launch({ headless: true, executablePath: exe, args: ['--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required','--disable-background-timer-throttling'] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errs=[]; page.on('pageerror', e=>errs.push(e.message)); page.on('console', m=>{ if(m.type()==='error') errs.push(m.text()); });
await page.goto('http://127.0.0.1:4173/', { waitUntil: 'load' });
await page.waitForFunction(() => window.__SUNWARD__?.stats?.().ready === true, null, { timeout: 30000 });
const out = {};
// Start with Enter key (focus body)
await page.keyboard.press('Enter');
await page.waitForTimeout(900);
out.enterStart = await page.evaluate(() => window.__SUNWARD__.stats().phase);
await page.keyboard.down('KeyW'); await page.waitForTimeout(1800); await page.keyboard.up('KeyW');
// Mute M
await page.keyboard.press('KeyM'); await page.waitForTimeout(250);
out.muted = await page.evaluate(() => window.__SUNWARD__.stats().muted);
await page.keyboard.press('KeyM'); await page.waitForTimeout(200);
// orbit drag + recenter
const before = await page.evaluate(() => window.__SUNWARD__.cam.state.orbitYaw);
await page.mouse.move(800, 450); await page.mouse.down(); await page.mouse.move(650, 430, { steps: 10 }); await page.mouse.up();
await page.waitForTimeout(250);
const during = await page.evaluate(() => window.__SUNWARD__.cam.state.orbitYaw);
await page.waitForTimeout(4200);
const after = await page.evaluate(() => window.__SUNWARD__.cam.state.orbitYaw);
out.orbit = { before: +before.toFixed(2), during: +during.toFixed(2), afterRecenter: +after.toFixed(2) };
// wheel zoom
await page.mouse.wheel(0, 400); await page.waitForTimeout(300);
out.zoom = await page.evaluate(() => +window.__SUNWARD__.cam.state.zoom.toFixed(2));
// Photo mode: H enters, Esc exits (should NOT pause)
await page.keyboard.press('KeyH'); await page.waitForTimeout(500);
out.photoIn = await page.evaluate(() => ({ photo: window.__SUNWARD__.stats().photoMode, phase: window.__SUNWARD__.stats().phase }));
await page.keyboard.press('Escape'); await page.waitForTimeout(500);
out.photoEsc = await page.evaluate(() => ({ photo: window.__SUNWARD__.stats().photoMode, phase: window.__SUNWARD__.stats().phase }));
// Pause via Esc; H ignored; resume via button
await page.keyboard.press('Escape'); await page.waitForTimeout(500);
out.paused = await page.evaluate(() => window.__SUNWARD__.stats().phase);
await page.keyboard.press('KeyH'); await page.waitForTimeout(400);
out.hPaused = await page.evaluate(() => ({ photo: window.__SUNWARD__.stats().photoMode, phase: window.__SUNWARD__.stats().phase }));
await page.click('#resume-ride'); await page.waitForTimeout(500);
out.resumed = await page.evaluate(() => window.__SUNWARD__.stats().phase);
// Pause and change quality via button
await page.keyboard.press('Escape'); await page.waitForTimeout(500);
await page.click('#pause-quality [data-q="1"]'); await page.waitForTimeout(700);
out.pauseQuality = await page.evaluate(() => window.__SUNWARD__.stats().quality);
await page.click('#pause-quality [data-q="2"]'); await page.waitForTimeout(500);
await page.keyboard.press('Escape'); await page.waitForTimeout(500);
// Reset to path R after leaving path
await page.keyboard.down('KeyD'); await page.waitForTimeout(1200); await page.keyboard.up('KeyD');
await page.keyboard.press('KeyR'); await page.waitForTimeout(700);
out.reset = await page.evaluate(() => { const st = window.__SUNWARD__.stats(); return { phase: st.phase, speed: st.speedKmh }; });
out.errors = errs;
console.log(JSON.stringify(out, null, 2));
await browser.close();
