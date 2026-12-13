# Security

Report vulnerabilities privately through [GitHub Security Advisories](https://github.com/bigtcze/veselytomas/security/advisories/new). If private reporting is unavailable, open an issue asking the owner to enable it. Keep vulnerability details, credentials and personal information out of public issues.

Include the affected URL or revision, impact and a minimal reproduction. The current production release and `main` are maintained.

Deployment credentials belong in the GitHub `production` environment. If a token is exposed, revoke it in Cloudflare, review deployment history and replace the secret with a new, account-scoped Pages token. See [release operations](docs/releases.md) for rollback.
