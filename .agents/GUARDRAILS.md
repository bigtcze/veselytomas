# Guardrails

These rules apply to every change, whether made by a person or an automated agent.

## Reviewable changes

- Open a focused pull request on a branch from `main`. A manual change starts from an issue. Renovate pull requests need no issue (see [Authorization](#authorization)). The PR template asks for scope, linked issue, verification, risk and known limitations; fill them in.
- Keep each PR to one reviewable concern. Do not mix unrelated refactors, content and tooling.
- Do not merge a PR without review. Do not mark a draft ready on behalf of someone else.

## Protected operations

- No force pushes, history rewriting of pushed commits, branch deletion of `main`, or bypassing `required`, rulesets or environment rules.
- Do not move or overwrite a release tag or a published release (see [RELEASE_QUALITY.md](RELEASE_QUALITY.md)).
- Do not change repository, ruleset, environment or secret settings. These need an explicit owner-authorized issue and are performed by the owner.
- Do not add, rotate or print secrets. Deployment credentials live only in the `production` environment.

## Preserve unrelated work

- Before editing, check `git status` and do not overwrite changes you did not make.
- Keep existing owner requirements in [AGENTS.md](../AGENTS.md), [CONTRIBUTING.md](../CONTRIBUTING.md), [README.md](../README.md), [SECURITY.md](../SECURITY.md) and [docs/releases.md](../docs/releases.md). Do not weaken them.

## Authorization

- Changes to product, security or engineering contracts (the files in this directory, the root policy documents, and the behavior, permissions, gates or steps of the workflows and release procedure) require an explicit owner-authorized issue.
- Product changes (copy, identity, contact details, biographical claims, new pages or languages) require owner approval as described in [CHARTER.md](CHARTER.md).
- Manual dependency, lockfile, pin and tooling changes require an owner-authorized issue.
- Renovate pull requests permitted by [renovate.json](../renovate.json) that only update versions or digests need no separate issue. This includes npm packages and the lockfile, `.node-version`, `mise` and action pins in any workflow (including `release.yml`), the mise version and checksum in `setup-mise`, and the Playwright image digest in `.github/actions/verify/Dockerfile`. They go through the same review and `required` check. A Renovate pull request that changes behavior, permissions, gates, contracts or release steps needs an owner-authorized issue.
- Commit `package-lock.json` with the dependency change that produced it.

## Evidence

- Report only results you observed. Do not claim a check passed unless it ran and passed in the stated environment.
- Name skipped or unavailable checks and the reason. Do not treat a skipped step as a pass.

## Quality gates

- Do not disable, skip or narrow a check to make a change pass. If a check is wrong, change it in an authorized issue and explain the change in the PR.
- Do not lower a dependency or security threshold, add an allowlist entry without an issue, or accept a new high or critical advisory without owner approval.

## Commits

- Commit with `git commit -s`, using the configured operator identity. Never set a sign-off or author for another person.
- Squash and merge commits keep the existing sign-offs of the commits they contain, in order, and add the operator's. Rebase merges keep the commits' own sign-offs and add none. Never add another person's sign-off, and never rewrite pushed history to add one.
- Commit messages and documentation are in English.
