// @ts-check
import { defineConfig } from 'astro/config';

// While the site lives at <user>.github.io/bangna-badminton, `base` must be the repo name.
// When www.bangnabadminton.com goes live: set site to 'https://www.bangnabadminton.com',
// remove `base`, add public/CNAME, and drop the noindex (see AGENTS.md).
export default defineConfig({
  site: 'https://kyler-frazier.github.io',
  base: '/bangna-badminton',
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'th',
    locales: ['th', 'en', 'zh'],
    // Every language has its own folder (/th/, /en/, /zh/); the bare / is our own
    // language-picking page (src/pages/index.astro), not Astro's redirect.
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
});
