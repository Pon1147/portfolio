# Portfolio — short design (approved 2026-12-14)

## Intent
Single-page bilingual (EN/VI) personal portfolio for Lê Phạm Đăng Khoa, backend-leaning full-stack engineer. Audience: recruiters and engineering teams, Vietnamese and international. Deployed on Cloudflare Pages.

## Goals
- Static Astro 5, TypeScript strict, Tailwind. No backend, no DB, no heavy UI framework.
- All content in one typed file `src/data/profile.ts`; localized strings as `{ en, vi }` (compile error if one is missing).
- Lighthouse >= 95 on all four categories; responsive; dark mode (system + toggle).
- SEO: title/description, OG + OG image, sitemap, robots.txt, JSON-LD Person, hreflang.
- Never invent facts: missing data is `TODO:` in profile.ts and reported at the end.

## Non-goals / anti-goals
- No auto-redirect by browser language (hurts SEO). No client-side text swapping. No separate per-language data files.

## Approaches considered
- A. Two static routes `/` (EN) and `/vi/`; language switch is a plain link. **Chosen** (SEO, zero JS, best Lighthouse).
- B. One page, JS toggle: weaker SEO, heavier DOM, flash. Rejected.
- C. Two data files: violates "edit one file". Rejected.

## Decisions
- Default language EN at `/`, VI at `/vi/`. Header switch `EN | VI`.
- System font stack; tiny inline script for theme (no flash); OG image generated at build time.
- Phone number hidden by default (`showPhone: false`). Open to change.
- CV: `public/cv.pdf` (EN), `public/cv-vi.pdf` (VI), placeholders.
- Translations derived only from user-supplied content; user reviews tone.
- Sections: Hero, About, Skills, Experience, Projects, Contact.
- Git: local init + commit only. Remote `https://github.com/Pon1147/portfolio.git`; no push, repo creation or deploy without asking.
- Done = `npm run build` and `astro check` clean; preview checked on mobile + desktop; report tree, TODO list, remaining deploy steps.
