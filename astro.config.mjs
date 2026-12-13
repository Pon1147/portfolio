import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// SITE_URL env var overrides this (e.g. a future custom domain).
const site = process.env.SITE_URL ?? 'https://lekhoa-portfolio.pages.dev';

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    sitemap({ filter: (page) => !page.endsWith('/cv/'), i18n: { defaultLocale: 'en', locales: { en: 'en', vi: 'vi' } } }),
  ],
  vite: { plugins: [tailwindcss()] },
});
