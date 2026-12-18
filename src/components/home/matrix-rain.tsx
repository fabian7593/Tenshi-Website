'use client';
import { useEffect, useRef } from 'react';
import { ANGEL_WORDS } from './angel-words';
import { PRODUCT_TERMS } from './product-terms';

/**
 * The hero rain: words rising from the bottom to the top, in three depths (far: small, dim and slow;
 * near: larger, brighter and faster). Two sets of words:
 * - `product`: the real names of what Tenshi already does (JWT, RAG, MCP...), with 天使 leading some
 *   columns; each letter sits under the other, like the rain of the film.
 * - `angel`: "angel" in more than 90 languages; words that are not Japanese or Korean are turned to
 *   read upwards, so no script is broken.
 * Words come from a shuffled deck: none repeats until all have been shown. Every letter and word is
 * drawn once into a small image shared by all the columns, and then only moved, so the motion stays
 * smooth. It follows the
 * theme and stops moving when the visitor asks for reduced motion.
 */
export type RainVariant = 'product' | 'angel';

type Word = { text: string; upright: boolean };
type Tone = 'head' | 'trail' | 'pink';
type Sprite = { img: HTMLCanvasElement; w: number; h: number; pad: number };
type Cell = { text: string; rotated: boolean; h: number; sprites: Partial<Record<Tone, Sprite>> };
type Column = { li: number; x: number; y: number; v: number; cells: Cell[]; len: number; pink: boolean };
type Segmenter = new (locale?: string, options?: object) => { segment(s: string): Iterable<{ segment: string }> };

const LAYERS = [
  { fs: 10, alpha: 0.16, speed: [22, 34], gap: 30 },
  { fs: 13, alpha: 0.28, speed: [36, 54], gap: 46 },
  { fs: 17, alpha: 0.46, speed: [56, 82], gap: 72 },
] as const;
const HEAD_KANJI: Word = { text: '天使', upright: true };

function wordsFor(variant: RainVariant): Word[] {
  if (variant === 'angel') return ANGEL_WORDS.map((w) => ({ text: w.text, upright: !!w.upright }));
  return PRODUCT_TERMS.map((t) => ({ text: t.toUpperCase(), upright: true }));
}

function graphemes(text: string): string[] {
  const Seg = (Intl as unknown as { Segmenter?: Segmenter }).Segmenter;
  if (Seg) return Array.from(new Seg(undefined, { granularity: 'grapheme' }).segment(text), (s) => s.segment);
  return Array.from(text);
}

function shuffled<T>(list: T[]): T[] {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function MatrixRain({ className, variant = 'product' }: { className?: string; variant?: RainVariant }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    const ctx = cv?.getContext('2d');
    if (!cv || !ctx) return;
    const words = wordsFor(variant);
    const root = document.documentElement;
    const cssFamily = (name: string, fallback: string) =>
      `${getComputedStyle(root).getPropertyValue(name).trim() || fallback}, "Noto Sans JP", "Yu Gothic", "Malgun Gothic", "Nirmala UI", "Segoe UI", sans-serif`;
    const family =
      variant === 'product' ? cssFamily('--font-jetbrains', 'monospace') : cssFamily('--font-inter', 'sans-serif');

    let deck: Word[] = [];
    let lastWord = '';
    const nextWord = () => {
      if (deck.length === 0) {
        deck = shuffled(words);
        if (deck[deck.length - 1]?.text === lastWord) deck.reverse();
      }
      const w = deck.pop()!;
      lastWord = w.text;
      return w;
    };

    let dpr = 1;
    let light = false;
    let spriteVersion = 0;
    const measure = document.createElement('canvas').getContext('2d')!;
    // one image per letter or word, shared by every column: new columns reuse them instead of drawing again
    const cache = new Map<string, Sprite>();
    const spriteFor = (text: string, li: number, tone: Tone, rotated: boolean) => {
      const key = `${li}|${tone}|${rotated ? 1 : 0}|${text}`;
      let s = cache.get(key);
      if (!s) {
        s = makeSprite(text, li, tone, rotated);
        cache.set(key, s);
      }
      return s;
    };

    const makeSprite = (text: string, li: number, tone: Tone, rotated: boolean): Sprite => {
      const fs = LAYERS[li].fs;
      const font = `600 ${fs}px ${family}`;
      measure.font = font;
      const textW = Math.ceil(measure.measureText(text).width);
      const glow = tone === 'head' && !light;
      const pad = glow ? Math.ceil(fs * 0.6) : 2;
      const w = (rotated ? Math.ceil(fs * 1.5) : Math.max(textW, fs)) + pad * 2;
      const h = (rotated ? textW + 2 : Math.ceil(fs * 1.3)) + pad * 2;
      const img = document.createElement('canvas');
      img.width = Math.ceil(w * dpr);
      img.height = Math.ceil(h * dpr);
      const g = img.getContext('2d')!;
      g.scale(dpr, dpr);
      g.font = font;
      g.textBaseline = 'middle';
      const colors = light
        ? { head: '#0B1220', trail: '#0284C7', pink: '#BE185D' }
        : { head: '#E0F7FF', trail: '#38BDF8', pink: '#F472B6' };
      g.fillStyle = colors[tone];
      if (glow) {
        g.shadowColor = 'rgba(56,189,248,0.9)';
        g.shadowBlur = fs * 0.55;
      }
      if (rotated) {
        g.translate(w / 2, h - pad - 1);
        g.rotate(-Math.PI / 2);
        g.textAlign = 'left';
        g.fillText(text, 0, 0);
      } else {
        g.textAlign = 'center';
        g.fillText(text, w / 2, h / 2);
      }
      return { img, w, h, pad };
    };

    const cellsFor = (list: Word[], li: number): Cell[] => {
      const fs = LAYERS[li].fs;
      const step = Math.ceil(fs * 1.3);
      const cells: Cell[] = [];
      list.forEach((word, k) => {
        if (k > 0) cells.push({ text: ' ', rotated: false, h: step * 1.6, sprites: {} });
        if (word.upright) {
          for (const ch of graphemes(word.text)) cells.push({ text: ch, rotated: false, h: step, sprites: {} });
        } else {
          measure.font = `600 ${fs}px ${family}`;
          const h = Math.ceil(measure.measureText(word.text).width) + fs;
          cells.push({ text: word.text, rotated: true, h, sprites: {} });
        }
      });
      return cells;
    };

    const newColumnWords = (): Word[] => {
      if (variant === 'product') {
        const list = [nextWord()];
        if (Math.random() < 0.45) list.push(nextWord());
        if (Math.random() < 0.18) list.unshift(HEAD_KANJI);
        return list;
      }
      const list = [nextWord(), nextWord()];
      if (Math.random() < 0.4) list.push(nextWord());
      return list;
    };

    let W = 0;
    let H = 0;
    let cols: Column[] = [];
    const fill = (col: Column, startY: number) => {
      col.cells = cellsFor(newColumnWords(), col.li);
      col.len = col.cells.reduce((s, c) => s + c.h, 0);
      col.y = startY;
      col.pink = Math.random() < 0.12;
    };

    const build = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      W = cv.clientWidth;
      H = cv.clientHeight;
      cv.width = Math.max(1, Math.round(W * dpr));
      cv.height = Math.max(1, Math.round(H * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      spriteVersion++;
      cols = [];
      LAYERS.forEach((L, li) => {
        const offset = (L.gap / 3) * li;
        for (let x = offset + L.gap / 2; x < W; x += L.gap) {
          const v = L.speed[0] + Math.random() * (L.speed[1] - L.speed[0]);
          const col: Column = { li, x: Math.round(x), y: 0, v, cells: [], len: 0, pink: false };
          fill(col, Math.random() * (H + 200) - 100);
          cols.push(col);
        }
      });
    };

    let drawnVersion = -1;
    const draw = (dt: number) => {
      const isLight = !root.classList.contains('dark');
      if (isLight !== light) {
        light = isLight;
        spriteVersion++;
      }
      if (drawnVersion !== spriteVersion) {
        cache.clear();
        for (const col of cols) for (const c of col.cells) c.sprites = {};
        drawnVersion = spriteVersion;
      }
      const themeMul = light ? 0.8 : 1;
      ctx.clearRect(0, 0, W, H);
      for (const col of cols) {
        col.y -= col.v * dt;
        if (col.y + col.len < 0) fill(col, H + Math.random() * H * 0.25);
        const L = LAYERS[col.li];
        const n = col.cells.length;
        let y = col.y;
        for (let i = 0; i < n; i++) {
          const cell = col.cells[i];
          if (y > H) break;
          if (cell.text !== ' ' && y + cell.h > 0) {
            const tone: Tone = i === 0 ? 'head' : col.pink ? 'pink' : 'trail';
            const s = (cell.sprites[tone] ??= spriteFor(cell.text, col.li, tone, cell.rotated));
            ctx.globalAlpha = themeMul * L.alpha * (i === 0 ? 1 : 0.85 * Math.pow(1 - i / n, 1.25));
            ctx.drawImage(s.img, col.x - s.w / 2, y - s.pad, s.w, s.h);
          }
          y += cell.h;
        }
      }
      ctx.globalAlpha = 1;
    };

    let raf = 0;
    let last = 0;
    const loop = (now: number) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      draw(dt);
      raf = requestAnimationFrame(loop);
    };
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const run = () => {
      cancelAnimationFrame(raf);
      last = 0;
      if (mq.matches) draw(0);
      else raf = requestAnimationFrame(loop);
    };
    const theme = new MutationObserver(() => {
      if (mq.matches) draw(0);
    });
    const ro = new ResizeObserver(() => {
      if (cv.clientWidth !== W || cv.clientHeight !== H) {
        build();
        if (mq.matches) draw(0);
      }
    });

    build();
    run();
    // the web fonts may arrive after the first frame: draw the words again with them
    document.fonts?.ready.then(() => {
      spriteVersion++;
    });
    mq.addEventListener('change', run);
    theme.observe(root, { attributes: true, attributeFilter: ['class'] });
    ro.observe(cv);
    return () => {
      cancelAnimationFrame(raf);
      mq.removeEventListener('change', run);
      theme.disconnect();
      ro.disconnect();
    };
  }, [variant]);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
