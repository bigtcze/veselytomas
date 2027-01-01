# Architecture

## Components

- **Content** (`src/content/`): `en.ts` holds the English copy, including project summaries. `index.ts` holds shared identity, profile URLs, the project list with stable IDs, the locale registry and the `home()` URL helper.
- **Pages** (`src/pages/`): `[...lang].astro` renders one page per locale; `404.astro` renders the shared not-found page in the default locale; `sitemap.xml.ts` lists every locale home URL.
- **Shared shell** (`src/components/Page.astro`): the HTML document, metadata, JSON-LD, font preloads and favicon links. `Icon.astro` renders the inline project and arrow icons.
- **Styles** (`src/styles/site.css`): all layout and visual rules, plus the bundled Geist font faces.
- **Assets**: `src/assets/` holds SVG sources. Astro rasterizes the social wordmark and icons at build time. `public/` holds files served as-is: `favicon.svg`, `robots.txt`, `_headers` and font and icon licenses.
- **Configuration**: `astro.config.ts` sets `site: 'https://veselytomas.com'`, `output: 'static'`, the SVG image processing option and non-inlined stylesheets.
- **Tests** (`tests/site.mjs`): builds on Astro's `preview` server and a Playwright Chromium browser (see [TEST_STRATEGY.md](TEST_STRATEGY.md)).

## Interfaces

- Content is typed TypeScript: `locales` must satisfy the English shape, `languages` derives from it, and `Locale` is the union of codes.
- Routes: `/` (default locale), `/<code>/` for each additional locale, `/404.html` for unknown paths, `/sitemap.xml`, `/robots.txt`.
- Project links point to GitHub repositories. The site makes no API calls.

## Data flow

1. At build time, Astro reads the content modules, generates one static HTML file per locale and resolves image assets to hashed files under `/_astro/`.
2. `sitemap.xml` and the `hreflang` alternates are generated from the same locale list.
3. The browser loads HTML, CSS, fonts and images from the same origin. The only script is the inline JSON-LD block, which is data and not executed.

## Storage

There is no database, server state, cookie or local storage. The site is the set of files in `dist/`.

## Deployment

- A push to `main` runs `required.yml`, which verifies the commit and does not deploy.
- A tag `vX.Y.Z` run of `release.yml` builds, attests and archives `dist/`, then deploys the archive to Cloudflare Pages project `veselytomas` (Direct Upload, production branch `main`). The GitHub Release is published only after the production revision and HTML are verified. The full procedure is in [docs/releases.md](../docs/releases.md).
- Cloudflare Pages serves the site and applies `public/_headers`. Those headers set the Content-Security-Policy, referrer, framing and permissions policies, and mark `/_astro/*` as immutable.

## Trust boundaries

- **Visitor browser ↔ static site**: untrusted. The site ships no input handling, forms or cookies, so visitors send no data beyond ordinary requests.
- **Repository contents ↔ CI runners**: pull request code is untrusted. Workflows use `pull_request`, `push`, `schedule` and `workflow_dispatch` triggers, never `pull_request_target`. PR jobs have no deployment secrets. The `verify` and `dependency-audit` jobs have read-only `contents`; the `security` job also has `security-events: write` so CodeQL can upload results (see [SECURITY.md](SECURITY.md)).
- **CI ↔ Cloudflare Pages**: only the `release.yml` production job has `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`, from the `production` environment, which accepts only `v*.*.*` tags.
- **Owner ↔ release**: an annotated tag created by the owner's account (through AutoController) is the release authorization boundary.

## Constraints

- Node version comes from `.node-version`. Tooling is pinned through `mise.toml`, the lockfile and the CI Playwright image digest (see [SECURITY.md](SECURITY.md)).
- Output is static: no server-side rendering or runtime data.
- The browser tests check layout at 320, 390, 768, 1440, 1920 and 2560 px wide viewports.
