# Release quality

The release procedure is in [docs/releases.md](../docs/releases.md) and [release.yml](../.github/workflows/release.yml). This file states the quality rules it must keep.

## Rules

- **Native, tag-triggered**: a release starts only when a `vX.Y.Z` tag is created on a commit on `main` by the owner's account through AutoController. Pushes to `main` run checks only and never deploy.
- **SemVer**: tags are stable `vX.Y.Z` versions. Prerelease and build-metadata tags are not accepted by the workflow.
- **Immutable tags and releases**: a tag is never moved, and a published release is never overwritten. Recovery reruns the workflow on the original tag (see [docs/releases.md](../docs/releases.md)). Immutable releases are not enabled in repository settings (owner setting).
- **Artifacts**: the archive `veselytomas-<tag>.tar.gz` is the release asset. Releases made by the workflow that writes checksums also publish `SHA256SUMS`; earlier releases (`v1.0.1` to `v1.1.1`) have only the archive. The archive is built from the tested `dist/`, and the production upload uses the same archive.
- **Checksums and provenance**: for releases made by that workflow, `SHA256SUMS` is checked before attestation and deployment, and the build provenance attestation is verified by `release.yml` before deployment. Anyone can verify these with the commands in [docs/releases.md](../docs/releases.md#verify-a-release).
- **Verified production**: deployment is complete only when the Cloudflare Pages API reports the tagged commit as the production deployment and the live homepage matches the archived `dist/index.html`. The GitHub Release is published only after that check.
- **Release notes**: the annotated tag message starts with `# <tag>` and has at least one `## <title>` section with a non-blank title. Section names are free because the notes are generated outside this repository. `release.yml` checks this with [check-release-notes.sh](../.github/scripts/check-release-notes.sh), which is covered by `tests/release-notes.mjs`. The workflow uses this text as the GitHub Release body.
- **Rollback and recovery**: rollback uses the Cloudflare Pages deployment history; see the failure and rollback section in [docs/releases.md](../docs/releases.md). Source fixes go through a PR and a new release.
- **Authorization**: AutoController coordinates releases, and the owner approves feature releases as described in [docs/releases.md](../docs/releases.md). Automation must not publish releases or deploy outside that path.
