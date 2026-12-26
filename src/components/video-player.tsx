'use client';
import { useEffect, useRef } from 'react';
import { getDictionary } from '@/lib/dictionary';
import type { Lang } from '@/lib/i18n';
import { clock, type Video } from '@/lib/videos';

const CAPTION_NAMES: Record<Lang, string> = { en: 'English', es: 'Español' };

/**
 * A video of the site. Until the visitor presses play there is only its picture: nothing of the video is asked for, and
 * YouTube is not called.
 * `from` is the second where it starts, `null` while nobody pressed play; whoever draws it keeps that value, so a list of
 * chapters can start it too.
 */
export function VideoPlayer({
  video,
  title,
  label,
  lang,
  from,
  onPlay,
  className = '',
}: {
  video: Video;
  title: string;
  label?: string;
  lang: Lang;
  from: number | null;
  onPlay: () => void;
  className?: string;
}) {
  const t = getDictionary(lang).video;
  const ref = useRef<HTMLVideoElement & HTMLIFrameElement>(null);

  // The button that was pressed is gone: the keyboard goes on in the video. On a phone the list is below the player, so
  // the page goes up to the video that starts
  useEffect(() => {
    if (from === null) return;
    ref.current?.focus({ preventScroll: true });
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    ref.current?.parentElement?.scrollIntoView({ block: 'nearest', behavior: still ? 'instant' : 'smooth' });
  }, [from]);

  const frame = `relative aspect-video scroll-mt-20 overflow-hidden rounded-2xl border border-[#1f2836] bg-[#05070a] ${className}`;
  if (from !== null && video.youtube) {
    const options = new URLSearchParams({ autoplay: '1', start: String(Math.floor(from)), rel: '0', hl: lang, cc_lang_pref: lang });
    return (
      <div className={frame}>
        <iframe
          key={from}
          ref={ref}
          src={`https://www.youtube-nocookie.com/embed/${video.youtube}?${options}`}
          title={title}
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 size-full border-0 bg-black"
        />
      </div>
    );
  }
  if (from !== null && video.src)
    return (
      <div className={frame}>
        <video
          key={from}
          ref={ref}
          src={`${video.src}#t=${from}`}
          controls
          autoPlay
          playsInline
          aria-label={title}
          className="absolute inset-0 size-full bg-black"
        >
          {video.captions.map((caption) => (
            <track
              key={caption.lang}
              kind="captions"
              src={caption.src}
              srcLang={caption.lang}
              label={CAPTION_NAMES[caption.lang]}
              default={video.voice !== lang && caption.lang === lang}
            />
          ))}
        </video>
      </div>
    );

  return (
    <button type="button" onClick={onPlay} aria-label={`${t.play}: ${title} (${clock(video.seconds)})`} className={`group block w-full cursor-pointer text-left ${frame}`}>
      {/* eslint-disable-next-line @next/next/no-img-element -- the site is exported as files: there is no image server */}
      <img src={video.poster} alt="" loading="lazy" decoding="async" width={1280} height={720} className="absolute inset-0 size-full object-cover opacity-70 transition-opacity group-hover:opacity-90" />
      <span className="absolute inset-0 grid place-items-center">
        <span className="grid size-20 place-items-center rounded-full bg-[#38bdf8] text-[#04121c] shadow-[0_0_40px_rgb(56_189_248/.55)] transition-transform group-hover:scale-105 motion-reduce:transform-none">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M7 4v16l13-8z" />
          </svg>
        </span>
      </span>
      {label ? <span className="absolute left-4 top-3.5 rounded-md bg-[#05070a]/80 px-2 py-0.5 font-mono text-[13px] text-[#38bdf8]">{label}</span> : null}
      <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-[#05070a] to-transparent px-5 pb-4 pt-12 text-sm font-semibold text-[#e6edf5]">
        <span>
          {title}
          {video.voice !== lang ? <span className="block font-normal text-[#9fb0c3]">{t.otherVoice}</span> : null}
        </span>
        <span className="font-mono text-[13px]">{clock(video.seconds)}</span>
      </span>
    </button>
  );
}
