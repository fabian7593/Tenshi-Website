# Video guide

**English** · [Español](../es/VIDEO-GUIDE.md)

How the Tenshi videos are planned, recorded and published. The videos do not exist yet: this guide is the plan, made
from what the software already does. Every video comes from a docs page, shows the real app and links back to that
page.

## The rules

1. **The docs come first.** A video explains a page that already exists in `docs/en` of the Backend or the Frontend.
   If the page is wrong, fix the page first, then record.
2. **Only what works today.** Record the real app on the released version. A feature that is still being built is
   shown with its status ("Phase 3, finishing"), never as finished.
3. **Nothing private on screen.** A clean demo database with demo companies and demo users, a browser profile without
   your accounts, no real emails, no keys, no `.env` files, no paths of your computer. Payments run in the sandbox.
4. **One idea per video.** If a video needs two ideas, it is two videos.
5. **English first, Spanish second.** Each video is recorded in English and then in Spanish (or dubbed), with captions
   in both. The titles follow the docs: English is the master, Spanish is the mirror.
6. **Every video says its version.** The first frame and the description say "Tenshi 2.1". When a feature changes,
   its docs page marks the video as "recorded on 2.1" until it is recorded again.

## The series

| Series | Format | Length | When |
| --- | --- | --- | --- |
| 1. The tour | 16:9 | 10 min | When phase 3 is closed |
| 2. The course | 16:9 | 8 to 15 min each, 10 lessons | Now: the backend 2.1 is released |
| 3. Build and sell | 16:9 | 10 to 15 min each, 6 episodes | After phase 3; the last episode after phase 4 |
| 4. The app, screen by screen | 16:9 | 3 to 6 min each | Each screen when its phase is closed |
| 5. Three ways | 16:9 | 2 to 4 min each | Any time, one per skill |
| 6. Shorts | 9:16 | 30 to 60 s | Any time, cut from the other series |
| 7. What's new | 16:9 | 3 to 8 min | With every release, from the changelog |

### 1. The tour: "Tenshi in 10 minutes"

The video on the home page. It answers "what is this and why should I care" for someone who has never heard of
Tenshi.

| Chapter | Time | What you show | Source |
| --- | --- | --- | --- |
| 01 What Tenshi is and what it already does | 0:00 | The module table, then the app signed in | Backend `README.md` |
| 02 The shape of your SaaS | 1:30 | Personal, Team, Agency, Brands, with one example each | Backend `docs/en/SAAS-MODELS.md` |
| 03 Plans, prices and payments | 3:00 | A plans file applied, the plans screen, a sandbox checkout | `docs/en/BUILD-AND-SELL.md`, Frontend `plans-and-prices.md`, `checkout.md` |
| 04 AI with credits, without losing money | 5:00 | The chat on a company file with citations, the credits wallet, the margin rule | Frontend `ai.md`, `credits.md`, `ai-usage.md` |
| 05 Commands, prompts and agents | 7:00 | The same task by command, by `/tenshi-init` and by `tenshi-advisor` | Backend `docs/en/SKILLS.md` |
| 06 Go live | 8:30 | Production config, the health check, where to go next | Backend `docs/en/DEPLOYMENT.md` |

### 2. The course: "From zero to senior in ten lessons"

The Learn page. One lesson per step of the backend learning path (`docs/en/LEARNING-PATH.md`). Each lesson has the
same shape:

1. **The question** (30 s): what this lesson answers, said in one sentence.
2. **The guide** (3 to 6 min): the docs page on screen, with the diagram or table that explains it.
3. **The tests** (3 to 5 min): open the test files of the lesson, run them, read one case aloud.
4. **Then you can explain** (1 min): the sentence the viewer can now say in an interview.

| Lesson | Tests on screen |
| --- | --- |
| 1 Layers and a request from end to end | `AuthAndCrud.e2e.test.ts`, `GenericController.test.ts` |
| 2 Modules and the generator | `ModuleGenerator.e2e.test.ts`, `SpecGenerator.e2e.test.ts` |
| 3 Auth, roles and permissions | `RbacSessions.e2e.test.ts`, `TwoFactor.e2e.test.ts` |
| 4 Transactions and concurrency | `Transactions.test.ts`, `TransactionScope.test.ts` |
| 5 Multi-tenant | `Organizations.e2e.test.ts`, `Tenancy.test.ts` |
| 6 Payments and reconciliation | `Payments.e2e.test.ts`, `BillingPlans.e2e.test.ts` |
| 7 Cache | `Cache.e2e.test.ts`, `Cache.test.ts` |
| 8 Queue and agents | `JobQueue.test.ts`, `AgentRuns.e2e.test.ts` |
| 9 RAG and embeddings | `Rag.e2e.test.ts`, `Embeddings.e2e.test.ts` |
| 10 Guardrails, MCP and evals | `OwaspLlmTop10.test.ts`, `Mcp.e2e.test.ts` |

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
2. **Write the script.** Use the page's own headings as chapters. Short sentences, the words of the docs, one example.
3. **Prepare the demo.** A fresh install with demo data, the app at 1920×1080, the browser zoom at 125 %, the dark
   theme unless the video is about the light one, notifications off.
4. **Record.** Screen and voice apart, so the voice can be fixed without recording again. Record the Spanish version
   with the same script, translated.
5. **Edit.** Cut the waits, zoom where the eye must go, add the chapter titles, captions in English and Spanish.
6. **Check before publishing.** No secrets, no real emails, no paths, no personal accounts; the version on screen is
   the released one; every command shown exists in the docs.
7. **Publish.** Title, description and chapters from the templates below. Then add the video to its docs page.

## Titles and descriptions

- **Title:** `<What you will do> | Tenshi <version>`. Example: "Plans, prices and coupons in one file | Tenshi 2.1".
- **Description:** one sentence on what the video shows, the link to the docs page, the link to the repository, the
  chapters with their times, and the version.
- **Thumbnail:** the dark background, the diamond with its blue glow, at most four words in the display font, one
  word in pink.

## Where each video appears on the site

- **Home:** the tour.
- **Learn:** the course, with the progress of each visitor saved in their browser.
- **Docs pages:** the video card at the top of its page, and the "Command / Prompt / Agent" tabs.
- **Changelog:** the "What's new" video of each release.

A docs page names its video in its front matter (`video:` with the link and the version it was recorded on), so the
site can show "recorded on 2.1" when the page is newer than the video.
