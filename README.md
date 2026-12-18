# Tenshi Website

**English** · [Español](README.es.md)

The product and documentation site of [Tenshi](https://github.com/fabian7593/Tenshi-Backend), the AI SaaS framework.
It is built with Next.js and Fumadocs and exported as a static site.

> **Status: phase 5 started.** The brand, the hero and the first pages are in place. The docs of both code
> repositories will be read from their `docs/` folders at build time. See the [roadmap](content/docs/roadmap.mdx).

## The Tenshi repositories

| Repository | What it is |
| --- | --- |
| [Tenshi-Backend](https://github.com/fabian7593/Tenshi-Backend) | The API: Express, TypeORM and MariaDB or MySQL, the modules, the generator and the skills |
| [Tenshi-Frontend](https://github.com/fabian7593/Tenshi-Frontend) | The app: Next.js, React and Tailwind, every screen, in five languages |
| [Tenshi-Website](https://github.com/fabian7593/Tenshi-Website) | This site: the docs of both repositories, the course, the roadmap and the videos |

## Quick start

You need Node.js 22.13 or newer.

```bash
npm ci           # install
npm run dev      # http://localhost:3000
npm run build    # static export in out/
```

## Where things are

| Path | What it holds |
| --- | --- |
| `content/docs/` | The pages of this site (the docs of the code repositories are not copied here) |
| `src/app/` | The routes: home, docs, search, `llms.txt`, `llms-full.txt` and the Markdown of each page |
| `src/components/` | The diamond, the hero rain and the page components |
| `specs/` | What the site must do and why |
| `docs/en/`, `docs/es/` | Guides about the site itself, such as the [video guide](docs/en/VIDEO-GUIDE.md) |
| `design/prototype/` | The reference markup of the proposed visual direction |

## Rules

- English is the master; every page has a Spanish mirror.
- The docs start at version 2.1. Nothing older is published.
- No secrets, personal data or local paths in any file.

## License

[Apache-2.0](LICENSE).
