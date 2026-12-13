// Asserts on the built HTML. Run after `npm run build`: node scripts/check-dist.mjs
import { readFileSync } from 'node:fs';

const fail = (m) => { console.error('FAIL:', m); process.exit(1); };
const ok = (c, m) => { if (!c) fail(m); };
const count = (s, re) => (s.match(re) ?? []).length;

const pages = [
  { lang: 'en', file: 'dist/index.html', path: '/', cv: '/cv.pdf' },
  { lang: 'vi', file: 'dist/vi/index.html', path: '/vi/', cv: '/cv-vi.pdf' },
];
const ids = ['hero', 'about', 'skills', 'experience', 'projects', 'contact'];

for (const p of pages) {
  const h = readFileSync(p.file, 'utf8');
  const t = `[${p.lang}]`;
  ok(h.includes(`<html lang="${p.lang}"`), `${t} html lang`);
  const canon = h.match(/<link rel="canonical" href="([^"]+)"/);
  ok(canon && canon[1].endsWith(p.path), `${t} canonical`);
  for (const l of ['en', 'vi', 'x-default']) ok(h.includes(`hreflang="${l}"`), `${t} hreflang ${l}`);
  const og = h.match(/property="og:image" content="([^"]+)"/);
  ok(og && /^https?:\/\//.test(og[1]) && og[1].endsWith('/og.png'), `${t} og:image absolute`);
  const ld = h.match(/<script type="application\/ld\+json">(.*?)<\/script>/s);
  ok(ld, `${t} json-ld present`);
  const j = JSON.parse(ld[1]);
  ok(j['@type'] === 'Person', `${t} json-ld Person`);
  ok(!/TODO/.test(ld[1]), `${t} json-ld has TODO`);
  ok(!/903\s?082\s?908/.test(h), `${t} phone leaked`);
  ok(!h.includes('href="TODO'), `${t} TODO href`);
  ok(!h.includes('tel:'), `${t} tel link while showPhone=false`);
  ok(count(h, /<h1[\s>]/g) === 1, `${t} exactly one h1`);
  let last = -1;
  for (const id of ids) {
    const i = h.indexOf(`id="${id}"`);
    ok(i > last, `${t} section #${id} order`);
    last = i;
  }
  ok(h.includes(`href="${p.cv}"`), `${t} cv link ${p.cv}`);
  ok(h.includes('href="https://github.com/Pon1147"'), `${t} github`);
  ok(h.includes('mailto:lekhoa1132@gmail.com'), `${t} mailto`);
  ok(!/LinkedIn<\/a>/.test(h), `${t} linkedin anchor while TODO`);
  for (const n of ['Bot Delta', 'LewLewStore', 'This portfolio', 'github.com/Pon1147/bot-klb']) ok(h.includes(n), `${t} contains ${n}`);
  ok(h.includes('Software Engineer — Backend'), `${t} role 1`);
  ok(h.includes('Front-End Developer — Angular'), `${t} role 2`);
}
console.log('dist OK');
