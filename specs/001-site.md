# 001 - The Tenshi website

The product and documentation site of Tenshi. It is part of phase 5 (launch) of the roadmap.

## Goals

1. Explain what Tenshi is in one screen, with visual impact, to a developer who has never heard of it.
2. Publish exact, versioned docs for both code repositories, in English with a Spanish mirror.
3. Teach: a 6-minute tour, a 10-lesson course with a special one on security and the build-and-sell series (see `docs/en/VIDEO-GUIDE.md`).
4. Serve agents as well as people: `llms.txt`, `llms-full.txt` and every page as Markdown.

## Decisions

| Topic | Decision | Why |
| --- | --- | --- |
| Stack | Next.js + Fumadocs, static export | Docs, search, `llms.txt` and "copy as Markdown" are built in; the same stack as Tenshi Frontend |
| Hosting | GitHub Pages at https://fabian7593.github.io/Tenshi-Website/, built by `.github/workflows/pages.yml` on every push to `main`, by hand and once a day; the base path `/Tenshi-Website` comes from `PAGES_BASE_PATH`, so a local build stays at `/` | Free for static sites, and the daily build keeps the copied guides fresh; buy a domain before the first video is published |
| Repository | Its own repository, `Tenshi-Website` | The site has its own release rhythm; the code repositories stay clean |
| Docs source | Copied at build time from `docs/en` and `docs/es` of Tenshi-Backend (`main`) and Tenshi-Frontend (`main`) by `scripts/sync-docs.mjs` | One source of truth: the site never keeps a copy that can drift |
| Versions | 2.1 is the first published version; nothing older is shown | 2.1 is the first version of the current Tenshi, with no upgrade path from older ones |
| Languages | English is the master at `/`; Spanish is a mirror at `/es`; an EN · ES switch in the top bar keeps you on the same page | The same rule as the code repositories |
| Themes | Dark and light, chosen by the visitor and remembered; dark by default | Both themes of the app are part of the brand |
| Brand | The tokens of Tenshi Frontend (`specs/040-design-system.md`); Inter, Unbounded and JetBrains Mono | The site and the app must look like one product |
| Logo | The diamond drawn in code, with its blue glow (`src/components/diamond-mark.tsx`) | The same mark as the app, sharp at any size |
| Roadmap | Every phase is listed with its status, finished or not | Visitors know what works today and what comes next |

## Pages

- **Home** (`src/components/home/home-page.tsx`, texts in `src/components/home/content.ts` and `src/lib/dictionary.ts`): hero with the rising rain, the
  two lines that install the plugin, each with its copy button, the three ways (Command / Prompt / Agent), the tour video with its chapters, a player with the list of the videos that teach the most, the modules with their
  status, the SaaS shapes, the spec-driven method, the course, the roadmap, the three repositories and "Start in
  three commands". The three ways show only skills that are public.
- **Docs**: a Tenshi section written here (welcome, your first SaaS, put it on the internet, how do I…?, all the commands,
  frequent questions, videos, roadmap) and two tabs, Backend and Frontend, with the copied guides. The
  `mermaid` blocks of the guides are drawn while the site is built (`src/lib/draw-diagram.ts`), so the visitor downloads no
  script for them and one drawing serves both themes. One that cannot be drawn is a warning of the build, and the page
  shows its code.
  Inside the docs the top links keep only Docs: Learn, Features, SaaS models and Roadmap lead to the home page and
  would take the reader out of the docs (the logo still goes home).
  Search (Ctrl K), copy as Markdown, open in Claude and edit on GitHub on every page; "edit" opens the source file in
  its own repository. The Command / Prompt / Agent tabs are available to every page (`<Tabs>`).
- **Learn** (`/learn`, lessons in `src/lib/lessons.ts`, screen in `src/components/learn/course.tsx`): ten lessons, each with its video, the guides to read, two
  real tests to study and what you can explain afterwards. The progress is saved in the browser (no account) and
  `?lesson=3` opens a lesson.
- **The app** (`/app`, steps in `src/components/app-tour/steps.ts`, screen in `src/components/app-tour/app-tour.tsx`): one story in seventeen
  screens of the real app, from the visitor to the super admin. One app, one brand and the same prices in all of them, in both
  languages: a person signs up, creates the company, the company pays, the team comes in. Each step says who does it (visitor, company, agency or
  platform, with the role), where they click and what they see. The pictures are in `public/app/<en|es>/<name>.webp`, 1600 px
  wide and under 200 KB, always of the app in the language of the page and with invented companies. The numbered dots are drawn
  over the picture, never inside its file. A picture opens larger when it is pressed.
- **Roadmap** (`/docs/roadmap`) and **Videos** (`/docs/videos`).

## Videos

- The videos with a voice play from YouTube, inside the page (`src/components/video-player.tsx`): their full files are more than
  what GitHub Pages takes. `src/lib/youtube.json` has the id of each one in each language; while it is empty, the page says that
  the video is not published yet, or plays the file of the site when there is one.
- `src/lib/videos.json` has the length and the chapters of each video. The still pictures and the captions are in
  `public/videos/`. How the videos are made is in `docs/en/VIDEO-GUIDE.md`.
- A page shows the video of its language. If only the other language exists, it says so and brings the captions. If none
  exists, it says that it is not recorded yet.
- Nothing is downloaded before the visitor presses play, except the still picture, and nothing of YouTube is loaded either.

## Languages

English lives at `/` and Spanish at `/es`, with the same pages: `/es/`, `/es/learn/`, `/es/docs/...`. The site is a
static export with no middleware, so each language has its own route tree and root layout (`src/app/(en)` and
`src/app/(es)/es`); both render the same components with a `lang`.

- **Site texts:** `src/lib/dictionary.ts` (screens), `src/components/home/content.ts` and `src/lib/lessons.ts` (each
  text as `{ en, es }`), and the Fumadocs texts (search, "On this page"...) in `src/components/provider.tsx`.
  TypeScript checks that the Spanish dictionary has every English key.
- **Docs pages:** the Spanish file sits next to the English one with `.es` before the extension (`roadmap.es.mdx`,
  `meta.es.json`). Relative links between pages resolve in the same language. A page with no Spanish file shows the
  English one.
- **The switch:** Fumadocs shows the language select in the top bar because the provider knows both languages; it
  adds or removes `/es` and keeps the page.
- **Search** has one index with both languages and filters by the language of the page.
- **For agents:** `/llms.txt` and `/llms-full.txt` are in English; every page has its Markdown in its own language
  (`/llms.mdx/es/docs/....md`).
- **404:** there is one page for the whole site (`src/app/global-not-found.tsx`), in both languages.

## How the docs are copied

`npm run dev` and `npm run build` run `scripts/sync-docs.mjs` first. It makes a sparse, shallow clone of each code
repository in `.repos/` (only `docs/`), and writes `content/docs/backend` and `content/docs/frontend`, `docs/en` as
`<page>.md` and `docs/es` as `<page>.es.md`:

- the first `# Title` becomes the page title, the first short paragraph its description, and `editUrl` points to
  the source file on GitHub;
- links between guides stay relative; links to code or files outside `docs/` open on GitHub; images use the raw file;
- the folders become the sidebar groups, in the order of the repository's README; the Spanish menu has its own
  separators and folder titles;
- a new guide of a repository shows at the end of its menu, and the script warns, until it gets its place in the
  `REPOS` list.

When a code repository changes, run `npm run build`: the guides update by themselves. The texts written by hand (the
home page, the roadmap and the course) are checked against what changed.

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
- A version selector: 2.1 is the only version.
- "Ask AI" and "Was this useful?": both need a server or a paid API, and the site is static.
- Build and sell, one video per screen, the shorts and the other series of `docs/en/VIDEO-GUIDE.md`.

## Links between the repositories

This site links both code repositories. Tenshi-Backend and Tenshi-Frontend link each other but never name this
site, so their docs stay about the code.
- Comments, accounts or a forum on the site.
