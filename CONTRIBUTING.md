# Contributing

Thanks for helping out! This is the website of a small family badminton court in Bangkok, so it
stays small on purpose. The most useful help is:

- **Bug reports:** something looks broken or wrong on a particular phone or browser.
- **Translation fixes:** the Thai and Chinese text reads unnaturally or has a mistake.

For booking, prices or anything about the court itself, please use the contact details on
[the website](https://kyler-frazier.github.io/bangna-badminton/), not an issue.

This repository is public but not open source (see [LICENSE](LICENSE)). By opening an issue or pull
request, you agree that your contribution may be used in this website.

## What we won't merge

- **New site text.** All wording comes from the court's owners. A pull request that adds or
  rewrites copy (other than fixing a translation) will be closed.
- **New features or sections** that weren't discussed in an issue first.
- **Trackers, analytics, cookies** or third-party scripts.

## Using AI tools

AI tools are welcome here: this project itself is written with AI assistance. What matters is
that a person stands behind every contribution.

- **Disclose it.** If AI helped with a pull request, say which tool and roughly how much in the
  pull request description.
- **Understand it.** You should be able to explain every change you submit without the AI's help.
- **Verify it.** Build the site and look at your change in a browser, on a phone if it affects
  layout. For bug reports, reproduce the problem yourself. Translation fixes should come from a
  fluent speaker, not only from a machine translator.
- **Edit it.** AI-written issues and descriptions tend to be long and padded. Trim them to what a
  maintainer needs to know.

Contributions that don't meet this bar may be closed without detailed review.

## Development setup

Requirements: Node.js 22+.

```sh
npm ci
npm run dev     # http://localhost:4321/bangna-badminton/
```

All site text is in `src/i18n/strings.ts`. [AGENTS.md](AGENTS.md) describes how the site is laid
out and the rules changes must keep.

## Before opening a pull request

```sh
npm run check   # formatting (npm run format fixes it)
npm run build
```

- Check the page in all three languages (`/th/`, `/en/`, `/zh/`) and at phone width.
- Photos: never commit an original. Make a web copy with `node scripts/clean-photo.mjs`, which
  strips location and other metadata.
- Use [Conventional Commits](https://www.conventionalcommits.org/) for commit messages.
