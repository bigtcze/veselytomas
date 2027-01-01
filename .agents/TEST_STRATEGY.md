# Test strategy

## Commands

Setup, including the Playwright browser install and the `CHROME_PATH` fallback, is in [AGENTS.md](../AGENTS.md#verify-locally) and [CONTRIBUTING.md](../CONTRIBUTING.md). From the repository root:

- `mise run check`: lint, Prettier and strict Astro checks, without a browser.
- `mise run verify`: `check`, the production build and the browser tests.
- `npm test`: the release-notes script tests, then the browser tests against an existing `dist/`.

## What exists

- **Static checks**: Oxlint (`src`, `tests`, `astro.config.ts`, with `--deny-warnings`), Prettier over the repository, and `astro check` in strict TypeScript.
- **Browser tests** (`tests/site.mjs`): run against the Astro preview of the production build in headless Chromium. They cover the homepage title, metadata, canonical and Open Graph URLs, icons, JSON-LD, sitemap and robots entries, project link targets, keyboard skip link, overflow and layout at six viewports from 320 to 2560 px, in-page navigation, axe-core WCAG 2.2 AA checks at 1440 and 320 px and on the 404 page, the 404 response, and a failure on any request outside the origin or page error.
- **Release-notes script** (`tests/release-notes.mjs`, `node:test`): runs `.github/scripts/check-release-notes.sh` on inline notes. It covers accepted v1.3.0-style and standard headings, and rejected tag lines, missing sections and a missing file. It needs no network or build.
- There is no other unit-test layer. The site has no runtime logic beyond static generation, and the browser tests exercise the built output. This is intentional for a site this size.

## Principles

- **Deterministic and isolated**: tests use a local preview server on a random port and a fresh browser page. They make no network calls to third parties.
- **Focused on user-visible behavior**: assert what visitors, search engines and assistive technology see, not implementation details.
- **Risk-proportionate**: small content edits need `check` and the affected viewport checks. Changes to build, headers, metadata, routing, release or security need the full `verify`.
- **No false success**: a missing assertion target fails. Do not add skips, `continue-on-error` or optional steps to make a run pass.
- **Negative and security cases**: keep the origin-check and 404 assertions. New external requests fail the suite.
- **Reuse first**: inspect existing coverage and reuse or extend it before adding a test.
- **Meaningful scope**: test behavior, public contracts, and regression and security invariants at the smallest appropriate scope. Avoid implementation details, doc wording, test scaffolding, speculative or duplicated cases, tests of tests (unless a concrete failure would invalidate important evidence or isolation), custom frameworks and complex fixtures.
- **Bug fixes**: where the bug is observable in the built site or the scripts, cover the reported failure and its boundary with behavioral regression tests, judged against the acceptance criteria and expected behavior. A suitable existing test may serve. Nobody asks for proof that a test fails on old or broken code, and its absence is not a finding. A missing behavioral check for the bug is.
- **No coverage quotas**: coverage percentages, test-count targets and layer ratios are not gates.
- **Redundant, obsolete or brittle tests** may be removed, replaced or consolidated within the authorized task scope without owner approval, provided meaningful coverage and the required gates are preserved. Explain the reason and the preserved coverage in the PR.
- **No paid services and no production credentials**: tests run locally and in CI without them.

## Acceptance

Full suite: `mise run verify` passes on the PR head, and `required` passes on the PR. CI runs the same steps as `npm run verify` inside the pinned browser image (see [SECURITY.md](SECURITY.md)). Merged-base `required` passes on `main` before a release (see [DEFINITION_OF_DONE.md](DEFINITION_OF_DONE.md)).

## Known gaps

- The CI helper `.github/scripts/new-high-advisories.sh` has no committed automated tests. It is exercised only by the PR `security` job.
- The release workflow (`release.yml`) has no automated tests except its release-notes check script, and it runs only on a version tag, so its other checks are exercised only by real releases.
- The `dependency-audit.yml` schedule runs only on the default branch and is not covered by a PR check.
- Automated checks cover part of WCAG 2.2 AA. Manual review of visual changes is required (see [CONTRIBUTING.md](../CONTRIBUTING.md)).
