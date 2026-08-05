import { chromium } from 'playwright';
const [,, target, out, w, h, full] = process.argv;
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const p = await b.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: 2 });
await p.goto(target, { waitUntil: 'networkidle' });
await p.evaluate(() => new Promise(r => { window.scrollTo(0, document.body.scrollHeight); setTimeout(() => { window.scrollTo(0,0); r(); }, 1200); }));
await p.waitForTimeout(1200);
await p.screenshot({ path: out, fullPage: full === 'full' });
await b.close();
