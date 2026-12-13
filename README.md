# Portfolio — Lê Phạm Đăng Khoa

Bilingual (EN `/`, VI `/vi/`) static portfolio. Astro 5, TypeScript strict, Tailwind CSS v4. No backend, no database.

## Run locally

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # astro check (types) + static build -> dist/
npm run preview    # serve dist/
npm test           # content tests
npm run verify:dist   # assertions on built HTML (SEO, anchors, links)
```

Browser and Lighthouse checks (need `npm run preview` running):
`node scripts/verify-browser.mjs` and `node scripts/lighthouse.mjs`.

## Edit content

Everything is in **`src/data/profile.ts`**. Every visible string is `{ en, vi }`; leaving one out is a TypeScript error.

- Missing data is written as `TODO: ...`. List them with `npm run todos`.
- Links whose value starts with `TODO:` (LinkedIn, repo, demo) are hidden automatically; TODO text inside descriptions is shown on purpose so you cannot forget it.
- Phone number: `person.showPhone` (default `false`).

## CV

Edit `src/pages/cv.astro`, then run `npm run cv` and commit `public/cv.pdf`. Both language pages link to it (English only).

- `public/cv.pdf` is served to everyone and has no phone number unless `person.showPhone` is true.
- `Le_Pham_Dang_Khoa_CV_EN.pdf` (gitignored) includes the phone number: send this one to employers.
- The script fails if the text cannot be extracted (needs `pdftotext`, bundled with Git for Windows: run from Git Bash). Never use "Microsoft: Print To PDF".

## OG image

`node scripts/make-og.mjs` regenerates `public/og.png` (1200x630).

## Deploy

See [docs/DEPLOY.md](docs/DEPLOY.md).
