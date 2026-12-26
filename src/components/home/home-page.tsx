import Link from 'next/link';
import type { ReactNode } from 'react';
import { DiamondMark } from '@/components/diamond-mark';
import { PluginCommands } from '@/components/home/copy-command';
import { MatrixRain } from '@/components/home/matrix-rain';
import {
  MODULES,
  PHASE_LABEL,
  PHASES,
  SHAPES,
  SPEC_STEPS,
  type ModuleStatus,
  type PhaseState,
} from '@/components/home/content';
import { ThreeWaysDemo } from '@/components/home/three-ways-demo';
import { Tour } from '@/components/home/tour';
import { Videos } from '@/components/home/videos';
import { getDictionary } from '@/lib/dictionary';
import { localize, type Lang } from '@/lib/i18n';
import { LESSONS, lessonMark } from '@/lib/lessons';
import { currentVersion, repos, withBasePath } from '@/lib/shared';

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

/** The home page in a language. Both `/` and `/es` render it. */
export function HomePage({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  const to = (path: string) => localize(lang, path);
  const getStarted = to('/docs/first-saas');
  const repoCards = [
    { name: 'Tenshi-Backend', ...t.repos.backend, url: repos.backend },
    { name: 'Tenshi-Frontend', ...t.repos.frontend, url: repos.frontend },
    { name: 'Tenshi-Website', ...t.repos.website, url: repos.website },
  ];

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
            {t.hero.title}
            <span className="text-[var(--tenshi-pink)]">.</span>
          </h1>
          <p className="max-w-2xl text-lg text-fd-muted-foreground">{t.hero.text}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href={getStarted} className="tenshi-btn rounded-xl bg-fd-primary px-6 py-3.5 font-bold text-fd-primary-foreground">
              {t.hero.getStarted}
            </Link>
            <a href="#tour" className="tenshi-btn flex items-center gap-2.5 rounded-xl border border-fd-border bg-fd-card px-6 py-3.5 font-semibold">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M7 4v16l13-8z" />
              </svg>
              {t.hero.tour}
            </a>
          </div>
          <PluginCommands title={t.hero.install} labels={t.copy} />
          <p className="flex flex-wrap justify-center gap-2 text-[13px] font-semibold text-fd-muted-foreground">
            <span>{t.hero.openSource}</span>
            <span aria-hidden="true">·</span>
            <span>{t.hero.stack}</span>
            <span aria-hidden="true">·</span>
            <span>
              {t.hero.version} {currentVersion} · {t.hero.date}
            </span>
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1100px] px-6 py-[72px]">
        <div className="mb-7 text-center">
          <Eyebrow>{t.ways.eyebrow}</Eyebrow>
          <Title>{t.ways.title}</Title>
          <p className="mx-auto mt-2.5 max-w-[680px] text-fd-muted-foreground">{t.ways.text}</p>
        </div>
        <ThreeWaysDemo lang={lang} />
      </section>

      <section id="tour" className="scroll-mt-16 border-y border-fd-border bg-fd-card">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-10 px-6 py-[72px]">
          <Tour
            lang={lang}
            heading={
              <>
                <Eyebrow>{t.tour.eyebrow}</Eyebrow>
                <Title className="-mt-2">{t.tour.title}</Title>
              </>
            }
          />
        </div>
      </section>

      <section id="videos" className="scroll-mt-16">
        <div className="mx-auto flex w-full max-w-[1200px] flex-wrap items-start gap-10 px-6 pt-[72px]">
          <Videos
            lang={lang}
            heading={
              <>
                <Eyebrow>{t.videos.eyebrow}</Eyebrow>
                <Title className="-mt-2">{t.videos.title}</Title>
                <p className="text-fd-muted-foreground">{t.videos.text}</p>
              </>
            }
          />
        </div>
        {/* apart from the videos: their player follows the scroll and must not reach the button */}
        <div className="mx-auto w-full max-w-[1200px] px-6 pb-4 pt-10">
          <Link href={to('/app')} className="tenshi-btn inline-block rounded-xl bg-fd-primary px-5 py-3 font-bold text-fd-primary-foreground">
            {t.videos.steps}
          </Link>
        </div>
      </section>

      <section id="modules" className="mx-auto w-full max-w-[1200px] scroll-mt-16 px-6 py-20">
        <Eyebrow>{t.modules.eyebrow}</Eyebrow>
        <Title>{t.modules.title}</Title>
        <p className="mb-8 mt-2.5 max-w-[680px] text-fd-muted-foreground">{t.modules.text}</p>
        <div className="grid gap-3.5 [grid-template-columns:repeat(auto-fit,minmax(250px,1fr))]">
          {MODULES.map((m) => (
            <div key={m.key} className="tenshi-lift flex flex-col gap-2 rounded-[14px] border border-fd-border bg-fd-card p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-md bg-fd-secondary px-2 py-0.5 font-mono text-xs text-fd-primary">{m.key}</span>
                <span className={`text-[11.5px] font-bold ${STATUS_COLOR[m.status]}`}>{m.label[lang]}</span>
              </div>
              <span className="text-[17px] font-bold">{m.title[lang]}</span>
              <span className="text-[14.5px] text-fd-muted-foreground">{m.text[lang]}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="shapes" className="scroll-mt-16 border-y border-fd-border bg-fd-card">
        <div className="mx-auto max-w-[1200px] px-6 py-20">
          <Eyebrow>{t.shapes.eyebrow}</Eyebrow>
          <Title className="mb-8">{t.shapes.title}</Title>
          <div className="grid gap-3.5 [grid-template-columns:repeat(auto-fit,minmax(250px,1fr))]">
            {SHAPES.map((s) => (
              <div key={s.title.en} className="tenshi-lift flex flex-col gap-2.5 rounded-[14px] border border-fd-border bg-fd-background p-6">
                <span className="font-display text-lg font-semibold">{s.title[lang]}</span>
                <span className="text-[14.5px] text-fd-muted-foreground">{s.text[lang]}</span>
                <span className="mt-auto text-[13px] font-semibold text-fd-primary">{s.who[lang]}</span>
              </div>
            ))}
          </div>
          <Link href={to('/docs/backend/product-shapes')} className="mt-6 inline-block font-semibold text-fd-primary">
            {t.shapes.choose}
          </Link>
        </div>
      </section>

      <section className="mx-auto flex w-full max-w-[1200px] flex-wrap items-start gap-10 px-6 py-20">
        <div className="min-w-0 flex-[1_1_360px]">
          <Eyebrow>{t.spec.eyebrow}</Eyebrow>
          <Title>{t.spec.title}</Title>
          <p className="mt-3 text-fd-muted-foreground">{t.spec.text}</p>
        </div>
        <div className="grid min-w-0 flex-[999_1_560px] gap-2.5 [grid-template-columns:repeat(auto-fit,minmax(110px,1fr))]">
          {SPEC_STEPS.map((s) => (
            <div key={s.n} className="rounded-xl border border-fd-border bg-fd-card p-4">
              <div className="font-mono text-xs text-fd-primary">{s.n}</div>
              <div className="mt-1 font-bold">{s.t[lang]}</div>
              <div className="mt-0.5 text-[13px] text-fd-muted-foreground">{s.d[lang]}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-fd-border bg-fd-card">
        <div className="mx-auto max-w-[1200px] px-6 py-20">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow>{t.learn.eyebrow}</Eyebrow>
              <Title>{t.learn.title}</Title>
              <p className="mt-2.5 max-w-[640px] text-fd-muted-foreground">{t.learn.text}</p>
            </div>
            <Link href={to('/learn')} className="tenshi-btn rounded-xl bg-fd-primary px-5 py-3 font-bold text-fd-primary-foreground">
              {t.learn.start}
            </Link>
          </div>
          <div className="grid gap-2.5 [grid-template-columns:repeat(auto-fit,minmax(210px,1fr))]">
            {LESSONS.map((lesson, i) => (
              <Link
                key={lesson.title.en}
                href={`${to('/learn')}?lesson=${i + 1}`}
                className="tenshi-lift flex items-center gap-3 rounded-xl border border-fd-border bg-fd-background px-4 py-3.5"
              >
                <span className="grid size-[34px] flex-none place-items-center rounded-[9px] bg-fd-secondary font-mono text-sm font-semibold text-fd-primary">
                  {lessonMark(lesson, i)}
                </span>
                <span className="text-[14.5px] font-semibold leading-snug">{lesson.title[lang]}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="roadmap" className="mx-auto w-full max-w-[1200px] scroll-mt-16 px-6 py-20">
        <Eyebrow>{t.roadmap.eyebrow}</Eyebrow>
        <Title>{t.roadmap.title}</Title>
        <p className="mb-8 mt-2.5 max-w-[700px] text-fd-muted-foreground">
          {t.roadmap.backend} {currentVersion} {t.roadmap.text}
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
                  {PHASE_LABEL[p.state][lang]}
                </span>
              </div>
              <span className="font-mono text-xs text-fd-muted-foreground">
                {t.roadmap.phase} {p.n}
              </span>
              <span className="text-[17px] font-bold">{p.t[lang]}</span>
              <span className="text-sm text-fd-muted-foreground">{p.d[lang]}</span>
            </li>
          ))}
        </ol>
        <Link href={to('/docs/roadmap')} className="mt-6 inline-block font-semibold text-fd-primary">
          {t.roadmap.all}
        </Link>
      </section>

      <section className="border-y border-fd-border bg-fd-card">
        <div className="mx-auto grid max-w-[1200px] gap-3.5 px-6 py-16 [grid-template-columns:repeat(auto-fit,minmax(300px,1fr))]">
          {repoCards.map((r) => (
            <div key={r.name} className="tenshi-lift flex flex-col gap-2.5 rounded-2xl border border-fd-border bg-fd-background p-[26px]">
              <span className="font-mono text-xs text-fd-primary">{r.name}</span>
              <span className="font-display text-xl font-semibold">{r.title}</span>
              <span className="text-[14.5px] text-fd-muted-foreground">{r.text}</span>
              <a href={r.url} className="mt-auto font-semibold text-fd-primary">
                {t.repos.view}
              </a>
            </div>
          ))}
        </div>
      </section>

      <footer className="tenshi-dots">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-11 px-6 pb-10 pt-[72px]">
          <div className="flex flex-wrap items-center justify-between gap-8">
            <div className="min-w-0 flex-[1_1_380px]">
              <h2 className="font-display text-[32px] font-extrabold leading-tight md:text-[38px]">{t.footer.title}</h2>
              <p className="mt-3 text-fd-muted-foreground">
                {t.footer.before}{' '}
                <Link href={getStarted} className="font-semibold text-fd-primary">
                  {t.footer.guide}
                </Link>{' '}
                {t.footer.after}
              </p>
            </div>
            <div className="min-w-0 flex-[1_1_460px] overflow-x-auto rounded-[14px] border border-[#1f2836] bg-[#05070a] px-[22px] py-5 font-mono text-sm leading-loose text-[#e6edf5]">
              <div>
                <span className="text-[#f472b6]">&gt;</span> /plugin marketplace add fabian7593/Tenshi-Backend
              </div>
              <div>
                <span className="text-[#f472b6]">&gt;</span> /plugin install tenshi@tenshi
              </div>
              <div>
                <span className="text-[#f472b6]">&gt;</span> {t.footer.ask}
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-3.5 border-t border-fd-border pt-6 text-sm">
            <span className="font-display font-extrabold tracking-[.08em]">
              TENSHI <span className="font-sans font-medium text-[var(--tenshi-pink)]">天使</span>
            </span>
            <Link href={to('/docs')} className="text-fd-muted-foreground hover:text-fd-foreground">
              {t.nav.docs}
            </Link>
            <Link href={to('/app')} className="text-fd-muted-foreground hover:text-fd-foreground">
              {t.nav.app}
            </Link>
            <Link href={to('/learn')} className="text-fd-muted-foreground hover:text-fd-foreground">
              {t.nav.learn}
            </Link>
            <Link href={to('/docs/roadmap')} className="text-fd-muted-foreground hover:text-fd-foreground">
              {t.nav.roadmap}
            </Link>
            <Link href={to('/docs/videos')} className="text-fd-muted-foreground hover:text-fd-foreground">
              {t.footer.videos}
            </Link>
            <Link href={to('/docs/questions')} className="text-fd-muted-foreground hover:text-fd-foreground">
              {t.footer.questions}
            </Link>
            <Link href={to('/docs/go-live')} className="text-fd-muted-foreground hover:text-fd-foreground">
              {t.footer.goLive}
            </Link>
            <a href={withBasePath('/llms.txt')} className="text-fd-muted-foreground hover:text-fd-foreground">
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
