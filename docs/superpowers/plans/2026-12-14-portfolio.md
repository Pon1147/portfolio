# Bilingual Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a static, bilingual (EN `/`, VI `/vi/`) one-page portfolio for Lê Phạm Đăng Khoa, ready to deploy to Cloudflare Pages.

**Architecture:** Astro 5 static output. One typed content file `src/data/profile.ts` (shared data + `{ en, vi }` strings). One page component `src/components/Page.astro` rendered by two route files. Language switch is a plain link. Only JS: a tiny theme script.

**Tech Stack:** Astro 5, TypeScript strict, Tailwind CSS v4 (`@tailwindcss/vite`), `@astrojs/sitemap`, `@astrojs/check`, Vitest, `sharp` (OG image), Playwright + Lighthouse (verification only, dev deps).

**Spec:** `docs/superpowers/specs/2026-12-14-portfolio-design.md`

## Global Constraints

- Astro 5, `output: 'static'`, TypeScript `strict`; no backend, no DB, no UI framework.
- All content only in `src/data/profile.ts`; every user-visible string is `Localized` (`{ en: string; vi: string }`), missing a language = compile error.
- Do NOT invent facts or numbers. Unknown values are the literal string prefix `TODO:` in profile.ts.
- Only use the facts given by the user: contact lekhoa1132@gmail.com, github.com/Pon1147, phone (+84) 903 082 908 (hidden: `showPhone: false`), summary, experience, projects, education as in the brief.
- Hero title: "Full-Stack Software Engineer — Backend (Node.js, NestJS, TypeScript)", location TP.HCM / Ho Chi Minh City.
- Sections/anchors in order: `#hero`, `#about`, `#skills`, `#experience`, `#projects`, `#contact`.
- Skills groups: Backend / Data & Messaging / Frontend / Cloud & DevOps / Testing / AI-assisted dev.
- Routes: EN `/`, VI `/vi/`. No auto-redirect by browser language.
- Dark mode: follows system, plus toggle, persisted in `localStorage`, applied before first paint.
- Lighthouse >= 95 in all four categories (mobile + desktop). System font stack, no external requests.
- SEO: title, description, canonical, hreflang (en, vi, x-default), Open Graph + `og.png` (1200x630), Twitter card, sitemap, `robots.txt`, JSON-LD `Person`.
- CV files: `public/cv.pdf` (EN), `public/cv-vi.pdf` (VI), placeholders.
- Git: local `git init` + local commits only. Remote `https://github.com/Pon1147/portfolio.git` may be added but NEVER `git push`, create a GitHub repo, or run `wrangler` deploy without asking the user first.
- Working dir: `C:\Users\ADMIN\portfolio` (already holds `docs/`).

## Review Focus

1. LinkedIn URL is `TODO:` → the button must be hidden (no broken `href="TODO:..."`), also absent from JSON-LD `sameAs` and Contact.
2. Theme: saved "dark" preference or system dark must give `<html class="dark">` before paint (no white flash); toggle works; page is fully readable with JS disabled.
3. `/vi/` canonical + hreflang must be reciprocal with `/` (each page lists both + x-default); `html lang` is `en` / `vi`; the language switch from `/vi/#projects` style context keeps working (links to the other route, same section hash).
4. 320px viewport: long Vietnamese strings and tech tags must not cause horizontal scroll.
5. `showPhone: false` → phone number appears nowhere in built HTML or JSON-LD; `true` → shows as `tel:` link.

---

### Task 1: Scaffold project, tooling, local git

**Files:**
- Create: `package.json`, `astro.config.mjs`, `tsconfig.json`, `.gitignore`, `src/styles/global.css`, `src/pages/index.astro` (temporary hello page), `vitest.config.ts`
- Modify: none

**Interfaces:**
- Produces: npm scripts `dev`, `build` (`astro check && astro build`), `preview`, `test` (`vitest run`), `todos` (lists `TODO:` lines in `src/data/profile.ts`); `astro.config.mjs` reads `site` from `process.env.SITE_URL` falling back to `https://portfolio.pages.dev` (comment: `TODO: custom domain`), sitemap integration with `i18n: { defaultLocale: 'en', locales: { en: 'en', vi: 'vi' } }`; Tailwind v4 via `@tailwindcss/vite`, `global.css` has `@import "tailwindcss";` and `@custom-variant dark (&:where(.dark, .dark *));`.

- [ ] **Step 1:** In `C:\Users\ADMIN\portfolio` run `npm init -y`, install `astro@^5 @astrojs/sitemap tailwindcss @tailwindcss/vite` and dev deps `typescript @astrojs/check vitest sharp`.
- [ ] **Step 2:** Create config files per Interfaces; `tsconfig.json` extends `astro/tsconfigs/strictest`.
- [ ] **Step 3:** `git init`, `.gitignore` (node_modules, dist, .astro, .env*, .wrangler, lighthouse/screenshot output dir `.verify/`), set branch `main`.
- [ ] **Step 4: Verify** — Run `npm run build`. Expected: exit 0, `dist/index.html` exists, `dist/sitemap-index.xml` exists, 0 errors / 0 warnings from `astro check`.
- [ ] **Step 5: Commit** — `git add -A && git commit -m "chore: scaffold astro 5 + tailwind"` (include docs/).

### Task 2: Content model and profile.ts

**Files:**
- Create: `src/data/types.ts`, `src/data/profile.ts`, `src/data/i18n.ts`, `src/data/profile.test.ts`

**Interfaces:**
- Produces in `types.ts`: `type Lang = 'en' | 'vi'`; `type Localized = { en: string; vi: string }`; `type Profile` with: `site: { url: string; name: Localized; title: Localized; description: Localized; ogImage: string }`, `person: { name: string; headline: Localized; location: Localized; email: string; github: string; linkedin: string; phone: string; showPhone: boolean; cv: Localized }`, `about: Localized`, `skills: { group: Localized; items: string[] }[]`, `experience: { company: string; companyNote: string; period: Localized; roles: { title: Localized; period: Localized; bullets: Localized[] }[] }[]`, `projects: { name: string; description: Localized; tech: string[]; repo: string; demo: string; image: string }[]`, `education: { degree: Localized; school: string; period: string; award: Localized }`, `ui: Record<'about'|'skills'|'experience'|'projects'|'contact'|'downloadCv'|'viewRepo'|'viewDemo'|'email'|'switchLang'|'toggleTheme'|'skipToContent'|'education', Localized>`.
- Produces in `i18n.ts`: `isTodo(v: string): boolean` (true when trimmed value starts with `TODO:`), `pick(l: Localized, lang: Lang): string`, `otherLang(lang: Lang): Lang`, `routeFor(lang: Lang): string` (`'/'` or `'/vi/'`).
- `profile.ts` exports `const profile: Profile`. Put the user's exact facts in; dates `06/2024`, `05/2025`; end-month of HEMIDI and Software Engineer role = `TODO: tháng nghỉ`; LinkedIn = `TODO: LinkedIn URL`; LewLewStore description/repo/demo/image/metric = `TODO:`; Bot Delta "630+ commits" carries note `TODO: xác nhận số mới nhất` in a code comment AND in the text suffix so it shows; domain TODO in `site.url`; project images `TODO:` (cards show a neutral placeholder block).
- Translate user's Vietnamese to English (EN) and keep VI as given; do not add facts.

- [ ] **Step 1: Write failing test** `profile.test.ts`: (a) `walkLocalized(profile)` — every `Localized` leaf has non-empty `en` and `vi`; (b) `skills` group names equal the six required, in order; (c) `experience[0].roles` has 2 entries and bullets of role 1 count = 7, role 2 = 2; (d) `profile.person.showPhone === false`; (e) `isTodo('TODO: x') === true`, `isTodo('x') === false`.
- [ ] **Step 2:** Run `npx vitest run` → FAIL (modules missing).
- [ ] **Step 3:** Implement types, i18n helpers, profile data per Interfaces.
- [ ] **Step 4:** Run `npx vitest run` → PASS; run `npx astro check` → 0 errors, 0 warnings.
- [ ] **Step 5: Commit** — `feat: typed bilingual profile data`.

### Task 3: Layout, SEO, theme, language switch, static assets

**Files:**
- Create: `src/layouts/BaseLayout.astro`, `src/components/Header.astro`, `src/components/ThemeScript.astro`, `src/components/JsonLd.astro`, `src/pages/vi/index.astro`, `scripts/make-og.mjs`, `public/og.png` (generated, committed), `public/robots.txt`, `public/favicon.svg`, `public/cv.pdf`, `public/cv-vi.pdf`, `public/CV-PLACEHOLDER.md`, `scripts/check-dist.mjs`
- Modify: `src/pages/index.astro`, `package.json` (add `verify:dist` script running `node scripts/check-dist.mjs`)

**Interfaces:**
- Consumes: `profile`, `Lang`, `pick`, `routeFor`, `otherLang`, `isTodo`.
- Produces: `BaseLayout.astro` props `{ lang: Lang }`, renders `<html lang>`, head SEO (title, description, canonical `new URL(routeFor(lang), site)`, hreflang en/vi/x-default, OG, Twitter), inline theme script in `<head>` (reads `localStorage.theme`, falls back to `prefers-color-scheme`, sets `class="dark"`), skip link, `<Header lang>`, `<slot/>`. `Header.astro` props `{ lang: Lang }`: nav anchors, `EN | VI` link to `routeFor(otherLang(lang)) + location hash preserved by a 5-line inline script`, theme toggle button (`aria-label` localized, `aria-pressed`). `JsonLd.astro` props `{ lang: Lang }` emits `Person` (`name`, `jobTitle`, `url`, `email`, `sameAs` = github + linkedin only if not TODO, `address`, `alumniOf`), phone included only if `showPhone`. `scripts/make-og.mjs`: sharp renders 1200x630 PNG (name, title, no external fonts) to `public/og.png`. `robots.txt`: `User-agent: *`, `Allow: /`, `Sitemap: <site>/sitemap-index.xml`. Placeholder PDFs: minimal valid one-page PDFs with text "CV placeholder"; `CV-PLACEHOLDER.md` says replace both files with the real CVs.
- `check-dist.mjs <dist>`: reads `dist/index.html` and `dist/vi/index.html`, exits non-zero with message on first failed assertion.

- [ ] **Step 1: Write failing check** in `check-dist.mjs` asserting for both pages: `<html lang="en|vi">`; exactly one canonical with the right path; hreflang `en`, `vi`, `x-default` all present; `og:image` is absolute and ends `/og.png`; one `application/ld+json` block that `JSON.parse`s with `@type === 'Person'`; JSON-LD has no `TODO` and no phone digits `903 082 908`/`903082908`; page HTML contains no `href="TODO`.
- [ ] **Step 2:** `npm run build && npm run verify:dist` → FAIL.
- [ ] **Step 3:** Implement layout/Header/ThemeScript/JsonLd, both route files (each renders `<BaseLayout lang=…>` with a placeholder `<main id="main">` for now), run `node scripts/make-og.mjs`, create public files.
- [ ] **Step 4:** `npm run build && npm run verify:dist` → PASS (script prints `dist OK`).
- [ ] **Step 5: Commit** — `feat: layout, seo, theme toggle, language switch`.

### Task 4: Page sections

**Files:**
- Create: `src/components/Page.astro`, `Hero.astro`, `About.astro`, `Skills.astro`, `Experience.astro`, `Projects.astro`, `Contact.astro`
- Modify: `src/pages/index.astro`, `src/pages/vi/index.astro` (render `<Page lang=…/>` in `<main id="main">`), `scripts/check-dist.mjs`

**Interfaces:**
- Consumes: `profile`, `pick`, `isTodo`, `Lang`.
- Produces: each section component takes `{ lang: Lang }`, root `<section id="hero|about|skills|experience|projects|contact">` with an `<h2>` (Hero uses `<h1>`, exactly one `h1` per page). Hero buttons: Download CV (`profile.person.cv[lang]` path), GitHub, Email (`mailto:`), LinkedIn only when `!isTodo(linkedin)`. Experience: vertical timeline, company header then two roles with bullets. Projects: cards (image block or neutral placeholder when `isTodo(image)`, 2–3 line description, tech tags, repo/demo links shown only when not TODO). Contact: email, GitHub, LinkedIn (if not TODO), phone only if `showPhone` as `tel:`. Education line (degree, school, period, award) lives in About. Styling: minimal, monospace accents allowed, neutral grays, one accent color, max width ~`max-w-3xl`, visible focus rings, `prefers-reduced-motion` respected, contrast AA in light and dark.

- [ ] **Step 1: Write failing checks** in `check-dist.mjs`: each page has the six section ids in order; exactly one `<h1>`; Download CV href is `/cv.pdf` on EN and `/cv-vi.pdf` on VI; GitHub link `https://github.com/Pon1147`; `mailto:lekhoa1132@gmail.com`; no `tel:` and no phone number anywhere; no LinkedIn anchor; project names `Bot Delta`, `LewLewStore`, `portfolio` present; Bot Delta card contains `1.300+`/`1,300+` appropriate to language and `github.com/Pon1147/bot-klb`; experience contains both role titles.
- [ ] **Step 2:** `npm run build && npm run verify:dist` → FAIL.
- [ ] **Step 3:** Implement the components per Interfaces.
- [ ] **Step 4:** Same command → PASS; `npx vitest run` → PASS.
- [ ] **Step 5: Commit** — `feat: portfolio sections (en/vi)`.

### Task 5: Verify in browser and Lighthouse, fix findings

**Files:**
- Create: `scripts/verify-browser.mjs` (Playwright; output to `.verify/`)
- Modify: any component failing a check

**Interfaces:**
- Consumes: `npm run build` output served by `npm run preview` (port 4321).
- Produces: `.verify/*.png` screenshots (390x844 mobile and 1440x900 desktop; EN+VI; light+dark) and `.verify/lighthouse-*.json` scores.

- [ ] **Step 1:** Install dev deps `playwright lighthouse chrome-launcher` (and Chromium via `npx playwright install chromium`).
- [ ] **Step 2:** `verify-browser.mjs` asserts at 320px width both routes: `document.documentElement.scrollWidth <= innerWidth`; theme toggle flips `html.classList.contains('dark')` and persists after reload; with `emulateMedia({colorScheme:'dark'})` and empty storage first paint has `dark` class; clicking `EN|VI` navigates to the other route; takes the screenshots.
- [ ] **Step 3:** Run `npm run build`, start `npm run preview` in background, run the script and Lighthouse (mobile + desktop, both routes). Expected: all assertions pass; Performance, Accessibility, Best Practices, SEO each >= 95.
- [ ] **Step 4:** View screenshots yourself; fix layout, contrast, or accessibility issues; re-run until clean.
- [ ] **Step 5: Commit** — `fix: verification findings` (only if changes).

### Task 6: README, deploy guide, wrangler script, self-review, report

**Files:**
- Create: `README.md`, `docs/DEPLOY.md`
- Modify: `package.json` (add `"deploy": "wrangler pages deploy dist"`; do NOT install or run wrangler), `.gitignore` if needed

**Interfaces:**
- `README.md`: stack, run local (`npm install`, `npm run dev`, `npm run build`, `npm run preview`, `npm test`), how to edit content (only `src/data/profile.ts`, `{ en, vi }` rule, `npm run todos`), CV placeholders, regenerate OG (`node scripts/make-og.mjs`).
- `docs/DEPLOY.md` step by step: create GitHub repo `Pon1147/portfolio` (empty) → `git remote add origin https://github.com/Pon1147/portfolio.git` + push → Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git → build command `npm run build`, output `dist`, env `NODE_VERSION` matching local major → custom domain (`TODO: domain`) and set `SITE_URL` env + update `site.url` → enable Cloudflare Web Analytics (Pages project → Metrics) → alt CLI: `npx wrangler pages deploy dist` (needs `wrangler login`; run only after user approval).

- [ ] **Step 1:** Write both docs.
- [ ] **Step 2:** Final verification: `npm run build` (0 errors/warnings), `npm test`, `npm run verify:dist`, `npm run todos`.
- [ ] **Step 3:** Self-review the whole diff against the spec and Review Focus (use `git diff` from the first commit); fix issues.
- [ ] **Step 4:** `git remote add origin https://github.com/Pon1147/portfolio.git` (no push). Commit — `docs: readme and deploy guide`.
- [ ] **Step 5:** Report to the user: (1) directory tree, (2) all `TODO:` items from `npm run todos`, (3) remaining deploy steps, and ask before any push/repo creation/deploy.
