# bangna-badminton

Website for สนามแบดมินตันบางนา (Bangna Badminton), a family badminton court in Bangkok. Static Astro site, no backend, hosted on GitHub Pages.

## Rules

- **No made-up text.** All site text comes from the court's owners. Placeholders are lorem ipsum; don't replace them with generated text. Translations follow the English: formal but light-hearted.
- **Keep it minimal.** Add only what was asked for: no extra sections, banners or widgets.
- **Design is not settled.** Palette, fonts, layout and sections are a first draft and can all change.
- Public repo: no infrastructure details (IPs, hostnames, internal services), no secrets, no original photos.
- Languages: Thai (`/th/`), English (`/en/`), Simplified Chinese (`/zh/`). The bare `/` only picks one and redirects; nothing is remembered, the language lives in the URL. Thai if the browser lists Thai, else Chinese or English by browser order, else English; crawlers and no-JS get Thai.

## Layout

- `src/i18n/strings.ts`: every piece of site text, one block per language. Edit text here only.
- `src/components/Site.astro`: the one continuous page, sections `#home`, `#about`, `#contact`, shared by all languages.
- `src/pages/`: `index` is the language-picking redirect page; `[lang]/index` renders th/en/zh.
- `src/layouts/Base.astro`: head, nav pill (top center), flag language menu (top right), footer (site name, section links, ©), and the script: the pill's blob follows the section in view, the URL hash follows it, the language links keep the section, and left/right swipes jump between sections.
- `src/components/Icon.astro`: line icons used by the contact links.
- `src/styles/global.css`: all styles.
- Photos: make web copies with `node scripts/clean-photo.mjs <in> <out.webp> [width] [height]`. It rebuilds the image from raw pixels, so no metadata (GPS etc.) survives. Never commit an original photo.
- Flags in `public/flags/` are from flag-icons (MIT, its licence kept in `public/flags/LICENSE`).
- Not open source: all rights reserved (see `LICENSE`). Don't add an open-source licence.

## Dev

- `npm ci`, `npm run dev` (http://localhost:4321/bangna-badminton/), `npm run build`, `npm run check` (formatting; `npm run format` fixes it).
- `main` is protected: every change goes through a pull request (squash merge only), and "Format and build" and "Secret scan" must pass. Merging deploys via `.github/workflows/deploy.yml`. CodeQL also runs on every pull request and push.
- Actions are pinned to commit SHAs with the version in a comment; Dependabot updates them monthly.

## Launch checklist (www.bangnabadminton.com, not done yet)

1. `astro.config.mjs`: `site: 'https://www.bangnabadminton.com'`, remove `base`.
2. Add `public/CNAME` containing `www.bangnabadminton.com`; set the custom domain in repo Settings → Pages, enforce HTTPS.
3. DNS: `www` CNAME → `kyler-frazier.github.io`; apex `bangnabadminton.com` A records → GitHub Pages IPs (185.199.108–111.153), which GitHub redirects to `www`.
4. Remove the `noindex` meta in `Base.astro` and the `Disallow` in `public/robots.txt`.
