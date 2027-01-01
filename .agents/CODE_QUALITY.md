# Code quality

The smallest maintainable change that meets the requirement is the target. Prefer existing components, content modules and styles over new ones.

## Standards

- **TypeScript**: strict mode (`astro/tsconfigs/strict`). Type content through its existing shapes: `locales` must satisfy the English copy type, and `Locale` derives from it.
- **Astro**: static output only. Shared metadata and document structure belong in `src/components/Page.astro`, page composition in `src/pages/`, copy in `src/content/`, and presentation in `src/styles/site.css`.
- **CSS**: native CSS with custom properties already defined in `site.css`. Reuse those tokens; do not add a CSS framework or a second palette.
- **Boundaries**: content does not contain layout; components do not hard-code copy; pages do not duplicate the shared shell.
- **Error handling**: the site has no runtime error paths. Build-time failures must stop the build; do not add fallbacks that hide missing content or assets.
- **Dependencies**: add a dependency only when the existing platform cannot do the job. Keep the lockfile in the same change.
- **Speculative abstractions**: do not add generic helpers, config options, plugin points or locale machinery beyond what the current content needs.
- **Reuse**: reuse established tools and interfaces (Astro, Prettier, Oxlint, mise, npm, GitHub Actions) before adding a custom mechanism. Do not add a parallel implementation or new infrastructure without demonstrated need.

## Static analysis and formatting

- **Oxlint** (`npm run lint`) with `--deny-warnings` over `src`, `tests` and `astro.config.ts`.
- **Astro check** (`npm run typecheck`) for Astro and TypeScript diagnostics.
- **Prettier** (`npm run format:check`) with `prettier-plugin-astro`, print width 100 and single quotes. The style comes from `.prettierrc.json`, and `.editorconfig` sets the file-level rules.
- **CodeQL** (`javascript-typescript` and `actions`) runs in `required`, and blocks new serious PR alerts.
- **Known gaps, by reason**: the shell helper `.github/scripts/new-high-advisories.sh` has no shell formatter or linter, the plain-JavaScript browser test `tests/site.mjs` has no type check, because `tsconfig.json` covers only `src` and `astro.config.ts`, and `.github/actions/verify/Dockerfile` has no formatter or linter because it is a single `FROM` line. The test is linted by Oxlint and formatted by Prettier. Adding a shell tool or a JavaScript type check would be new infrastructure without demonstrated need.

## Compatibility

- Keep public URLs, the `hreflang` and sitemap shape, `robots.txt`, the release asset name and the `SHA256SUMS` name stable unless an authorized issue changes them (see [PRODUCT_SCOPE.md](PRODUCT_SCOPE.md)).
- Keep the browser test selectors and link names in step with the markup in the same change.

## Maintainability

- Code and documentation are in English.
- Comments explain why, not what.
- Remove dead code, unused exports and unused dependencies in the change that makes them unused.
