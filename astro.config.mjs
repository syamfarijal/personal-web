import { defineConfig } from 'astro/config';

export default defineConfig({
  compressHTML: true,
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'id'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
