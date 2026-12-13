// Needs `npm run preview` running on :4321. Output: .verify/*.png
import { chromium } from 'playwright';
const base = 'http://localhost:4321';
const fail = (m) => { console.error('FAIL:', m); process.exitCode = 1; };
const browser = await chromium.launch();

for (const path of ['/', '/vi/']) {
  // 320px: no horizontal scroll
  const small = await browser.newPage({ viewport: { width: 320, height: 700 } });
  await small.goto(base + path);
  const w = await small.evaluate(() => [document.documentElement.scrollWidth, innerWidth]);
  if (w[0] > w[1]) fail(`${path} horizontal scroll at 320px (${w[0]} > ${w[1]})`);
  await small.close();

  // dark by system, empty storage, class present at first paint
  const dctx = await browser.newContext({ colorScheme: 'dark', viewport: { width: 390, height: 844 } });
  const d = await dctx.newPage();
  await d.goto(base + path);
  if (!(await d.evaluate(() => document.documentElement.classList.contains('dark')))) fail(`${path} system dark not applied`);
  await d.screenshot({ path: `.verify/mobile-dark${path.replace(/\//g, '_')}.png`, fullPage: true });

  // toggle flips + persists
  await d.click('#theme-toggle');
  if (await d.evaluate(() => document.documentElement.classList.contains('dark'))) fail(`${path} toggle did not switch to light`);
  await d.reload();
  if (await d.evaluate(() => document.documentElement.classList.contains('dark'))) fail(`${path} light not persisted`);
  await d.screenshot({ path: `.verify/mobile-light${path.replace(/\//g, '_')}.png`, fullPage: true });

  // language switch keeps hash
  await d.goto(base + path + '#projects');
  await d.click('#lang-switch');
  await d.waitForLoadState();
  const expect = path === '/' ? '/vi/' : '/';
  if (new URL(d.url()).pathname !== expect || !d.url().endsWith('#projects')) fail(`${path} lang switch -> ${d.url()}`);
  await dctx.close();

  const dt = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await dt.goto(base + path);
  await dt.screenshot({ path: `.verify/desktop${path.replace(/\//g, '_')}.png`, fullPage: true });
  await dt.close();
}
await browser.close();
console.log(process.exitCode ? 'browser checks FAILED' : 'browser checks OK');
