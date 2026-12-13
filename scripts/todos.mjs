import { readFileSync } from 'node:fs';
const lines = readFileSync('src/data/profile.ts', 'utf8').split('\n');
let n = 0;
lines.forEach((l, i) => { if (i > 1 && /TODO:/.test(l)) { n++; console.log(`${i + 1}: ${l.trim().slice(0, 110)}`); } });
console.log(`${n} TODO line(s)`);
