'use client';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { CLIPS } from '@/components/home/content';
import { getDictionary } from '@/lib/dictionary';
import type { Lang } from '@/lib/i18n';
import { getVideo, type Video } from '@/lib/videos';

const QUIET = '(prefers-reduced-motion: reduce)';
function subscribe(listener: () => void) {
  const query = window.matchMedia(QUIET);
  query.addEventListener('change', listener);
  return () => query.removeEventListener('change', listener);
}

/**
 * Short clips of the real app, without sound: the visitor picks one. A clip is asked for and plays only while it is on the
 * screen; who asked their computer for less motion sees its picture until they press play.
 */
export function Clips({ lang }: { lang: Lang }) {
  const t = getDictionary(lang).clips;
  const clips = CLIPS.flatMap((clip) => {
    const video = getVideo(clip.id, lang);
    return video ? [{ ...clip, video }] : [];
  });
  const [picked, setPicked] = useState(0);
  const current = clips[picked];
  if (!current) return null;
  return (
    <div className="flex flex-wrap items-start gap-7">
      <div className="order-1 min-w-0 flex-[999_1_600px] lg:order-2">
        <Clip key={current.id} video={current.video} title={current.t[lang]} lang={lang} />
        <p className="mt-3 text-fd-muted-foreground" aria-live="polite">
          {current.d[lang]}
        </p>
      </div>
      <ul aria-label={t.list} className="order-2 grid min-w-0 flex-[1_1_280px] gap-1.5 sm:grid-cols-2 lg:order-1 lg:grid-cols-1">
        {clips.map((clip, i) => (
          <li key={clip.id}>
            <button
              type="button"
              aria-pressed={i === picked}
              onClick={() => setPicked(i)}
              className="flex w-full cursor-pointer items-baseline gap-3 rounded-[10px] border border-fd-border bg-fd-card px-3 py-2.5 text-left font-semibold transition-colors hover:border-fd-primary aria-pressed:border-fd-primary aria-pressed:text-fd-primary"
            >
              {clip.t[lang]}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Clip({ video, title, lang }: { video: Video; title: string; lang: Lang }) {
  const t = getDictionary(lang).clips;
  const ref = useRef<HTMLVideoElement>(null);
  const quiet = useSyncExternalStore(subscribe, () => window.matchMedia(QUIET).matches, () => true);
  const [visible, setVisible] = useState(false);
  const [choice, setChoice] = useState<boolean | null>(null);
  const plays = choice ?? !quiet;

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry?.isIntersecting ?? false), { threshold: 0.35 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (visible && plays) void element.play().catch(() => undefined);
    else element.pause();
  }, [visible, plays]);

  return (
    <div className="relative aspect-video overflow-hidden rounded-2xl border border-[#1f2836] bg-[#05070a]">
      {/* eslint-disable-next-line @next/next/no-img-element -- the site is exported as files: there is no image server */}
      <img src={video.poster} alt="" loading="lazy" decoding="async" width={1280} height={720} className="absolute inset-0 size-full object-cover" />
      <video ref={ref} src={video.src ?? undefined} muted loop playsInline preload="none" aria-label={title} className="absolute inset-0 size-full" />
      <button
        type="button"
        onClick={() => setChoice(!plays)}
        aria-label={`${plays ? t.pause : t.play}: ${title}`}
        className="absolute bottom-3 right-3 grid size-9 cursor-pointer place-items-center rounded-full bg-[#05070a]/80 text-[#e6edf5] hover:text-[#38bdf8]"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d={plays ? 'M6 4h4v16H6zM14 4h4v16h-4z' : 'M7 4v16l13-8z'} />
        </svg>
      </button>
    </div>
  );
}
