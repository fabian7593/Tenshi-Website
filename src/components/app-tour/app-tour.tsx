'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { CHAPTERS, type Picture, type Side, type Spot, type Step } from '@/components/app-tour/steps';
import { PluginCommands } from '@/components/home/copy-command';
import { getDictionary } from '@/lib/dictionary';
import { localize, type Lang } from '@/lib/i18n';
import { withBasePath } from '@/lib/shared';

/** Every step with its number, and every picture in the order of the page: the large view goes through them. */
const STEPS = CHAPTERS.flatMap((chapter) => chapter.steps);
const SHOTS = STEPS.flatMap((step, i) => [
  { step, number: i + 1, picture: step.picture, spots: step.spots ?? [] },
  ...(step.phone ? [{ step, number: i + 1, picture: step.phone, spots: [] as Spot[] }] : []),
]);
const numberOf = (step: Step) => STEPS.indexOf(step) + 1;
const shotOf = (picture: Picture) => SHOTS.findIndex((shot) => shot.picture === picture);
const fileOf = (picture: Picture, lang: Lang) => withBasePath(`/app/${lang}/${picture.name}.webp`);

const SIDE_COLOR: Record<Side, string> = {
  visitor: 'text-[var(--tenshi-ok)]',
  company: 'text-fd-primary',
  agency: 'text-[var(--tenshi-pink)]',
  platform: 'text-fd-foreground',
};

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="text-xs font-bold tracking-[.1em] text-fd-muted-foreground">{children}</p>;
}

/** The numbered dots over a picture. They repeat what the list below says, so a screen reader skips them. */
function Dots({ spots, lang }: { spots: Spot[]; lang: Lang }) {
  return spots.map((spot, i) => {
    const [left, top] = (lang === 'es' && spot.atEs) || spot.at;
    return (
      <span
        key={spot.text.en}
        aria-hidden="true"
        style={{ left: `${left}%`, top: `${top}%` }}
        className="pointer-events-none absolute grid size-[18px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#f472b6] text-[11px] font-extrabold text-[#07090d] shadow-[0_0_0_2px_rgb(7_9_13/.75),0_0_16px_rgb(244_114_182/.7)] sm:size-7 sm:text-sm"
      >
        {i + 1}
      </span>
    );
  });
}

function SpotList({ spots, lang }: { spots: Spot[]; lang: Lang }) {
  if (spots.length === 0) return null;
  return (
    <ol className="mt-3.5 flex flex-wrap gap-x-5 gap-y-2 text-[14.5px]">
      {spots.map((spot, i) => (
        <li key={spot.text.en} className="flex items-center gap-2">
          <span aria-hidden="true" className="grid size-[22px] flex-none place-items-center rounded-full bg-[#f472b6] text-xs font-extrabold text-[#07090d]">
            {i + 1}
          </span>
          {spot.text[lang]}
        </li>
      ))}
    </ol>
  );
}

/** The page "See the app, step by step": the story in chapters, and each picture larger when it is pressed. */
export function AppTour({ lang }: { lang: Lang }) {
  const t = getDictionary(lang).app;
  const [shown, setShown] = useState<number | null>(null);

  const shot = (picture: Picture, spots: Spot[], first: boolean, className = '') => (
    <button
      type="button"
      onClick={() => setShown(shotOf(picture))}
      aria-label={`${t.larger}: ${picture.alt[lang]}`}
      className={`relative block w-full cursor-zoom-in overflow-hidden rounded-xl border border-fd-border bg-[#05070a] transition-colors hover:border-fd-primary ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- the site is exported as files: there is no image server */}
      <img
        src={fileOf(picture, lang)}
        alt={picture.alt[lang]}
        width={picture.width}
        height={picture.height}
        loading={first ? 'eager' : 'lazy'}
        decoding="async"
        className="block h-auto w-full"
      />
      <Dots spots={spots} lang={lang} />
    </button>
  );

  return (
    <>
      <section className="tenshi-dots border-b border-fd-border">
        <div className="mx-auto w-full max-w-[1200px] px-6 pb-10 pt-12">
          <p className="mb-2 text-[13px] font-bold tracking-[.12em] text-[var(--tenshi-pink)]">{t.eyebrow}</p>
          <h1 className="font-display text-[30px] font-semibold leading-tight md:text-[40px]">{t.title}</h1>
          <p className="mt-3 max-w-[720px] text-lg text-fd-muted-foreground">{t.text}</p>
          <p className="mt-3 max-w-[720px] text-sm text-fd-muted-foreground">{t.note}</p>
          <nav aria-label={t.chapters} className="mt-6">
            <ol className="flex flex-wrap gap-2">
              {CHAPTERS.map((chapter) => (
                <li key={chapter.id}>
                  <a
                    href={`#${chapter.id}`}
                    className="block rounded-[10px] border border-fd-border bg-fd-card px-3 py-2 text-sm font-semibold hover:border-fd-primary"
                  >
                    {chapter.title[lang]}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </section>

      {CHAPTERS.map((chapter) => (
        <section
          key={chapter.id}
          id={chapter.id}
          aria-labelledby={`${chapter.id}-title`}
          className="scroll-mt-14 border-b border-fd-border even:bg-fd-card"
        >
          <div className="mx-auto w-full max-w-[1200px] px-6 py-14">
            <h2 id={`${chapter.id}-title`} className="mb-9 font-display text-[24px] font-semibold leading-tight md:text-[30px]">
              {chapter.title[lang]}
            </h2>
            <ol className="flex flex-col gap-16">
              {chapter.steps.map((step) => (
                <li key={step.id} id={step.id} className="grid scroll-mt-20 items-start gap-x-9 gap-y-5 lg:grid-cols-[290px_minmax(0,1fr)]">
                  <div className="lg:sticky lg:top-20">
                    <p className="font-mono text-sm font-semibold text-fd-primary">
                      {t.step} {numberOf(step)}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-semibold leading-snug">{step.title[lang]}</h3>
                    <dl className="mt-4 flex flex-col gap-3.5 text-[15px]">
                      <div>
                        <dt>
                          <Eyebrow>{t.who}</Eyebrow>
                        </dt>
                        <dd className="mt-0.5">
                          <span className={`font-bold ${SIDE_COLOR[step.side]}`}>{t.side[step.side]}</span>
                          <span className="block text-fd-muted-foreground">{step.who[lang]}</span>
                        </dd>
                      </div>
                      <div>
                        <dt>
                          <Eyebrow>{t.go}</Eyebrow>
                        </dt>
                        <dd className="mt-0.5 font-semibold">{step.go.map((click) => click[lang]).join(' → ')}</dd>
                      </div>
                      <div>
                        <dt>
                          <Eyebrow>{t.see}</Eyebrow>
                        </dt>
                        <dd className="mt-0.5 text-fd-muted-foreground">{step.see[lang]}</dd>
                      </div>
                    </dl>
                  </div>
                  <div className="min-w-0">
                    <div className={step.phone ? 'grid items-start gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,25%)]' : ''}>
                      {shot(step.picture, step.spots ?? [], step === STEPS[0])}
                      {step.phone && shot(step.phone, [], false, 'mx-auto max-w-[230px] sm:max-w-none')}
                    </div>
                    <SpotList spots={step.spots ?? []} lang={lang} />
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ))}

      <section className="mx-auto flex w-full max-w-[1200px] flex-col items-start gap-3 px-6 py-16">
        <h2 className="font-display text-[26px] font-semibold leading-tight md:text-[32px]">{t.endTitle}</h2>
        <p className="max-w-[640px] text-fd-muted-foreground">{t.endText}</p>
        <PluginCommands title={getDictionary(lang).hero.install} labels={getDictionary(lang).copy} />
        <div className="mt-2 flex flex-wrap gap-3">
          <Link href={localize(lang, '/docs/first-saas')} className="tenshi-btn rounded-xl bg-fd-primary px-5 py-3 font-bold text-fd-primary-foreground">
            {t.start}
          </Link>
          <Link href={localize(lang, '/#tour')} className="tenshi-btn rounded-xl border border-fd-border bg-fd-card px-5 py-3 font-semibold">
            {t.tour}
          </Link>
        </div>
      </section>

      {shown !== null && <LargeView at={shown} go={setShown} lang={lang} />}
    </>
  );
}

/**
 * One picture over the page. It fills the window on a computer; on a phone a wide screen keeps a size that can be read
 * and moves sideways with the finger. The arrows of the keyboard change the picture and Escape closes it.
 */
function LargeView({ at, go, lang }: { at: number; go: (to: number | null) => void; lang: Lang }) {
  const t = getDictionary(lang).app;
  const dialog = useRef<HTMLDialogElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const { step, number, picture, spots } = SHOTS[at]!;
  const isPhone = picture.height > picture.width;
  const fits = `min(96vw, calc((100dvh - 150px) * ${picture.width / picture.height}))`;

  useEffect(() => {
    const element = dialog.current;
    if (!element?.open) element?.showModal();
    const page = document.documentElement;
    const before = page.style.overflow;
    page.style.overflow = 'hidden';
    return () => {
      page.style.overflow = before;
    };
  }, []);
  useEffect(() => {
    frame.current?.scrollTo(0, 0);
  }, [at]);

  const move = (by: number) => {
    const to = at + by;
    if (to >= 0 && to < SHOTS.length) go(to);
  };
  const button =
    'cursor-pointer rounded-[10px] border border-[#1f2836] bg-[#0d1117] px-3.5 py-2 text-sm font-semibold text-[#e6edf5] hover:border-[#38bdf8] disabled:cursor-default disabled:opacity-40 disabled:hover:border-[#1f2836]';

  return (
    <dialog
      ref={dialog}
      aria-label={step.title[lang]}
      onClose={() => go(null)}
      onClick={(event) => event.target === event.currentTarget && dialog.current?.close()}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') move(1);
        if (event.key === 'ArrowLeft') move(-1);
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none flex-col items-center justify-center gap-3 bg-[#05070a]/95 p-[2vw] text-[#e6edf5] backdrop:bg-black/70 open:flex"
    >
      <div className="flex w-full max-w-[1500px] items-center justify-between gap-3">
        <p className="min-w-0 truncate font-semibold">
          <span className="mr-2 font-mono text-sm text-[#38bdf8]">{number}</span>
          {step.title[lang]}
        </p>
        <button type="button" onClick={() => dialog.current?.close()} className={button}>
          {t.close}
        </button>
      </div>
      <div ref={frame} className="max-h-full min-h-0 max-w-full overflow-auto rounded-xl border border-[#1f2836]">
        <div className="relative" style={{ width: isPhone ? fits : `max(${fits}, 860px)` }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- the site is exported as files: there is no image server */}
          <img src={fileOf(picture, lang)} alt={picture.alt[lang]} width={picture.width} height={picture.height} className="block h-auto w-full" />
          <Dots spots={spots} lang={lang} />
        </div>
      </div>
      <div className="flex gap-3">
        <button type="button" onClick={() => move(-1)} disabled={at === 0} className={button}>
          ← {t.previous}
        </button>
        <button type="button" onClick={() => move(1)} disabled={at === SHOTS.length - 1} className={button}>
          {t.next} →
        </button>
      </div>
    </dialog>
  );
}
