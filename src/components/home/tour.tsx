'use client';
import { useState } from 'react';
import { TOUR_CHAPTERS } from '@/components/home/content';
import { VideoPlaceholder } from '@/components/video-placeholder';
import { VideoPlayer } from '@/components/video-player';
import { getDictionary } from '@/lib/dictionary';
import type { Lang } from '@/lib/i18n';
import { clock, getVideo } from '@/lib/videos';

/** The tour "Tenshi in 6 minutes" and its seven chapters: each one starts the video where it begins. */
export function Tour({ lang, heading }: { lang: Lang; heading: React.ReactNode }) {
  const t = getDictionary(lang).tour;
  const video = getVideo('tour', lang);
  const [from, setFrom] = useState<number | null>(null);
  const place = 'min-w-0 flex-[999_1_560px]';
  return (
    <>
      {video ? (
        <VideoPlayer video={video} title={t.caption} lang={lang} from={from} onPlay={() => setFrom(0)} className={place} />
      ) : (
        <VideoPlaceholder caption={t.caption} lang={lang} className={place} />
      )}
      <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-3.5">
        {heading}
        <ol className="mt-1 flex flex-col gap-1.5">
          {TOUR_CHAPTERS.map((chapter, i) => {
            const at = video?.chapters[i]?.at;
            const row = 'flex w-full items-baseline gap-3 rounded-[10px] border border-fd-border bg-fd-background px-3 py-2.5 text-left';
            const words = (
              <>
                <span className="font-mono text-[13px] text-fd-primary">{String(i + 1).padStart(2, '0')}</span>
                <span className="font-semibold">{chapter[lang]}</span>
              </>
            );
            return (
              <li key={chapter.en}>
                {at === undefined ? (
                  <div className={row}>{words}</div>
                ) : (
                  // A little more than the last one, so pressing the same chapter twice starts it again
                  <button type="button" onClick={() => setFrom((last) => (last === at ? at + 0.01 : at))} className={`cursor-pointer transition-colors hover:border-fd-primary ${row}`}>
                    {words}
                    <span className="ml-auto font-mono text-[13px] text-fd-muted-foreground">{clock(at)}</span>
                  </button>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </>
  );
}
