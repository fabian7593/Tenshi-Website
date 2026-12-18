# 001 - The Tenshi website

The product and documentation site of Tenshi. It is part of phase 5 (launch) of the roadmap.

## Goals

1. Explain what Tenshi is in one screen, with visual impact, to a developer who has never heard of it.
2. Publish exact, versioned docs for both code repositories, in English with a Spanish mirror.
3. Teach: a 10-minute tour, a 10-lesson course and the build-and-sell series (see `docs/en/VIDEO-GUIDE.md`).
4. Serve agents as well as people: `llms.txt`, `llms-full.txt` and every page as Markdown.

## Decisions

| Topic | Decision | Why |
| --- | --- | --- |
| Stack | Next.js + Fumadocs, static export | Docs, search, `llms.txt` and "copy as Markdown" are built in; the same stack as Tenshi Frontend |
| Hosting | Cloudflare Pages or GitHub Pages; no domain needed to start | Free for static sites; buy a domain before the first video is published |
| Repository | Its own repository, `Tenshi-Website` | The site has its own release rhythm; the code repositories stay clean |
| Docs source | Read at build time from `docs/en` and `docs/es` of Tenshi-Backend and Tenshi-Frontend | One source of truth: the site never keeps a copy that can drift |
| Versions | 2.1 is the first published version; nothing older is shown | 2.1 is the first version of the current Tenshi, with no upgrade path from older ones |
| Languages | English is the master; Spanish is a mirror at `/es` | The same rule as the code repositories |
| Themes | Dark and light, chosen by the visitor and remembered; dark by default | Both themes of the app are part of the brand |
| Brand | The tokens of Tenshi Frontend (`specs/040-design-system.md`); Inter, Unbounded and JetBrains Mono | The site and the app must look like one product |
| Logo | The diamond drawn in code, with its blue glow (`src/components/diamond-mark.tsx`) | The same mark as the app, sharp at any size |
| Roadmap | Every phase is listed with its status, finished or not | Visitors know what works today and what comes next |

## Pages

- **Home**: hero with the rising rain, the three ways (Command / Prompt / Agent), the tour video, the modules with
  their status, the SaaS shapes, the spec-driven method, the course, the roadmap, the three repositories.
- **Docs**: sidebar with a Backend / Frontend switch, version and language selectors, search (Ctrl K), and on every
  page: copy as Markdown, open in Claude, edit on GitHub, the video card when there is one, the Command / Prompt /
  Agent tabs, "Which one do I choose?" tables and "Was this useful?".
- **Learn**: the course with progress saved in the browser, no account needed.
- **Roadmap** and **Changelog**.

## The hero rain

Kanji with positive meanings (love, angel, victory, perseverance, fighting spirit, hope, courage, dream, light,
strength and others), half-width katakana and, now and then, `777`, rising from the bottom to the top in three depths:
far (small, dim, slow), middle and near (large, bright, fast). Each column has a bright head and a fading trail, and
its symbols change as it moves. A radial mask dims the rain behind the title. It is drawn on a canvas, follows the
theme, and stops moving when the visitor asks for reduced motion.

## Out of scope for now

- A GitHub organization: the repositories stay under the owner's account.

## Links between the repositories

This site links both code repositories. Tenshi-Backend and Tenshi-Frontend link each other but never name this
site, so their docs stay about the code.
- Comments, accounts or a forum on the site.
