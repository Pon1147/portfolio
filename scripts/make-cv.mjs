// dist/cv/index.html -> PDF, then proves the text is extractable. Run: npm run cv
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright';

const src = readFileSync('src/data/profile.ts', 'utf8');
const phone = src.match(/phone: '([^']+)'/)?.[1];
if (!phone) throw new Error('phone not found in profile.ts');

const PUBLIC = 'public/cv.pdf'; // served to everyone, follows showPhone
const PRIVATE = 'Le_Pham_Dang_Khoa_CV_EN.pdf'; // for job applications, gitignored

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(pathToFileURL(resolve('dist/cv/index.html')).href);
await page.pdf({ path: PUBLIC, preferCSSPageSize: true, tagged: true });
await page.evaluate((n) => {
  const el = /** @type {HTMLElement} */ (document.getElementById('contact'));
  if (!el.parentElement?.textContent?.includes(n)) el.prepend(`${n} · `);
}, phone);
await page.pdf({ path: PRIVATE, preferCSSPageSize: true, tagged: true });
await browser.close();

for (const file of [PUBLIC, PRIVATE]) {
  const text = execFileSync('pdftotext', ['-enc', 'UTF-8', file, '-'], { encoding: 'utf8' }).replace(/\s+/g, ' ');
  for (const word of ['LE PHAM DANG KHOA', 'lekhoa1132@gmail.com', 'github.com/Pon1147', 'TypeScript', 'NestJS', 'PostgreSQL', 'LewLewStore', 'OPSWAT Academy']) {
    if (!text.includes(word)) throw new Error(`${file}: "${word}" not extractable`);
  }
  if (file === PRIVATE && !text.includes(phone)) throw new Error(`${file}: phone missing`);
  if (file === PUBLIC && !/showPhone: true/.test(src) && text.includes(phone)) throw new Error(`${file}: phone leaked`);
  console.log(`OK ${file}`);
}
