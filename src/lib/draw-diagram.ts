import { createMermaid } from 'mermaid';
import inter from './diagram-font.json';

/**
 * Draws the diagrams of the guides while the site is built, so the visitor gets a picture and no code to run. The colors
 * are CSS variables (`--mermaid-*`, in global.css), so one drawing serves the light and the dark theme.
 *
 * diagram-font.json has the width of the letters of the site's font, to give each box its size without a browser. Made with
 * `npx mermaid font-table <Inter latin .woff2 of .next/static/media> --weight 400,700 --family Inter`.
 */
const mermaid = createMermaid();
mermaid.initialize({
  securityLevel: 'strict',
  theme: 'base',
  fontFamily: 'Inter, sans-serif',
  fontTables: [inter as { format: 1 } & typeof inter],
});

/** A drawing wider than this is hard to read in the column of the guides, even scrolling. */
const TOO_WIDE = 1100;

export type Drawing = { svg: string; width: number };

export async function drawDiagram(id: string, chart: string): Promise<Drawing> {
  const drawing = await mermaid.render(id, chart);
  if (drawing.width <= TOO_WIDE) return drawing;
  // A long row of boxes fits when it goes down instead of to the right
  const turned = chart.replace(/^(\s*(?:flowchart|graph)\s+)(?:LR|RL)\b/, '$1TB');
  return turned === chart ? drawing : mermaid.render(id, turned);
}
