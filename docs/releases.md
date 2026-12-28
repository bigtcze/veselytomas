# Releases and Cloudflare Pages

Pull requests and pushes to `main` run `required.yml`. Only a new stable `vX.Y.Z` tag can start production publication. A Renovate merge follows the same rules as any other merge.

## One-time setup

1. Use Cloudflare Pages Free. In the account hosting the active `veselytomas.com` DNS zone, create a **Direct Upload** project named `veselytomas` with production branch `main`. Do not connect Git. With the locked Wrangler installed locally, the one-time command is `npx wrangler pages project create veselytomas --production-branch main`. This creates the project without uploading the site.
2. In Pages → **Custom domains**, add `veselytomas.com`. Verify DNS and TLS. Leave Web Analytics, Rocket Loader and HTML rewriting disabled. Verification compares the public homepage with the archived HTML.
3. Create a Cloudflare token restricted to that account with only **Account → Cloudflare Pages → Edit**. In GitHub → **Settings → Environments**, create `production` and allow only tags matching `v*.*.*`. Add environment secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`. Keep release approval in AutoController.
4. Enable GitHub Actions and Renovate. Require the `required` check on `main`. Restrict creation of `v*` tags to the owner account used by AutoController and block updates and deletions. A tag from that account is the release authorization boundary. Do not issue release tags with a workflow’s `GITHUB_TOKEN`.
5. Onboard `bigtcze/veselytomas` in AutoController with `main`, `required.yml` and check `required`. Let its repository bootstrap finish. Keep release automation disabled until the project, domain and secrets are ready. Then use these **project release settings** in AutoController.

```json
{
  "enabled": true,
  "strategy": "tag_workflow",
  "workflow": "release.yml",
  "required_assets": ["veselytomas-{tag}.tar.gz"]
}
```

## Publish

AutoController selects a SemVer candidate and checks the exact main commit. For the first feature release, review the coordinator issue. The owner replies with a new comment exactly matching `APPROVE FEATURE RELEASE <tag> <sha>` from the current request. A new commit needs a fresh request. Later maintenance and hotfix releases follow AutoController’s own policy.

AutoController pushes an annotated tag. Its message starts with `# <tag>` and carries the generated Markdown sections, PR references and compare link when there is a previous release. The workflow preserves this message as the GitHub Release body.

The workflow checks main ancestry and successful push CI, repeats verification on the tagged commit, and archives `dist/` as `veselytomas-<tag>.tar.gz`. It writes `SHA256SUMS` for that archive and creates a build provenance attestation before any deployment. The production job checks the checksum and attestation, extracts the archive and uploads the same files through Wrangler. It checks the production commit in the Pages API and the HTML served over HTTPS. Only then does it publish the GitHub Release with the archive and `SHA256SUMS`, and verify the assets. AutoController checks the published release. No second workflow or manual upload is needed.

## Verify a release

Releases made by the workflow that writes `SHA256SUMS` and the attestation publish both. Earlier releases (`v1.0.1` to `v1.1.1`) contain only the archive, and `v1.0.0` has a tag but no GitHub Release, so these steps do not apply to them.

Download the archive and `SHA256SUMS` from the release, then check the checksum and the attestation. Replace `<tag>` with the release tag.

```sh
sha256sum -c SHA256SUMS
gh attestation verify veselytomas-<tag>.tar.gz --repo bigtcze/veselytomas \
  --signer-workflow bigtcze/veselytomas/.github/workflows/release.yml \
  --source-ref refs/tags/<tag>
```

The attestation proves that this archive was built by `release.yml` from the tagged commit. The checksum confirms the file matches what was attested.

## Failure and rollback

A failed job can leave a deployment live, for example if HTTPS verification or GitHub publication fails after upload. Inspect Pages and the failed step first. Correct configuration or a transient error and rerun the failed workflow on the original tag. Check for an incomplete GitHub draft before retrying. Never move a tag or overwrite a published release.

To restore service, open **Workers & Pages → veselytomas → Deployments**, match the last known good release commit and choose **Rollback to this deployment** on that production deployment. Confirm the homepage and project links. Follow up with a fix or revert through a PR and a new release. If the deployment has expired, use the same PR and release process to restore the known good source.

[Direct Upload](https://developers.cloudflare.com/pages/how-to/use-direct-upload-with-continuous-integration/) · [Custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/) · [Rollback](https://developers.cloudflare.com/pages/configuration/rollbacks/)
