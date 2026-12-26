'use client';
import Link from 'next/link';
import { useState, useSyncExternalStore } from 'react';
import { VideoPlaceholder } from '@/components/video-placeholder';
import { VideoPlayer } from '@/components/video-player';
import { getDictionary } from '@/lib/dictionary';
import { localize, type Lang } from '@/lib/i18n';
import { LESSONS, lessonMark, lessonVideo, testUrl } from '@/lib/lessons';
import { getVideo } from '@/lib/videos';

const STORAGE_KEY = 'tenshi-course-done';
const NOTHING_DONE: number[] = [];

/** Reads the lessons already completed in this browser; anything unexpected counts as nothing done. */
function parseDone(raw: string | null): number[] {
  try {
    const value: unknown = JSON.parse(raw ?? '[]');
    return Array.isArray(value)
      ? value.filter((i): i is number => Number.isInteger(i) && i >= 0 && i < LESSONS.length)
      : NOTHING_DONE;
  } catch {
    return NOTHING_DONE;
  }
}

// The progress lives in localStorage: an external store, read the same way on every render and in other tabs
const listeners = new Set<() => void>();
let cached: { raw: string | null; value: number[] } = { raw: null, value: NOTHING_DONE };
function readDone(): number[] {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(STORAGE_KEY);
  } catch {
    raw = null;
  }
  if (raw !== cached.raw) cached = { raw, value: parseDone(raw) };
  return cached.value;
}
function writeDone(value: number[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  } catch {
    // private mode or storage full: nothing is saved
  }
  listeners.forEach((listener) => listener());
}
function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener('storage', listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', listener);
  };
}

/** The lesson asked for in the address (?lesson=3), counted from 0. */
function lessonInAddress(): number {
  const asked = Number(new URLSearchParams(window.location.search).get('lesson'));
  return Number.isInteger(asked) && asked >= 1 && asked <= LESSONS.length ? asked - 1 : 0;
}
const noSubscription = () => () => {};

/** The course: one lesson at a time, with the progress saved in this browser (no account needed). */
export function Course({ lang }: { lang: Lang }) {
  const t = getDictionary(lang).course;
  const done = useSyncExternalStore(subscribe, readDone, () => NOTHING_DONE);
  const fromAddress = useSyncExternalStore(noSubscription, lessonInAddress, () => 0);
  const [picked, setPicked] = useState<number | null>(null);
  const current = picked ?? fromAddress;
  // The lesson whose video was started: another lesson shows its picture again
  const [playing, setPlaying] = useState<number | null>(null);

  const pick = (i: number) => {
    setPicked(i);
    window.history.replaceState(null, '', `?lesson=${i + 1}`);
  };
  const toggleDone = () => {
    writeDone(done.includes(current) ? done.filter((i) => i !== current) : [...done, current]);
  };

  const lesson = LESSONS[current]!;
  const video = getVideo(lessonVideo(lesson, current), lang);
  const label = lesson.special ? t.special : `${t.lesson} ${current + 1}`;
  const isDone = done.includes(current);
  const percent = Math.round((done.length / LESSONS.length) * 100);

  return (
    <>
      <section className="mx-auto flex w-full max-w-[1280px] flex-wrap items-end justify-between gap-5 px-6 pb-5 pt-9">
        <div className="min-w-0">
          <p className="mb-1.5 text-[13px] font-bold tracking-[.12em] text-[var(--tenshi-pink)]">{t.eyebrow}</p>
          <h1 className="font-display text-[28px] font-semibold leading-tight md:text-[34px]">{t.title}</h1>
          <Link href={localize(lang, '/app')} className="mt-2 inline-block font-semibold text-fd-primary hover:underline">
            {t.seeApp}
          </Link>
        </div>
        <div className="min-w-[240px] flex-[0_1_340px]">
          <div className="flex justify-between text-sm text-fd-muted-foreground">
            <span>{t.progress}</span>
            <span className="font-mono text-fd-primary">
              {done.length} / {LESSONS.length}
            </span>
          </div>
          <div
            role="progressbar"
            aria-label={t.progressLabel}
            aria-valuemin={0}
            aria-valuemax={LESSONS.length}
            aria-valuenow={done.length}
            className="mt-2 h-2 overflow-hidden rounded-full bg-fd-secondary"
          >
            <div className="h-full rounded-full bg-fd-primary transition-[width]" style={{ width: `${percent}%` }} />
          </div>
          <p className="mt-1.5 text-xs text-fd-muted-foreground">{t.saved}</p>
        </div>
      </section>

      <div className="mx-auto flex w-full max-w-[1280px] flex-wrap items-start gap-7 px-6 pb-16">
        <div className="flex min-w-0 flex-[999_1_600px] flex-col gap-[18px]">
          {video ? (
            <VideoPlayer
              key={current}
              video={video}
              label={label}
              title={lesson.title[lang]}
              lang={lang}
              from={playing === current ? 0 : null}
              onPlay={() => setPlaying(current)}
            />
          ) : (
            <VideoPlaceholder label={label} caption={`${lesson.title[lang]} · ${t.videoSoon}`} lang={lang} />
          )}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-2xl font-semibold leading-snug">
              {lesson.special ? '' : `${current + 1}. `}
              {lesson.title[lang]}
            </h2>
            <button
              type="button"
              onClick={toggleDone}
              aria-pressed={isDone}
              className={`rounded-[10px] border border-fd-primary px-4 py-2.5 text-sm font-bold ${
                isDone ? 'bg-fd-primary text-fd-primary-foreground' : 'text-fd-primary'
              }`}
            >
              {isDone ? t.completed : t.markCompleted}
            </button>
          </div>
          <div className="grid gap-3 [grid-template-columns:repeat(auto-fit,minmax(240px,1fr))]">
            <div className="rounded-[14px] border border-fd-border bg-fd-card p-[18px]">
              <div className="text-xs font-bold tracking-[.1em] text-[var(--tenshi-pink)]">{t.read}</div>
              <ul className="mt-2 flex flex-col gap-1.5">
                {lesson.guides.map((guide) => (
                  <li key={guide.href}>
                    <Link href={localize(lang, guide.href)} className="font-semibold text-fd-primary hover:underline">
                      {guide.title[lang]} →
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-[14px] border border-fd-border bg-fd-card p-[18px]">
              <div className="text-xs font-bold tracking-[.1em] text-[var(--tenshi-pink)]">{t.tests}</div>
              <ul className="mt-2 flex flex-col gap-1">
                {lesson.tests.map((test) => (
                  <li key={test}>
                    <a href={testUrl(test)} className="break-all font-mono text-[13px] text-fd-primary hover:underline">
                      {test.split('/').pop()}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-[14px] border border-fd-border bg-fd-card p-[18px]">
              <div className="text-xs font-bold tracking-[.1em] text-[var(--tenshi-pink)]">{t.explain}</div>
              <p className="mt-2 text-fd-muted-foreground">{lesson.explain[lang]}</p>
            </div>
          </div>
        </div>

        <nav aria-label={t.listLabel} className="min-w-0 max-w-[420px] flex-[1_1_320px] rounded-2xl border border-fd-border bg-fd-card p-3.5">
          <div className="px-1.5 pb-2.5 pt-1 text-xs font-bold tracking-[.1em] text-fd-muted-foreground">{t.list}</div>
          <ol className="flex flex-col gap-1.5">
            {LESSONS.map((l, i) => {
              const here = i === current;
              const finished = done.includes(i);
              return (
                <li key={l.title.en}>
                  <button
                    type="button"
                    onClick={() => pick(i)}
                    aria-current={here ? 'step' : undefined}
                    className={`flex w-full items-center gap-3 rounded-[10px] border px-3 py-2.5 text-left text-sm font-semibold hover:border-fd-primary ${
                      here ? 'border-fd-primary bg-fd-secondary' : 'border-fd-border'
                    }`}
                  >
                    <span
                      className={`grid size-[30px] flex-none place-items-center rounded-lg font-mono text-[13px] ${
                        finished ? 'bg-[var(--tenshi-ok)] text-fd-primary-foreground' : 'bg-fd-secondary text-fd-primary'
                      }`}
                    >
                      {finished ? '✓' : lessonMark(l, i)}
                    </span>
                    <span className="flex-1 leading-snug">{l.title[lang]}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>
      </div>
    </>
  );
}
