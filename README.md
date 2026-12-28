# veselytomas.com

My personal site about infrastructure engineering and the open-source software I build. It introduces AutoController, Tendo, CallHarbor and Proxmox VE Exporter.

Astro generates static HTML, CSS and local assets. The site ships no client-side application code, analytics or third-party requests. The only script is JSON-LD for search engines.

## Local development

Use the Node.js LTS version in [`.node-version`](.node-version) and its bundled npm. With [mise](https://mise.jdx.dev/), `mise install` provides that version.

```sh
mise install
npm ci
npm run dev
```

Open [localhost:4321](http://localhost:4321). Run `npm run build` for `dist/` and `npm run preview` to serve the build.

## Maintenance

- [Contributing](CONTRIBUTING.md) covers verification, content and languages.
- [Releases](docs/releases.md) covers Cloudflare Pages, AutoController and recovery. A push to `main` only runs checks.
- [Security](SECURITY.md) explains how to report a problem.
- [Project contracts](.agents/CHARTER.md) define scope, architecture, guardrails and quality standards. [AGENTS.md](AGENTS.md) is the entry point.

## Reuse

The [MIT license](LICENSE) covers the software. Personal copy, identity and artwork are reserved. The [Geist font](public/geist-license.txt) and [GitHub mark](public/octicons-license.txt) retain their own licenses.
