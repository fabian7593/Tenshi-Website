/**
 * The Tenshi diamond, drawn in code: the same lines and glow as the app (Tenshi Frontend).
 * The stroke keeps its width at any size (vector-effect), so small icons stay sharp.
 */
const DIAMOND_PATH =
  'M24.2 7.2H93M98.5 7.2h8.3M24.2 7.2 5.5 35.2M106.8 7.2l16.4 28M5.5 35.2h28.8M43.2 35.2h58.1M107.2 35.2h16M24.2 7.2l19 28L64.5 7.2 84 35.2l22.8-28M5.5 35.2l41.3 54.8M51.3 96.6l11.9 16.9M123.2 35.2l-60 78.3M43.2 35.2l20 78.3M84 35.2l-4.3 16.8M78.3 59.2l-15.1 54.3';

export function DiamondMark({
  size = 28,
  glow = 'soft',
  className,
}: {
  size?: number;
  glow?: 'soft' | 'strong';
  className?: string;
}) {
  const stroke = Math.max(1.8, size / 26);
  const filter =
    glow === 'strong'
      ? 'drop-shadow(0 0 1px var(--tenshi-glow)) drop-shadow(0 0 3px var(--tenshi-glow)) drop-shadow(0 0 14px var(--tenshi-halo))'
      : 'drop-shadow(0 0 1px var(--tenshi-glow)) drop-shadow(0 0 1.5px var(--tenshi-glow))';
  return (
    <svg
      viewBox="2 4 124.5 113"
      width={size}
      height={Math.round((size * 113) / 124.5)}
      aria-hidden="true"
      className={className}
      style={{ fill: 'none', stroke: 'var(--tenshi-logo)', filter }}
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path vectorEffect="non-scaling-stroke" d={DIAMOND_PATH} />
    </svg>
  );
}
