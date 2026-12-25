'use client';
import { useState } from 'react';
import { VideoPlayer } from '@/components/video-player';
import type { Lang } from '@/lib/i18n';
import { getVideo } from '@/lib/videos';

/** One video inside a page of the docs: `<SiteVideo name="create-a-saas" title="Create a SaaS" />`. Nothing is drawn until it is published. */
export function SiteVideo({ name, title, lang }: { name: string; title: string; lang: Lang }) {
  const [from, setFrom] = useState<number | null>(null);
  const video = getVideo(name, lang);
  if (!video) return null;
  return <VideoPlayer video={video} title={title} lang={lang} from={from} onPlay={() => setFrom(0)} className="not-prose my-6" />;
}
