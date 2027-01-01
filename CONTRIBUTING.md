# Contributing

Start from `main` and open a focused pull request. The [project contracts](.agents/CHARTER.md) set the rules for review, quality gates and definition of done. Keep copy, code, documentation and commit messages in English. Verify project claims against the linked repositories. Ask the owner before adding contact information, a photograph or a new biographical claim.

## Verify a change

Use the Node version from `.node-version`. With [mise](https://mise.jdx.dev/), `mise install` provides it, and `mise run` runs these tasks without a global Node. Without mise, use that version directly.

```sh
mise install
npm ci
npx playwright install --only-shell chromium
mise run verify
```

Install the browser once and again after Playwright upgrades. On Linux, add `--with-deps` if system libraries are missing. If browser downloads are restricted, set `CHROME_PATH` to a compatible local Chromium executable.

Tasks: `mise run check` runs the fast checks (Oxlint, Prettier and strict Astro checks) without a browser. `mise run verify` also runs the production build and the browser tests. `mise run format` (`npm run format`) applies formatting. `npm run verify` runs the same steps without mise. Use `npm test` to rerun the tests; the browser tests need an existing build. For visual changes, inspect a phone and a desktop viewport, keyboard focus, zoom and reduced motion. Automated checks only cover part of WCAG 2.2 AA.

## Content and languages

Edit the English text in `src/content/en.ts`. Shared names, links and project identifiers live in `src/content/index.ts`.

To add a language, copy `en.ts` to a module named for the language code and translate the values. Import it in `index.ts` and add it to `locales` under that code. Keep the keys and project IDs intact. The default stays at `/`. Other languages get `/<code>/`, alternate links, canonical metadata and sitemap entries at build time. The shared 404 uses the default language. Verify the new route, font coverage and wrapping before linking to it.
