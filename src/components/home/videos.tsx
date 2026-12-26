'use client';
import { useState } from 'react';
import { VIDEOS } from '@/components/home/content';
import { VideoRow } from '@/components/home/video-row';
import { VideoPlayer } from '@/components/video-player';
import { getDictionary } from '@/lib/dictionary';
import type { Lang } from '@/lib/i18n';
import { getVideo } from '@/lib/videos';

/** The videos of the home page in the same player as the tour: the visitor picks one and it plays there, from YouTube. */
export function Videos({ lang, heading }: { lang: Lang; heading: React.ReactNode }) {
  const t = getDictionary(lang).videos;
  const videos = VIDEOS.flatMap((entry) => {
    const video = getVideo(entry.id, lang);
    return video ? [{ ...entry, video }] : [];
  });
  const [picked, setPicked] = useState(0);
  const [from, setFrom] = useState<number | null>(null);
  const current = videos[picked];
  if (!current) return null;
  return (
    <>
      <div className="min-w-0 flex-[999_1_560px] lg:sticky lg:top-20">
        <VideoPlayer key={current.id} video={current.video} title={current.t[lang]} lang={lang} from={from} onPlay={() => setFrom(0)} />
        <p className="mt-3 text-fd-muted-foreground" aria-live="polite">
          {current.d[lang]}
        </p>
      </div>
      <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-3.5">
        {heading}
        <ol aria-label={t.list} className="mt-1 flex flex-col gap-1.5">
          {videos.map((entry, i) => (
            <li key={entry.id}>
              <VideoRow
                n={i + 1}
                text={entry.t[lang]}
                seconds={entry.video.seconds}
                picked={i === picked}
                onPick={() => {
                  setPicked(i);
                  // A little more than the last one, so pressing the same video twice starts it again
                  setFrom((last) => (i === picked && last === 0 ? 0.01 : 0));
                }}
              />
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
