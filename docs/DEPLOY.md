# Deploy to Cloudflare Pages

## 1. GitHub repo
Repo: `https://github.com/Pon1147/portfolio` (create it empty — no README/.gitignore).

```bash
git remote add origin https://github.com/Pon1147/portfolio.git
git push -u origin main
```

## 2. Cloudflare Pages (Connect to Git)
1. Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Pick `Pon1147/portfolio`, branch `main`.
3. Framework preset: **Astro** (or None). Build command: `npm run build`. Build output directory: `dist`.
4. Environment variables: `NODE_VERSION` = your Node major (local is 26; use a version Cloudflare supports, e.g. `22`), and `SITE_URL` = `https://<your-domain>` (used for canonical, hreflang, OG, sitemap).
5. Save and deploy.

## 3. Custom domain
TODO: domain name. Pages project → **Custom domains** → **Set up a custom domain**. Then:
- set `SITE_URL` to the final URL and redeploy;
- update the `Sitemap:` line in `public/robots.txt`.

## 4. Cloudflare Web Analytics
Pages project → **Metrics** → **Enable Web Analytics** (no code change needed for Pages).

## Alternative: CLI deploy
```bash
npm run build
npx wrangler login
npx wrangler pages deploy dist
```
