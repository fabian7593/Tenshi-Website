import Link from 'next/link';
import type { ReactNode } from 'react';
import { DiamondMark } from '@/components/diamond-mark';
import { CopyCommand } from '@/components/home/copy-command';
import { MatrixRain } from '@/components/home/matrix-rain';
import {
  MODULES,
  PHASE_LABEL,
  PHASES,
  SHAPES,
  SPEC_STEPS,
  TOUR_CHAPTERS,
  type ModuleStatus,
  type PhaseState,
} from '@/components/home/content';
import { ThreeWaysDemo } from '@/components/home/three-ways-demo';
import { VideoPlaceholder } from '@/components/video-placeholder';
import { LESSONS } from '@/lib/lessons';
import { currentVersion, repos } from '@/lib/shared';

const GET_STARTED = '/docs/backend/getting-started';

const REPOS = [
  { name: 'Tenshi-Backend', title: 'The API', text: 'Express, TypeORM and MariaDB or MySQL. Your code lives in src/, the framework in tenshi/.', url: repos.backend },
  { name: 'Tenshi-Frontend', title: 'The app', text: 'Next.js, React and Tailwind: sign-in, companies, plans, chat and every screen, in five languages.', url: repos.frontend },
  { name: 'Tenshi-Website', title: 'This site', text: 'The docs of both repos, the course and the roadmap. Docs for agents too: llms.txt and every page as Markdown.', url: repos.website },
];

const STATUS_COLOR: Record<ModuleStatus, string> = {
  ready: 'text-[var(--tenshi-ok)]',
  building: 'text-fd-primary',
  later: 'text-fd-muted-foreground',
};

const PHASE_COLOR: Record<PhaseState, string> = {
  done: 'var(--tenshi-ok)',
  now: 'var(--color-fd-primary)',
  started: 'var(--tenshi-pink)',
  next: 'var(--color-fd-muted-foreground)',
};

function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="mb-2 text-[13px] font-bold tracking-[.12em] text-[var(--tenshi-pink)]">{children}</p>;
}

function Title({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <h2 className={`font-display text-[26px] font-semibold leading-tight md:text-[32px] ${className}`}>{children}</h2>;
}

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col">
      <section className="tenshi-dots relative overflow-hidden border-b border-fd-border">
        <MatrixRain className="pointer-events-none absolute inset-0 h-full w-full [mask-image:radial-gradient(ellipse_42%_48%_at_50%_50%,rgb(0_0_0/.14)_60%,#000_100%)]" />
        <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-5 px-6 pb-16 pt-16 text-center">
          <DiamondMark size={176} glow="strong" />
          <div className="flex flex-col items-center">
            <span className="font-display text-[44px] font-extrabold tracking-[.1em]">TENSHI</span>
            <span className="text-xl tracking-[.3em] text-fd-muted-foreground">天使</span>
          </div>
          <h1 className="font-display text-4xl font-semibold leading-tight md:text-5xl">
            The AI SaaS framework<span className="text-[var(--tenshi-pink)]">.</span>
          </h1>
          <p className="max-w-2xl text-lg text-fd-muted-foreground">
            Login, roles, companies, plans, payments and AI with credits are already made, as modules you turn on or
            off. You write only what makes your product different.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href={GET_STARTED} className="tenshi-btn rounded-xl bg-fd-primary px-6 py-3.5 font-bold text-fd-primary-foreground">
              Get started
            </Link>
            <a href="#tour" className="tenshi-btn flex items-center gap-2.5 rounded-xl border border-fd-border bg-fd-card px-6 py-3.5 font-semibold">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M7 4v16l13-8z" />
              </svg>
              The 10-minute tour
            </a>
          </div>
          <CopyCommand command="npm run tenshi init" />
          <p className="flex flex-wrap justify-center gap-2 text-[13px] font-semibold text-fd-muted-foreground">
            <span>Open source · Apache-2.0</span>
            <span aria-hidden="true">·</span>
            <span>TypeScript · Next.js</span>
            <span aria-hidden="true">·</span>
            <span>Backend {currentVersion} · phase 3 finishing</span>
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1100px] px-6 py-[72px]">
        <div className="mb-7 text-center">
          <Eyebrow>ONE TASK, THREE WAYS</Eyebrow>
          <Title>Run a command, write a prompt, or let an agent do it</Title>
          <p className="mx-auto mt-2.5 max-w-[680px] text-fd-muted-foreground">
            Most tasks have a command, a Claude Code skill that asks you what it needs, and soon an agent that plans the
            steps for you. Use the one that fits you.
          </p>
        </div>
        <ThreeWaysDemo />
      </section>

      <section id="tour" className="scroll-mt-16 border-y border-fd-border bg-fd-card">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-10 px-6 py-[72px]">
          <VideoPlaceholder caption="Tenshi in 10 minutes · coming soon on YouTube" className="min-w-0 flex-[999_1_560px]" />
          <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-3.5">
            <Eyebrow>THE TOUR</Eyebrow>
            <Title className="-mt-2">All of Tenshi in one video</Title>
            <ol className="mt-1 flex flex-col gap-1.5">
              {TOUR_CHAPTERS.map((chapter, i) => (
                <li key={chapter} className="flex items-baseline gap-3 rounded-[10px] border border-fd-border bg-fd-background px-3 py-2.5">
                  <span className="font-mono text-[13px] text-fd-primary">{String(i + 1).padStart(2, '0')}</span>
                  <span className="font-semibold">{chapter}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="modules" className="mx-auto w-full max-w-[1200px] scroll-mt-16 px-6 py-20">
        <Eyebrow>BATTERIES INCLUDED</Eyebrow>
        <Title>Everything a SaaS needs. Already made.</Title>
        <p className="mb-8 mt-2.5 max-w-[680px] text-fd-muted-foreground">
          Each part is a module you turn on or off in tenshi-config.json. Every card says whether its screens are ready
          or still being built.
        </p>
        <div className="grid gap-3.5 [grid-template-columns:repeat(auto-fit,minmax(250px,1fr))]">
          {MODULES.map((m) => (
            <div key={m.key} className="tenshi-lift flex flex-col gap-2 rounded-[14px] border border-fd-border bg-fd-card p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-md bg-fd-secondary px-2 py-0.5 font-mono text-xs text-fd-primary">{m.key}</span>
                <span className={`text-[11.5px] font-bold ${STATUS_COLOR[m.status]}`}>{m.label}</span>
              </div>
              <span className="text-[17px] font-bold">{m.title}</span>
              <span className="text-[14.5px] text-fd-muted-foreground">{m.text}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="shapes" className="scroll-mt-16 border-y border-fd-border bg-fd-card">
        <div className="mx-auto max-w-[1200px] px-6 py-20">
          <Eyebrow>SAAS MODELS</Eyebrow>
          <Title className="mb-8">Pick the shape of your SaaS. Change it later.</Title>
          <div className="grid gap-3.5 [grid-template-columns:repeat(auto-fit,minmax(250px,1fr))]">
            {SHAPES.map((s) => (
              <div key={s.title} className="tenshi-lift flex flex-col gap-2.5 rounded-[14px] border border-fd-border bg-fd-background p-6">
                <span className="font-display text-lg font-semibold">{s.title}</span>
                <span className="text-[14.5px] text-fd-muted-foreground">{s.text}</span>
                <span className="mt-auto text-[13px] font-semibold text-fd-primary">{s.who}</span>
              </div>
            ))}
          </div>
          <Link href="/docs/backend/product-shapes" className="mt-6 inline-block font-semibold text-fd-primary">
            Which one do I choose? →
          </Link>
        </div>
      </section>

      <section className="mx-auto flex w-full max-w-[1200px] flex-wrap items-start gap-10 px-6 py-20">
        <div className="min-w-0 flex-[1_1_360px]">
          <Eyebrow>SPEC-DRIVEN</Eyebrow>
          <Title>Built spec first, documented to the last detail</Title>
          <p className="mt-3 text-fd-muted-foreground">
            Every feature of Tenshi starts as a spec and ends with tests and docs in English and Spanish. The same
            method works for your own features.
          </p>
        </div>
        <div className="grid min-w-0 flex-[999_1_560px] gap-2.5 [grid-template-columns:repeat(auto-fit,minmax(110px,1fr))]">
          {SPEC_STEPS.map((s) => (
            <div key={s.n} className="rounded-xl border border-fd-border bg-fd-card p-4">
              <div className="font-mono text-xs text-fd-primary">{s.n}</div>
              <div className="mt-1 font-bold">{s.t}</div>
              <div className="mt-0.5 text-[13px] text-fd-muted-foreground">{s.d}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-fd-border bg-fd-card">
        <div className="mx-auto max-w-[1200px] px-6 py-20">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow>LEARN</Eyebrow>
              <Title>From zero to senior in ten lessons</Title>
              <p className="mt-2.5 max-w-[640px] text-fd-muted-foreground">
                Each lesson has a short video, the guide and the tests to study, so you can explain every part in an
                interview.
              </p>
            </div>
            <Link href="/learn" className="tenshi-btn rounded-xl bg-fd-primary px-5 py-3 font-bold text-fd-primary-foreground">
              Start the course
            </Link>
          </div>
          <div className="grid gap-2.5 [grid-template-columns:repeat(auto-fit,minmax(210px,1fr))]">
            {LESSONS.map((lesson, i) => (
              <Link
                key={lesson.title}
                href={`/learn?lesson=${i + 1}`}
                className="tenshi-lift flex items-center gap-3 rounded-xl border border-fd-border bg-fd-background px-4 py-3.5"
              >
                <span className="grid size-[34px] flex-none place-items-center rounded-[9px] bg-fd-secondary font-mono text-sm font-semibold text-fd-primary">
                  {i + 1}
                </span>
                <span className="text-[14.5px] font-semibold leading-snug">{lesson.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="roadmap" className="mx-auto w-full max-w-[1200px] scroll-mt-16 px-6 py-20">
        <Eyebrow>ROADMAP</Eyebrow>
        <Title>Built in the open, phase by phase</Title>
        <p className="mb-8 mt-2.5 max-w-[700px] text-fd-muted-foreground">
          The backend {currentVersion} is out. The web grows in phases, and each one ends with tests, docs and a review
          of the real app.
        </p>
        <ol className="grid gap-3 [grid-template-columns:repeat(auto-fit,minmax(170px,1fr))]">
          {PHASES.map((p) => (
            <li
              key={p.n}
              className={`flex flex-col gap-2 rounded-[14px] border bg-fd-card p-[18px] ${p.state === 'now' ? 'border-fd-primary' : 'border-fd-border'}`}
            >
              <div className="flex items-center gap-2">
                <span
                  className="size-2.5 rounded-full"
                  style={{ background: PHASE_COLOR[p.state], boxShadow: `0 0 10px ${PHASE_COLOR[p.state]}` }}
                />
                <span className="text-xs font-bold tracking-[.06em]" style={{ color: PHASE_COLOR[p.state] }}>
                  {PHASE_LABEL[p.state]}
                </span>
              </div>
              <span className="font-mono text-xs text-fd-muted-foreground">Phase {p.n}</span>
              <span className="text-[17px] font-bold">{p.t}</span>
              <span className="text-sm text-fd-muted-foreground">{p.d}</span>
            </li>
          ))}
        </ol>
        <Link href="/docs/roadmap" className="mt-6 inline-block font-semibold text-fd-primary">
          The whole roadmap →
        </Link>
      </section>

      <section className="border-y border-fd-border bg-fd-card">
        <div className="mx-auto grid max-w-[1200px] gap-3.5 px-6 py-16 [grid-template-columns:repeat(auto-fit,minmax(300px,1fr))]">
          {REPOS.map((r) => (
            <div key={r.name} className="tenshi-lift flex flex-col gap-2.5 rounded-2xl border border-fd-border bg-fd-background p-[26px]">
              <span className="font-mono text-xs text-fd-primary">{r.name}</span>
              <span className="font-display text-xl font-semibold">{r.title}</span>
              <span className="text-[14.5px] text-fd-muted-foreground">{r.text}</span>
              <a href={r.url} className="mt-auto font-semibold text-fd-primary">
                View on GitHub →
              </a>
            </div>
          ))}
        </div>
      </section>

      <footer className="tenshi-dots">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-11 px-6 pb-10 pt-[72px]">
          <div className="flex flex-wrap items-center justify-between gap-8">
            <div className="min-w-0 flex-[1_1_380px]">
              <h2 className="font-display text-[32px] font-extrabold leading-tight md:text-[38px]">Start in three commands</h2>
              <p className="mt-3 text-fd-muted-foreground">
                Node.js 22.13 or newer and MariaDB or MySQL. The{' '}
                <Link href={GET_STARTED} className="font-semibold text-fd-primary">
                  getting started guide
                </Link>{' '}
                takes you from nothing to a running API.
              </p>
            </div>
            <div className="min-w-0 flex-[1_1_460px] overflow-x-auto rounded-[14px] border border-[#1f2836] bg-[#05070a] px-[22px] py-5 font-mono text-sm leading-loose text-[#e6edf5]">
              <div>
                <span className="text-[#f472b6]">$</span> git clone {repos.backend}.git my-app
              </div>
              <div>
                <span className="text-[#f472b6]">$</span> cd my-app &amp;&amp; npm ci &amp;&amp; npm run tenshi init
              </div>
              <div>
                <span className="text-[#f472b6]">$</span> npm run dev
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-3.5 border-t border-fd-border pt-6 text-sm">
            <span className="font-display font-extrabold tracking-[.08em]">
              TENSHI <span className="font-sans font-medium text-[var(--tenshi-pink)]">天使</span>
            </span>
            <Link href="/docs" className="text-fd-muted-foreground hover:text-fd-foreground">
              Docs
            </Link>
            <Link href="/learn" className="text-fd-muted-foreground hover:text-fd-foreground">
              Learn
            </Link>
            <Link href="/docs/roadmap" className="text-fd-muted-foreground hover:text-fd-foreground">
              Roadmap
            </Link>
            <Link href="/docs/videos" className="text-fd-muted-foreground hover:text-fd-foreground">
              Videos
            </Link>
            <a href="/llms.txt" className="text-fd-muted-foreground hover:text-fd-foreground">
              llms.txt
            </a>
            <span className="flex-1" />
            <span className="text-fd-muted-foreground">Apache-2.0 · v{currentVersion}</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
