import { chromium } from 'playwright';
const exe = process.env.HOME + '/Library/Caches/ms-playwright/chromium-1228/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing';
const browser = await chromium.launch({ headless: true, executablePath: exe, args: ['--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required','--disable-background-timer-throttling'] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errs = []; page.on('pageerror', e => errs.push(e.message)); page.on('console', m => { if (m.type()==='error') errs.push(m.text()); });
await page.goto('http://127.0.0.1:4173/', { waitUntil: 'load' });
await page.waitForFunction(() => window.__SUNWARD__?.stats?.().ready === true, null, { timeout: 30000 });
await page.waitForTimeout(600);
await page.click('#begin-ride');
await page.keyboard.down('KeyW');
await page.waitForTimeout(2500);
const measure = async (label, secs = 4) => {
  const r = await page.evaluate(async (secs) => {
    return await new Promise((res) => {
      let n = 0; const t0 = performance.now(); let maxGap = 0, last = t0;
      function f() { const now = performance.now(); maxGap = Math.max(maxGap, now - last); last = now; n++; if (now - t0 < secs * 1000) requestAnimationFrame(f); else { const st = window.__SUNWARD__.stats(); res({ fps: +(n / ((performance.now() - t0) / 1000)).toFixed(1), maxFrameMs: +maxGap.toFixed(1), calls: st.drawCalls, tris: st.triangles, q: st.quality, speed: st.speedKmh, posZ: st.pos.z }); } }
      requestAnimationFrame(f);
    });
  }, secs);
  console.log(label.padEnd(22), JSON.stringify(r));
};
await measure('q2 chase');
await page.keyboard.down('ShiftLeft');
await page.waitForTimeout(500);
await measure('q2 boost');
await page.keyboard.up('ShiftLeft');
await page.waitForTimeout(1200);
await page.evaluate(() => window.__SUNWARD__.setQuality(1));
await page.waitForTimeout(1600);
await measure('q1 chase');
await page.evaluate(() => window.__SUNWARD__.setQuality(0));
await page.waitForTimeout(1600);
await measure('q0 chase');
await page.evaluate(() => window.__SUNWARD__.setQuality(2));
await page.waitForTimeout(1600);
await measure('q2 chase again');
await page.keyboard.up('KeyW');
console.log('errors:', errs.length ? errs.slice(0,5) : 'clean');
await browser.close();
