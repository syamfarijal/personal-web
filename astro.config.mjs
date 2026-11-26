import { defineConfig } from 'astro/config';

const siteUrl = process.env.SITE_URL || 'https://syamfarijal.com';

export default defineConfig({
  site: siteUrl,
  trailingSlash: 'ignore',
  compressHTML: true,
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'id'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
