# Product scope

## Implemented

- One English homepage at `/`, generated from `src/pages/[...lang].astro`:
  - a short first-person introduction and the owner's name as the main heading;
  - an "Open source" list with four projects: AutoController, Tendo, CallHarbor and Proxmox VE Exporter. Each links to its repository and has a short summary, which must match the project's README (see [AGENTS.md](../AGENTS.md));
  - links to the owner's GitHub profile and LinkedIn profile, and in-page navigation to "About" and "Open source".
- A static 404 page for unknown paths, marked `noindex`, with a link back to the homepage.
- Machine-readable metadata: canonical URL, Open Graph and Twitter card tags, a social image, favicons, `robots.txt` and `sitemap.xml`. The homepage has JSON-LD for the person, the website and the profile page.
- Design: dark palette, two-column desktop layout, single-column mobile layout, keyboard-accessible navigation and reduced-motion support.
- Licensing: the code, tests, configuration and technical documentation are MIT-licensed. Copy, photographs, identity and personal brand assets (including the favicon and social image) are reserved. Third-party assets keep their own licenses (see [LICENSE](../LICENSE)).

## Authorized scope

- Changes to copy, project list, project summaries and links that the owner approves and that match each linked repository.
- Adding a language that is complete and verified before it is linked (procedure in [CONTRIBUTING.md](../CONTRIBUTING.md#content-and-languages)).
- Tooling, CI, dependency and release changes that keep the contracts in this directory and the quality gates intact.

## Non-goals

- Contact channels, forms, email addresses or a photograph, unless the owner explicitly adds them.
- New biographical or professional claims that the owner has not approved.
- Analytics, trackers, client-side frameworks, third-party scripts, fonts or images loaded from external hosts.
- Marketing claims, ornamental effects, a blog, a CMS or a backend.
- Pages that are not complete in every language they are exposed in.

## Compatibility obligations

- Canonical origin: `https://veselytomas.com`. The homepage is `/` and sitemap and robots URLs are `/sitemap.xml` and `/robots.txt`.
- Future languages are served at `/<code>/` and are listed in the sitemap and in `hreflang` alternates. The default language stays at `/`.
- Each production release archive is named `veselytomas-<tag>.tar.gz`. Releases made by the workflow that writes checksums also publish `SHA256SUMS`; earlier releases have only the archive (see [RELEASE_QUALITY.md](RELEASE_QUALITY.md)).
- Release tags match `vX.Y.Z` (stable SemVer); see [docs/releases.md](../docs/releases.md).
- Project IDs and content keys in `src/content/` are stable: the summaries are looked up by project ID, and the project IDs are used as element IDs.

## Explicit unknowns

- CallHarbor's live provider integration is still awaiting validation. Its summary says so and must not be changed to claim otherwise until the owner confirms.
- Whether the owner will add other languages or pages is not decided.
