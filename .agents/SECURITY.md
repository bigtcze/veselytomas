# Security

Vulnerability reporting is defined in the root [SECURITY.md](../SECURITY.md). This file records the threat model, implemented controls and their limits. It does not change repository settings: those need an owner-authorized issue (see [GUARDRAILS.md](GUARDRAILS.md)).

## Threat model

The site is static HTML, CSS, fonts and images served from Cloudflare Pages. The main risks are:

- **Supply chain**: a compromised npm, GitHub Action, Renovate update or Playwright browser or image could change built output or the release archive.
- **Release tampering**: a changed archive, moved tag or unauthorized deployment could reach visitors.
- **Credential exposure**: the Cloudflare token could leak from CI logs, pull requests or the repository.
- **Content injection**: an attacker could add script or third-party requests to the page. The CSP and the no-third-party-request test are the controls.

The site has no user input, accounts, forms or server-side code, so the runtime attack surface is small.

## Implemented controls

- **Least privilege**: `required.yml`, `release.yml` and `dependency-audit.yml` set `permissions: contents: read` at workflow level. Only the jobs that need more get it: `security` (`security-events: write`), `attest` (`id-token: write`, `attestations: write`), and `publish` (`contents: write`, `attestations: read`). The `required` gate has `permissions: {}`. Checkouts use `persist-credentials: false`.
- **Pinned actions**: every external `uses:` reference is a full commit SHA, with the release tag in a comment. Local `./` actions live in this repository. Renovate's `helpers:pinGitHubActionDigests` keeps them pinned.
- **Pinned tools**: `.node-version` and `mise.toml` pin Node and the tasks. The `setup-mise` action checks the mise binary against a pinned SHA256. mise checks the Node archive against the release `SHASUMS256.txt` and its OpenPGP signature. Playwright, Wrangler and the other dependencies are pinned in `package-lock.json`, and CI installs them with `npm ci`. CI runs the checks and browser tests in the Playwright image pinned by digest in `.github/actions/verify/Dockerfile`, which supplies Chromium and its system libraries.
- **Lifecycle scripts**: `package.json` sets `allowScripts` to `false` for `esbuild` and `workerd`. The `publish` job runs `npm ci --ignore-scripts`.
- **Release gating**: a tag must match `vX.Y.Z`, point at a commit on `main` whose push CI succeeded, and be created by the owner's account. The archive gets a SHA256 checksum and a build provenance attestation before deployment. The production job checks both, then deploys with the tested files (see [RELEASE_QUALITY.md](RELEASE_QUALITY.md)).
- **Secret isolation**: the Cloudflare token and account ID exist only as `production` environment secrets. The `production` environment accepts only `v*.*.*` tags. The `attest` job runs no repository code.
- **Static-site headers**: `public/_headers` sets a CSP (`default-src 'self'`, `object-src 'none'`, `base-uri 'none'`, `form-action 'none'`, `frame-ancestors 'none'`), `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, a strict referrer policy and a permissions policy. The browser test fails on any request outside the origin.
- **Dependency checks**: the `security` job compares `npm audit` results for the base and head lockfiles on pull requests and fails on new high or critical advisories (`.github/scripts/new-high-advisories.sh`). Renovate runs with `osvVulnerabilityAlerts: true` and a three-day `minimumReleaseAge`. The Playwright image rule in `renovate.json` is the one exception: it lets the image update proceed when the registry gives no release timestamp, instead of holding it indefinitely.
- **Code scanning**: CodeQL (`javascript-typescript` and `actions`) runs in `required` and blocks new serious PR alerts.
- **Secret scanning**: enabled, with push protection, in repository settings.

## Limits and unsupported controls

- **Docker images**: not applicable. CI builds the Playwright image on the runner for test runs and publishes no image, so image and artifact vulnerability scanning does not apply. `dist/` ships no third-party JavaScript libraries: its only script is the inline JSON-LD data block, and its third-party files are fonts and icon assets (Geist and Octicons). Build-time npm packages are not shipped.
- **Dependency review action and dependency graph**: not usable. Vulnerability alerts and the dependency graph are disabled in repository settings (the API returns 404). The PR check compares `npm audit` results between base and head instead.
- **Private vulnerability reporting**: disabled in repository settings (owner setting). The root [SECURITY.md](../SECURITY.md) has the fallback of asking the owner to enable it.
- **Scheduled audit**: `dependency-audit.yml` runs `npm audit --package-lock-only --audit-level=high` weekly on `main`. It is not part of `required`. It fails on any high or critical advisory in the locked tree.
- **Local browser download**: on a developer machine, `npx playwright install` downloads Chromium, and this repository does not verify its checksum. Its version follows the `playwright` package in the lockfile. The optional local `--with-deps` in [CONTRIBUTING.md](../CONTRIBUTING.md) installs distribution system packages through apt, which are unpinned and checked only by apt's repository signatures. CI does not use either download.
- **CodeQL bundle**: the pinned CodeQL action uses the CodeQL CLI preinstalled on the runner image. If it must download the CLI, that fallback download is not checksum-verified by this repository.
- **Fork pull requests**: they receive a read-only token, so the CodeQL upload in the `security` job is expected to fail, which makes `required` fail. This expectation is not verified. The gate fails closed.
- **Immutable releases**: not enabled. This is an owner setting.
- **Tag rulesets**: "Release tag creation" restricts `v*` tags and has a bypass for one repository role (actor ID 5). "Release tag immutability" blocks deletion and updates of `v*` tags with no bypass. The release process assumes only the owner account creates tags; see [docs/releases.md](../docs/releases.md).
- **Inherited high advisories**: `astro` → `svgo` → `css-select` → `domutils` had high advisories in `domutils` 3.x. No upstream Astro or svgo release fixed them, so `package.json` overrides `svgo`'s `css-select` to 7.0.0, which uses `domutils` 4.x (see [issue #19](https://github.com/bigtcze/veselytomas/issues/19)). Astro runs svgo only when `experimental.svgOptimizer` is set, and this site does not set it. The packages are build-time only and do not ship to visitors. Remove the `css-select` override when an Astro or svgo release depends on a non-vulnerable `css-select` and `npm audit --audit-level=high` still passes without it.
- **Not required**: gitleaks or any other secret scanner beyond GitHub's built-in scanning.
