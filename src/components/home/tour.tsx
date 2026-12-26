'use client';
import { useState } from 'react';
import { TOUR_CHAPTERS } from '@/components/home/content';
import { VideoRow } from '@/components/home/video-row';
import { VideoPlaceholder } from '@/components/video-placeholder';
import { VideoPlayer } from '@/components/video-player';
import { getDictionary } from '@/lib/dictionary';
import type { Lang } from '@/lib/i18n';
import { getVideo } from '@/lib/videos';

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
            // A little more than the last one, so pressing the same chapter twice starts it again
            const play = at === undefined ? undefined : () => setFrom((last) => (last === at ? at + 0.01 : at));
            return (
              <li key={chapter.en}>
                <VideoRow n={i + 1} text={chapter[lang]} seconds={at} onPick={play} />
              </li>
            );
          })}
        </ol>
      </div>
    </>
  );
}
