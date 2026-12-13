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

## CV files

Replace the placeholders `public/cv.pdf` (EN) and `public/cv-vi.pdf` (VI) with your real CVs. The Download CV button points to `/cv.pdf` on the EN page and `/cv-vi.pdf` on the VI page. Note: files in `public/` are served to everyone — check that the PDF contains only what you want public (e.g. phone number).

## OG image

`node scripts/make-og.mjs` regenerates `public/og.png` (1200x630).

## Deploy

See [docs/DEPLOY.md](docs/DEPLOY.md).
