# Definition of done

The unit of work is the issue that authorizes the change, as [GUARDRAILS.md](GUARDRAILS.md#authorization) requires. A version- or digest-only Renovate pull request without an issue is its own unit of work, and its description and checks stand in for the issue's acceptance criteria and scope. A change is done when its acceptance criteria are met and the evidence below exists.

## Acceptance

- Every acceptance criterion in the issue is met, or the PR says which one is not and why.
- The change stays inside the issue's scope. Anything else is a separate issue.
- Product, security and engineering contract changes are in an owner-authorized issue (see [GUARDRAILS.md](GUARDRAILS.md)).

## Evidence, proportionate to risk

- **Every PR**: the commands in [TEST_STRATEGY.md](TEST_STRATEGY.md) that cover the change, with their results written in the PR's Verification section.
- **Content and copy**: `mise run check`, plus the viewport and keyboard checks in [CONTRIBUTING.md](../CONTRIBUTING.md) for visible changes.
- **Build, metadata, routing, headers or dependencies**: `mise run verify` on the PR head.
- **Release, workflow or security changes**: the same plus an explanation of the risk and rollback in the PR. Workflow changes must keep the existing gates and permissions.
- **Bug fixes**: where the bug is observable in the built site or the scripts, behavioral regression coverage of the reported failure, judged against the acceptance criteria (see [TEST_STRATEGY.md](TEST_STRATEGY.md)).
- **Docs and compatibility**: updated links and documents, and the compatibility notes in [PRODUCT_SCOPE.md](PRODUCT_SCOPE.md) and [ARCHITECTURE.md](ARCHITECTURE.md) when behaviour or interfaces change.

## Review and merge

- An independent reviewer checks the change before merge. The author does not approve their own PR.
- The PR's `required` check passes on the PR head, and `required` passes on the merged `main` commit.
- Do not merge with failing, skipped or missing checks. Do not change repository settings to merge faster.

## Releases

A merged change reaches visitors only through a release (see [RELEASE_QUALITY.md](RELEASE_QUALITY.md)). Done for a release-bound change means the release is verified against production as described in [docs/releases.md](../docs/releases.md).
