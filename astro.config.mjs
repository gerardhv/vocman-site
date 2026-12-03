// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Pas het domein aan zodra het vaststaat (canonical-URL's, sitemap, hreflang).
// SITE_URL en BASE_PATH worden door de GitHub Pages-workflow gezet
// (https://gerardhv.github.io + /vocman-site). Lokaal en op het eigen domein: vocman.eu op /.
export default defineConfig({
  site: process.env.SITE_URL || 'https://vocman.eu',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'nl',
    locales: ['nl', 'en'],
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'nl', locales: { nl: 'nl-NL', en: 'en-GB' } },
    }),
  ],
});
