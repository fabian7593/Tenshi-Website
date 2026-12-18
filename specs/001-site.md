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
| Docs source | Copied at build time from `docs/en` of Tenshi-Backend (`release/2.1.0`) and Tenshi-Frontend (`main`) by `scripts/sync-docs.mjs`; `docs/es` comes with the Spanish site | One source of truth: the site never keeps a copy that can drift |
| Versions | 2.1 is the first published version; nothing older is shown | 2.1 is the first version of the current Tenshi, with no upgrade path from older ones |
| Languages | English is the master; Spanish is a mirror at `/es` | The same rule as the code repositories |
| Themes | Dark and light, chosen by the visitor and remembered; dark by default | Both themes of the app are part of the brand |
| Brand | The tokens of Tenshi Frontend (`specs/040-design-system.md`); Inter, Unbounded and JetBrains Mono | The site and the app must look like one product |
| Logo | The diamond drawn in code, with its blue glow (`src/components/diamond-mark.tsx`) | The same mark as the app, sharp at any size |
| Roadmap | Every phase is listed with its status, finished or not | Visitors know what works today and what comes next |

## Pages

- **Home** (`src/app/(home)/page.tsx`, texts in `src/components/home/content.ts`): hero with the rising rain, the
  init command with a copy button, the three ways (Command / Prompt / Agent), the tour video, the modules with their
  status, the SaaS shapes, the spec-driven method, the course, the roadmap, the three repositories and "Start in
  three commands". The three ways show only skills that are public; `tenshi-advisor` is marked as phase 3.
- **Docs**: a Tenshi section (welcome, roadmap, videos) and two tabs, Backend and Frontend, with the copied guides.
  Search (Ctrl K), copy as Markdown, open in Claude and edit on GitHub on every page; "edit" opens the source file in
  its own repository. The Command / Prompt / Agent tabs are available to every page (`<Tabs>`).
- **Learn** (`/learn`, lessons in `src/lib/lessons.ts`): ten lessons, each with its video, the guides to read, two
  real tests to study and what you can explain afterwards. The progress is saved in the browser (no account) and
  `?lesson=3` opens a lesson.
- **Roadmap** (`/docs/roadmap`) and **Videos** (`/docs/videos`).

## How the docs are copied

`npm run dev` and `npm run build` run `scripts/sync-docs.mjs` first. It makes a sparse, shallow clone of each code
repository in `.repos/` (only `docs/`), and writes `content/docs/backend` and `content/docs/frontend`:

- the first `# Title` becomes the page title, the first short paragraph its description, and `editUrl` points to
  the source file on GitHub;
- links between guides stay relative; links to code or files outside `docs/` open on GitHub; images use the raw file;
- the folders become the sidebar groups, in the order of the repository's README.

`TENSHI_BACKEND_REF` and `TENSHI_FRONTEND_REF` choose another branch or tag; `TENSHI_BACKEND_DIR` and
`TENSHI_FRONTEND_DIR` read a local checkout instead of cloning. The copied folders are not committed.

A code block in a language the highlighter does not know is shown as plain text, so a guide never breaks the build.

## The hero rain

Words rise from the bottom to the top, in three depths: far (small, dim, slow), middle and near (larger, brighter,
faster). It is a texture behind the title, so it stays subtle, and a radial mask dims it behind the text.

- **The words** are the real names of what Tenshi already does, from `src/components/home/product-terms.ts` (JWT,
  RBAC, RAG, embeddings, MCP, webhooks, Stripe, TypeORM...). Each term must exist in the code or the docs of the
  released version: the rain never promises a feature that does not exist. Some columns start with 天使.
- **Order:** the words come from a shuffled deck, so none repeats until all have been shown; the columns sit on an
  even grid per depth.
- **Smooth motion:** every letter is drawn once into an image shared by all the columns, and each frame only moves
  those images. It must hold 60 frames per second on a normal laptop.
- **Alternative:** `variant="angel"` shows "angel" in more than 90 languages (`angel-words.ts`). It was set aside
  because it says nothing about the product and could suggest that Tenshi comes in that many languages.
- It follows the theme and stops moving when the visitor asks for reduced motion.

## Out of scope for now

- A GitHub organization: the repositories stay under the owner's account.
- The Spanish site (`/es`) with the `docs/es` guides: it needs Fumadocs i18n and the Spanish texts of the home page
  and the course.
- A version selector: 2.1 is the only version.
- "Ask AI" and "Was this useful?": both need a server or a paid API, and the site is static.
- The videos: every video spot is a placeholder until the video is recorded.

## Links between the repositories

This site links both code repositories. Tenshi-Backend and Tenshi-Frontend link each other but never name this
site, so their docs stay about the code.
- Comments, accounts or a forum on the site.
