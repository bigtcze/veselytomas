# Test strategy

## Commands

Run from the repository root after `mise install` and `npm ci`:

```sh
npx playwright install --only-shell chromium   # once, and after Playwright upgrades
mise run check                                 # Oxlint, Prettier check, strict Astro check; no browser
mise run verify                                # check, production build and browser tests
npm test                                       # browser tests against an existing dist/
```

`npm run verify` runs the same steps without mise. If browser downloads are restricted, set `CHROME_PATH` to a compatible local Chromium. The commands and setup are in [CONTRIBUTING.md](../CONTRIBUTING.md).

## What exists

- **Static checks**: Oxlint (`src`, `tests`, `astro.config.ts`, with `--deny-warnings`), Prettier over the repository, and `astro check` in strict TypeScript.
- **Browser tests** (`tests/site.mjs`): run against the Astro preview of the production build in headless Chromium. They cover the homepage title, metadata, canonical and Open Graph URLs, icons, JSON-LD, sitemap and robots entries, project link targets, keyboard skip link, overflow and layout at six viewports from 320 to 2560 px, in-page navigation, axe-core WCAG 2.2 AA checks at 1440 and 320 px and on the 404 page, the 404 response, and a failure on any request outside the origin or page error.
- There is no separate unit-test layer. The site has no runtime logic beyond static generation, and the browser tests exercise the built output. This is intentional for a site this size.

## Principles

- **Deterministic and isolated**: tests use a local preview server on a random port and a fresh browser page. They make no network calls to third parties.
- **Focused on user-visible behavior**: assert what visitors, search engines and assistive technology see, not implementation details.
- **Risk-proportionate**: small content edits need `check` and the affected viewport checks. Changes to build, headers, metadata, routing, release or security need the full `verify`.
- **No false success**: a missing assertion target fails. Do not add skips, `continue-on-error` or optional steps to make a run pass.
- **Negative and security cases**: keep the origin-check and 404 assertions. New external requests fail the suite.
- **Bug fixes**: add a regression test that fails before the fix and passes after, when the bug is observable in the built site or the scripts.
- **No coverage quotas**: coverage percentages are not a gate.
- **Redundant or brittle tests** may be removed or consolidated within an authorized issue. Explain the change in the PR.
- **No paid services and no production credentials**: tests run locally and in CI without them.

## Acceptance

Full suite: `mise run verify` passes on the PR head, and `required` passes on the PR. Merged-base `required` passes on `main` before a release (see [DEFINITION_OF_DONE.md](DEFINITION_OF_DONE.md)).

## Known gaps

- The CI helper `.github/scripts/new-high-advisories.sh` has no committed automated tests. It is exercised only by the PR `security` job.
- The release workflow (`release.yml`) has no automated tests and runs only on a version tag. Its evidence is the first real release.
- The `dependency-audit.yml` schedule runs only on the default branch and is not covered by a PR check.
- Automated checks cover part of WCAG 2.2 AA. Manual review of visual changes is required (see [CONTRIBUTING.md](../CONTRIBUTING.md)).
