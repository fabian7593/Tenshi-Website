import type { CSSProperties, ReactNode } from 'react';
import { getDictionary } from '@/lib/dictionary';
import { drawDiagram } from '@/lib/draw-diagram';
import type { Lang } from '@/lib/i18n';

const escape = (text: string) => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');

/** A diagram of a guide, drawn while the site is built. `children` is its code, shown below it, or alone if it fails. */
export async function Diagram({ id, title, chart, lang, children }: { id: string; title: string; chart: string; lang: Lang; children: ReactNode }) {
  const t = getDictionary(lang).diagram;
  const drawing = await drawDiagram(id, chart).catch((error: Error) => {
    console.warn(`The diagram of «${title}» (${lang}) cannot be drawn, its code is shown: ${error.message}`);
    return null;
  });
  if (!drawing) return children;

  const svg = drawing.svg
    .replace(/ aria-roledescription="[^"]*"/, ` aria-roledescription="${t.name}"`)
    .replace('<svg ', `<svg aria-label="${escape(title || t.name)}" `);
  return (
    <div className="diagram my-6">
      <div
        className="diagram-box"
        style={{ '--diagram-width': `${Math.ceil(drawing.width)}px` } as CSSProperties}
        dangerouslySetInnerHTML={{ __html: svg }}
      />
      <details>
        <summary>{t.code}</summary>
        {children}
      </details>
    </div>
  );
}
