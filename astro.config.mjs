// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.bangnabadminton.com',
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'th',
    locales: ['th', 'en', 'zh'],
    // Every language has its own folder (/th/, /en/, /zh/); the bare / is our own
    // language-picking page (src/pages/index.astro), not Astro's redirect.
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
});
