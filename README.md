# Tenshi Website

**Live site: [fabian7593.github.io/Tenshi-Website](https://fabian7593.github.io/Tenshi-Website/)**

**English** · [Español](README.es.md)

The product and documentation site of [Tenshi](https://github.com/fabian7593/Tenshi-Backend), the AI SaaS framework.
It is built with Next.js and Fumadocs and exported as a static site.

> **Status: Tenshi 2.3.0 and its Claude Code plugin are out (phase 5).** The home page, the docs of both code repositories and
> the course are in place, in English (`/`) and Spanish (`/es`). The app is shown step by step in
> pictures, in both languages, and the rest of the videos come next. See the
> [roadmap](content/docs/roadmap.mdx).

## The Tenshi repositories

| Repository | What it is |
| --- | --- |
| [Tenshi-Backend](https://github.com/fabian7593/Tenshi-Backend) | The API: Express, TypeORM and MariaDB, MySQL, PostgreSQL or SQL Server, the modules, the generator and the skills |
| [Tenshi-Frontend](https://github.com/fabian7593/Tenshi-Frontend) | The app: Next.js, React and Tailwind, every screen, in five languages |
| [Tenshi-Website](https://github.com/fabian7593/Tenshi-Website) | This site: the docs of both repositories, the course, the roadmap and the videos |

## Quick start

You need Node.js 22.13 or newer.

```bash
npm ci           # install
npm run dev      # http://localhost:3000
npm run build    # static export in out/
```

`dev` and `build` first copy the guides of both code repositories (`npm run sync-docs`, it needs git and the
network). To read another branch or a local checkout, set `TENSHI_BACKEND_REF`, `TENSHI_FRONTEND_REF`,
`TENSHI_BACKEND_DIR` or `TENSHI_FRONTEND_DIR`; see [the spec](specs/001-site.md#how-the-docs-are-copied).

## Deployment

[`.github/workflows/pages.yml`](.github/workflows/pages.yml) builds the site and publishes it on GitHub Pages on every
push to `main`, when run by hand and once a day, so the copied guides stay fresh. GitHub Pages serves it under
`/Tenshi-Website`: the workflow sets `PAGES_BASE_PATH` and `PAGES_SITE_URL`, and a local build without them stays at `/`.
To try the GitHub Pages build locally:

```bash
PAGES_BASE_PATH=/Tenshi-Website npm run build
```

## Where things are

| Path | What it holds |
| --- | --- |
| `content/docs/` | The pages of this site; `backend/` and `frontend/` are copied at build time and not committed |
| `src/app/` | The routes of each language (`(en)` at `/`, `(es)` at `/es`), search, `llms.txt`, `llms-full.txt` and the Markdown of each page |
| `src/components/` | The diamond, the hero rain, the home sections and the course |
| `src/lib/lessons.ts` | The ten lessons of the course and the special one |
| `src/lib/dictionary.ts` | The texts of the site's screens, in English and Spanish |
| `scripts/sync-docs.mjs` | Copies the guides of the code repositories |
| `specs/` | What the site must do and why |
| `docs/en/`, `docs/es/` | Guides about the site itself, such as the [video guide](docs/en/VIDEO-GUIDE.md) |
| `design/prototype/` | The reference markup of the proposed visual direction |

## Rules

- English is the master; every page has a Spanish mirror.
- The docs start at version 2.1. Nothing older is published.
- No secrets, personal data or local paths in any file.

## License

[Apache-2.0](LICENSE).
