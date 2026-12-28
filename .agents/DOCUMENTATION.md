# Documentation

## Where things are

- [AGENTS.md](../AGENTS.md): entry point and working rules for agents.
- [README.md](../README.md): what the site is, local development and where to find maintenance docs.
- [CONTRIBUTING.md](../CONTRIBUTING.md): verification steps, content and language changes.
- [SECURITY.md](../SECURITY.md): how to report vulnerabilities.
- [docs/releases.md](../docs/releases.md): release operations, verification and rollback.
- `.agents/`: the contracts for charter, scope, architecture, guardrails, security, code quality, tests, documentation, definition of done and release quality. Start with [CHARTER.md](CHARTER.md).
- `.github/`: issue and pull request templates.

## Rules

- Each fact lives in one place. Other documents link to it. Do not copy command blocks, settings or procedures between files.
- Documents describe the repository as it is and the rules that apply now. Do not record ticket history, plans, aspirations or roadmaps in them.
- Every command and path in a document must exist and work in the repository. Check them when you change them.
- Relative links must resolve. Check them when you move or rename a file.
- Keep documents short. Remove sections that restate code or workflow files; link to the file instead.
- Write in English, in plain sentences, and use the owner's names only where the owner has agreed to them.
- Documentation changes are reviewed like code. They pass `npm run format:check` (`mise run check`).
- A change to a contract (`.agents/`, `AGENTS.md`, or a root policy document) needs an owner-authorized issue (see [GUARDRAILS.md](GUARDRAILS.md)).
