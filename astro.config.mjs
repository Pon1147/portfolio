import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// TODO: custom domain. Set SITE_URL in Cloudflare Pages env vars (or edit the fallback).
const site = process.env.SITE_URL ?? 'https://portfolio.pages.dev';

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    sitemap({ i18n: { defaultLocale: 'en', locales: { en: 'en', vi: 'vi' } } }),
  ],
  vite: { plugins: [tailwindcss()] },
});
