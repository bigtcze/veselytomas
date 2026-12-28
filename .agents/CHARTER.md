# Charter

## Purpose

veselytomas.com is Tomáš Veselý's personal website. It introduces him as a senior infrastructure engineer and presents a curated list of his real open-source projects. The repository also holds the build, verification and release path that publishes the site.

## Audience

- Visitors who want to learn about the owner and his projects.
- The owner, who decides product direction, content, identity and release approval.
- Contributors, human or automated, who change code, content, tooling or documentation under the contracts in this directory.

## Fundamental invariants

- The site is static: Astro generates HTML, CSS and local assets, with no client application, analytics, trackers or third-party requests.
- Every published claim is one the owner can stand behind, and project descriptions match their repositories.
- Only the owner authorizes product, identity, contact and release decisions.
- Production changes reach visitors only through a tagged, verified release (see [RELEASE_QUALITY.md](RELEASE_QUALITY.md)).
- Quality gates are not weakened to get a change through.

## Boundaries

- The site is not a blog, a portfolio platform, a contact service or a multi-user application.
- Product scope is defined in [PRODUCT_SCOPE.md](PRODUCT_SCOPE.md). Technical structure is in [ARCHITECTURE.md](ARCHITECTURE.md).

## Ownership

The owner, Tomáš Veselý, owns product direction, copy, identity, contact details, biographical claims, repository settings and release approval. The owner's approval is recorded through the release process described in [docs/releases.md](../docs/releases.md) and [GUARDRAILS.md](GUARDRAILS.md). Changes to these decisions need an explicit owner-authorized issue.
