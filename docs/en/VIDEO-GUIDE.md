# Video guide

**English** · [Español](../es/VIDEO-GUIDE.md)

How the Tenshi videos are planned, made and published. The tour, a SaaS from zero, the course, the special lesson and the
clips of the home page exist, in English and Spanish. The other series are the plan. Every video comes from a docs page,
shows the real app and links back to that page.

## The rules

1. **The docs come first.** A video explains a page that already exists in `docs/en` of the Backend or the Frontend.
   If the page is wrong, fix the page first, then record.
2. **Only what works today.** Record the real app on the released version. A feature that is still being built is
   shown with its status ("Phase 3, finishing"), never as finished.
3. **Nothing private on screen.** A clean demo database with demo companies and demo users, a browser profile without
   your accounts, no real emails, no keys, no `.env` files, no paths of your computer. Payments run in the sandbox.
4. **One idea per video.** If a video needs two ideas, it is two videos.
5. **The same film in both languages.** The words, the texts drawn on screen and the pictures of the app are in the
   language of the voice, with captions in both. The titles follow the docs: English is the master, Spanish is the mirror.
6. **The version goes in the description, never in the picture.** A number on the screen makes a video look old with the
   next release, also when nothing it shows has changed. When something it shows does change, its docs page marks the
   video as "recorded on 2.1" until it is recorded again.

## The series

| Series | Format | Length | Status |
| --- | --- | --- | --- |
| 1. The tour | 16:9 | 6 min | Made |
| The clips of the home page | 16:9, without sound | 10 to 30 s each, 8 clips | Made |
| 2. The course | 16:9 | 2 to 4 min each, 10 lessons | Made |
| The special lesson: security | 16:9 | 5 min | Made |
| Create a SaaS, from start to finish | 16:9 | 4 min | Made |
| The architecture | 16:9 | 5 min | Made, not published: it waits for PostgreSQL and SQL Server |
| 3. Build and sell | 16:9 | 10 to 15 min each, 6 episodes | Planned |
| 4. The app, screen by screen | 16:9 | 3 to 6 min each | Planned |
| 5. Three ways | 16:9 | 2 to 4 min each | Planned, one per skill |
| 6. Shorts | 9:16 | 30 to 60 s | Planned, cut from the other series |
| 7. What's new | 16:9 | 3 to 8 min | Planned, with every release, from the changelog |

### 1. The tour: "Tenshi in 6 minutes"

The video on the home page. It answers "what is this and why should I care" for someone who has never heard of
Tenshi.

The times are the ones of the English voice. The exact ones of both are in `src/lib/videos.json`.

| Chapter | Time | What you show | Source |
| --- | --- | --- | --- |
| 01 What Tenshi is | 0:00 | Everything a SaaS needs around the idea, and what is already made | Backend `README.md` |
| 02 The real app | 0:32 | A company, its team and its roles; then your side, the platform; languages and brand | Frontend `README.md` |
| 03 Who your customer is, and who pays | 1:18 | One company, or an agency with its customers, and where the money goes | Backend `docs/en/SAAS-MODELS.md` |
| 04 Money | 2:01 | The plans, what the AI may cost with an example in numbers, a sandbox payment, the ways to be paid, the metrics | Frontend `plans-and-prices.md`, `checkout.md`; Backend `docs/en/BUILD-AND-SELL.md` |
| 05 AI without surprise bills | 3:40 | The chat on a company file with its source, the credits, the provider you choose, an agent that asks first | Frontend `ai.md`, `credits.md`, `ai-usage.md` |
| 06 Your turn | 4:45 | The plugin, a landing page, a module with one command | Backend `docs/en/SKILLS.md` |
| 07 Online | 5:35 | The checks before going live, and where to go next | Backend `docs/en/DEPLOYMENT.md` |

### 2. The course: "From zero to senior in ten lessons"

The Learn page. One lesson per step of the backend learning path (`docs/en/LEARNING-PATH.md`). Each lesson has the
same shape:

1. **The question:** a story of one minute of a real day, and what it leaves open.
2. **The drawing:** the idea of the guide, one piece at a time.
3. **The code:** the lines of Tenshi that do it, with their technical names.
4. **The test:** one case of a real test file and its real run.
5. **Your turn, and then you can explain:** the command to run it, and what the viewer can now say in an interview.

A lesson is short on purpose: it opens the subject, and the guide and the tests of the page do the rest.

| Lesson | Test on screen |
| --- | --- |
| 1 Layers and a request from end to end | `test/e2e/AuthAndCrud.e2e.test.ts` |
| 2 Modules and the generator | `test/e2e/ModuleGenerator.e2e.test.ts` |
| 3 Auth, roles and permissions | `test/e2e/RbacSessions.e2e.test.ts` |
| 4 Transactions and concurrency | `test/integration/Transactions.test.ts` |
| 5 Multi-tenant | `test/e2e/Organizations.e2e.test.ts` |
| 6 Payments and reconciliation | `test/e2e/Payments.e2e.test.ts` |
| 7 Cache | `test/unit/Cache.test.ts` |
| 8 Queue and agents | `test/integration/JobQueue.test.ts` |
| 9 RAG and embeddings | `test/e2e/Rag.e2e.test.ts` |
| 10 Guardrails, MCP and evals | `test/unit/OwaspLlmTop10.test.ts` |

### The special lesson: "Ten attacks on a real app"

All the security in one lesson. Huellas, an example SaaS for veterinary clinics, receives ten attacks, one after another,
and the video shows what answers each one: the middleware, the rate limit, the locked account, the sessions, the roles, the
company of each query, SQL, CORS, the AI and the payments. Then, what changes with several servers, the audit and the logs,
going live, and what is up to whoever runs it. The answers on screen are the ones the app gave. It follows
`docs/en/SECURITY.md` of the Backend.

### Create a SaaS, from start to finish

The same Huellas, from an empty folder to its first customer: the decision, the project, the data, the screens, the brand,
the plans, the landing page and, six months later, the AI.

### 3. Build and sell: one SaaS from zero to the first sale

A story with one example from start to end: an app sold to bakeries. Each bakery pays every month, its team signs in,
and the AI answers from its own files. It follows `docs/en/BUILD-AND-SELL.md`.

| Episode | What happens | Skill |
| --- | --- | --- |
| 1 The idea and the shape | Team: one account, many bakeries | `tenshi-saas-shape` |
| 2 Plans and prices | Plans by seats, a free trial, a coupon | `tenshi-billing-setup`, `npm run tenshi plans -- apply` |
| 3 Payments in the sandbox | A test checkout, a renewal, a refund, no double charge | `tenshi-payments-setup` |
| 4 AI with credits | The chat on the bakery's files, packs and rates, the margin rule | `tenshi-ai-setup` |
| 5 Your own feature | A spec, the generator, the tests | `tenshi-feature`, `tenshi-module` |
| 6 Go live | Production config, checks and the first real customer | `tenshi-verify` (after phase 4) |

### 4. The app, screen by screen

Short videos of the Frontend, one per docs page: sign-in with 2FA, the account, users and roles, the templates
(`neon`, `halo`, `ink`), companies and agencies with their brand, plans and prices, checkout, subscriptions, credits,
notices, business metrics, the AI chat with sources, prompts, AI usage, reports and schedules, and languages. Each one
shows the screen in the dark and the light theme, on desktop and on a phone, and ends on its docs page.

### 5. Three ways

One video per skill, with the same task done three times: the command, the prompt in Claude Code and the agent. These
are the videos embedded in the "Command / Prompt / Agent" tabs of the docs.

### 6. Shorts

Vertical, 30 to 60 seconds, one surprising fact each, cut from the longer videos. Ideas:

- The AI that never invents your prices.
- Nobody can manage a role at or above their own.
- A tenant's data never leaks to another company: the check fails closed.
- No double charges, even when the payment provider calls twice.
- Your docs, ready for agents: `llms.txt` and every page as Markdown.
- One file to turn modules on and off: `tenshi-config.json`.

### 7. What's new

One video per release, made from the changelog: what changed, what to do when you upgrade (`tenshi-upgrade`), and a
demo of the biggest change.

## How each video is made

1. **Pick the page.** Name the docs page and the version. Read it from top to bottom.
2. **Write the words**, in both languages. Short sentences, one example with a name, and the technical word next to the
   simple one. Read them aloud before going on.
3. **Prepare the demo.** The app of the released version, with a complete demo world for each language: companies, people,
   plans, payments and weeks of use, with emails that end in `.example` or in `example.com`.
4. **The voice.** Yours, or the one of a service, never a copy of a real person without their permission. Listen to it whole
   and check it against the script. The time of each word drives everything that comes next. If a machine made it, the
   description says so.
5. **The pictures of the app.** From the real app, at twice the size, so the text stays sharp. Before keeping one, read it: a
   test word, an id, a token, an email of somebody or an error means doing it again.
6. **The film.** Each piece enters when its word is said and stays while it is talked about. The screens of the product go
   from the front, whole and still; the camera moves only between scenes. Lists stay on screen all together.
7. **Every fact is real.** Each command, answer and number on screen comes from running it.
8. **Look at it.** Watch every scene, listen to it, read the captions. No flashes, nothing covered, nothing cut.
9. **Export** at 1440p and 60 pictures a second for YouTube, at -14 LUFS, with captions and a cover.

The clips of the home page are recordings of the app without sound, at most 3 MB each.

## Titles and descriptions

- **Title:** `<What you will do> | Tenshi <version>`. Example: "Plans, prices and coupons in one file | Tenshi 2.2".
- **Description:** one sentence on what the video shows, the link to the docs page, the link to the repository, the
  chapters with their times, and the version.
- **Thumbnail:** the dark background, the diamond with its blue glow, at most four words in the display font, one
  word in pink.

## Where each video lives

The videos play from YouTube, inside this site: a static site has a limit of size, and YouTube gives each visitor the quality
that their connection can take. Nothing of YouTube is loaded before the visitor presses play. To publish one, upload it and
paste its id (the text after `watch?v=`) in `src/lib/youtube.json`. The clips are files of the site.

## Where each video appears on the site

- **Home:** the tour, with its chapters, and the eight clips of real screens.
- **Learn:** the course and the special lesson, with the progress of each visitor saved in their browser.
- **Docs, Videos:** Create a SaaS.
- **Docs pages:** the video card at the top of its page, and the "Command / Prompt / Agent" tabs.
- **Changelog:** the "What's new" video of each release.

A docs page names its video in its front matter (`video:` with the link and the version it was recorded on), so the
site can show "recorded on 2.1" when the page is newer than the video.
