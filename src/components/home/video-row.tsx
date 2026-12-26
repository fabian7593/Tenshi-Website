import { clock } from '@/lib/videos';

const ROW = 'flex w-full items-baseline gap-3 rounded-[10px] border border-fd-border bg-fd-background px-3 py-2.5 text-left';

/** One line of the list beside a player: its number, its words and, on the right, a time. Without `onPick` it is only text. */
export function VideoRow({ n, text, seconds, picked, onPick }: { n: number; text: string; seconds?: number; picked?: boolean; onPick?: () => void }) {
  const words = (
    <>
      <span className="font-mono text-[13px] text-fd-primary">{String(n).padStart(2, '0')}</span>
      <span className="font-semibold">{text}</span>
    </>
  );
  if (!onPick) return <div className={ROW}>{words}</div>;
  return (
    <button type="button" aria-pressed={picked} onClick={onPick} className={`cursor-pointer transition-colors hover:border-fd-primary aria-pressed:border-fd-primary ${ROW}`}>
      {words}
      {seconds === undefined ? null : <span className="ml-auto font-mono text-[13px] text-fd-muted-foreground">{clock(seconds)}</span>}
    </button>
  );
}
