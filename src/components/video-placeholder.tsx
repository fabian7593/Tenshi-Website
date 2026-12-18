import { getDictionary } from '@/lib/dictionary';
import type { Lang } from '@/lib/i18n';
import { DiamondMark } from './diamond-mark';

/**
 * The place of a video that is not recorded yet: the diamond, a play mark and what the video will be. When the video
 * exists, this becomes the player.
 */
export function VideoPlaceholder({
  caption,
  label,
  lang,
  className = '',
}: {
  caption: string;
  label?: string;
  lang: Lang;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={`${caption}. ${getDictionary(lang).video.notRecorded}`}
      className={`relative grid aspect-video place-items-center overflow-hidden rounded-2xl border border-[#1f2836] bg-[#05070a] ${className}`}
    >
      <span className="absolute opacity-20 [--tenshi-logo:#38bdf8] [--tenshi-glow:rgb(59_130_246/.95)] [--tenshi-halo:rgb(56_189_248/.35)]">
        <DiamondMark size={300} glow="strong" />
      </span>
      <span className="relative grid size-20 place-items-center rounded-full bg-[#38bdf8] text-[#04121c] shadow-[0_0_40px_rgb(56_189_248/.55)]">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M7 4v16l13-8z" />
        </svg>
      </span>
      {label ? <span className="absolute left-5 top-4 font-mono text-[13px] text-[#38bdf8]">{label}</span> : null}
      <span className="absolute bottom-4 left-5 right-5 text-sm font-semibold text-[#e6edf5]">{caption}</span>
    </div>
  );
}
