// Needs `npm run preview` on :4321. Usage: node scripts/lighthouse.mjs
import lighthouse from 'lighthouse';
import { launch } from 'chrome-launcher';
import { chromium } from 'playwright';

const chrome = await launch({ chromePath: chromium.executablePath(), chromeFlags: ['--headless=new', '--no-sandbox'] });
let min = 100;
for (const path of ['/', '/vi/']) {
  for (const preset of ['mobile', 'desktop']) {
    const config = preset === 'desktop' ? (await import('lighthouse/core/config/desktop-config.js')).default : undefined;
    const r = await lighthouse(`http://localhost:4321${path}`, { port: chrome.port, output: 'json', logLevel: 'error' }, config);
    const s = Object.fromEntries(Object.entries(r.lhr.categories).map(([k, v]) => [k, Math.round(v.score * 100)]));
    min = Math.min(min, ...Object.values(s));
    console.log(path, preset, JSON.stringify(s));
    for (const a of Object.values(r.lhr.audits)) if (a.score !== null && a.score < 1 && a.scoreDisplayMode === 'binary') console.log('   -', a.id);
  }
}
await chrome.kill();
console.log(min >= 95 ? 'LIGHTHOUSE OK (min ' + min + ')' : 'LIGHTHOUSE BELOW 95 (min ' + min + ')');
