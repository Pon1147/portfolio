// Generates public/og.png (1200x630). Run: node scripts/make-og.mjs
import sharp from 'sharp';

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="#0e1116"/>
<rect x="80" y="80" width="6" height="470" fill="#7dd3c0"/>
<text x="120" y="200" font-family="monospace" font-size="28" fill="#7dd3c0">Ho Chi Minh City</text>
<text x="120" y="320" font-family="sans-serif" font-size="84" font-weight="700" fill="#e6e8eb">Lê Phạm Đăng Khoa</text>
<text x="120" y="395" font-family="sans-serif" font-size="38" fill="#c9ced6">Full-Stack Software Engineer — Backend</text>
<text x="120" y="450" font-family="monospace" font-size="28" fill="#a9b1bc">Node.js · NestJS · TypeScript · PostgreSQL</text>
</svg>`;

await sharp(Buffer.from(svg)).png().toFile('public/og.png');
console.log('public/og.png written');
