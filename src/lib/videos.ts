import type { Lang } from './i18n';
import { withBasePath } from './shared';
import list from './videos.json';
import youtube from './youtube.json';

/** The title is in the language of the voice. */
type Chapter = { at: number; title: string };
type Recorded = { seconds: number; bytes: number; chapters?: Chapter[] };

export type Video = {
  /** The file of the site; `null` when the video is only on YouTube. */
  src: string | null;
  /** The id of the video on YouTube; it plays from there when there is one. */
  youtube: string | null;
  poster: string;
  /** The language of the voice: the one of the page, or English while the Spanish one is not recorded. */
  voice: Lang;
  seconds: number;
  chapters: Chapter[];
  captions: { lang: Lang; src: string }[];
};

/** `src/lib/videos.json` has every finished video; `bytes` is 0 when its file is not in the site. */
const recorded = list as Record<string, Partial<Record<Lang, Recorded>>>;
/** `src/lib/youtube.json` has the id of each video on YouTube: the text after `watch?v=` in its address. */
const published = youtube as Record<string, Partial<Record<Lang, string>>>;

/** Whether the page can play this version: from YouTube or from its own file. */
const plays = (name: string, lang: Lang) => Boolean(recorded[name]?.[lang] && (published[name]?.[lang] || recorded[name]?.[lang]?.bytes));

/** A video in the language of the page; `null` when there is nothing to play yet. */
export function getVideo(name: string, lang: Lang): Video | null {
  const voice: Lang = plays(name, lang) ? lang : 'en';
  const video = recorded[name]?.[voice];
  if (!video || !plays(name, voice)) return null;
  const file = (end: string) => withBasePath(`/videos/${name}.${voice}.${end}`);
  return {
    src: video.bytes ? file('mp4') : null,
    youtube: published[name]?.[voice] || null,
    poster: file('jpg'),
    voice,
    seconds: video.seconds,
    chapters: video.chapters ?? [],
    captions: (['en', 'es'] as const).map((caption) => ({ lang: caption, src: file(`cc-${caption}.vtt`) })),
  };
}

/** 592 seconds are `9:52`. */
export function clock(seconds: number): string {
  const whole = Math.floor(seconds);
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
}
