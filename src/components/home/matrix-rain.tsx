'use client';
import { useEffect, useRef } from 'react';

/**
 * The hero rain: kanji with positive meanings, katakana and, now and then, 777, rising from the
 * bottom to the top. Three depths (far, middle, near) give it volume. It stops moving when the
 * visitor asks for reduced motion, and it reads the theme from the <html> class.
 */
const KANA = 'ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ';
// love, angel, victory, perseverance, fighting spirit, hope, courage, dream, light, strength,
// conviction, gratitude, peace, luck, success, future, heart, soul, freedom, harmony, creation,
// bond, effort, joy, passion, infinity, shine, wisdom
const WORDS = ['愛', '天使', '勝利', '忍耐', '闘志', '希望', '勇気', '夢', '光', '力', '信念', '感謝', '平和', '幸運', '成功', '未来', '心', '魂', '自由', '調和', '創造', '絆', '努力', '喜', '情熱', '無限', '輝', '知恵'];
const KANJI = WORDS.join('');
const LAYERS = [
  { fs: 11, alpha: 0.3, speed: [40, 75], density: 0.6 },
  { fs: 17, alpha: 0.6, speed: [75, 130], density: 0.45 },
  { fs: 27, alpha: 1, speed: [130, 220], density: 0.28 },
] as const;

type Column = { li: number; x: number; y: number; v: number; trail: string[]; pink: boolean };

const pick = (t: string | string[]) => t[Math.floor(Math.random() * t.length)];
const glyph = () => (Math.random() < 0.6 ? pick(KANA) : pick(KANJI));
function makeTrail(n: number) {
  const t: string[] = [];
  while (t.length < n) {
    const r = Math.random();
    if (r < 0.12) t.push(...pick(WORDS).split(''));
    else if (r < 0.135) t.push('7', '7', '7');
    else t.push(glyph());
  }
  return t.slice(0, n);
}

export function MatrixRain({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    const ctx = cv?.getContext('2d');
    if (!cv || !ctx) return;
    let W = 0;
    let H = 0;
    let cols: Column[] = [];
    let raf = 0;
    let last = 0;

    const build = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      W = cv.clientWidth;
      H = cv.clientHeight;
      cv.width = Math.max(1, Math.round(W * dpr));
      cv.height = Math.max(1, Math.round(H * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = [];
      LAYERS.forEach((L, li) => {
        for (let i = 0; i < Math.ceil(W / L.fs); i++) {
          if (Math.random() > L.density) continue;
          cols.push({
            li,
            x: i * L.fs + L.fs / 2,
            y: Math.random() * H * 1.3,
            v: L.speed[0] + Math.random() * (L.speed[1] - L.speed[0]),
            trail: makeTrail(6 + Math.floor(Math.random() * 20)),
            pink: Math.random() < 0.12,
          });
        }
      });
    };

    const draw = (dt: number) => {
      const light = !document.documentElement.classList.contains('dark');
      const trailC = light ? '2,132,199' : '56,189,248';
      const pinkC = light ? '190,24,93' : '244,114,182';
      const headC = light ? '11,18,32' : '224,247,255';
      ctx.clearRect(0, 0, W, H);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      let layer = -1;
      for (const col of cols) {
        const L = LAYERS[col.li];
        if (col.li !== layer) {
          layer = col.li;
          ctx.font = `700 ${L.fs}px "Noto Sans JP", "Yu Gothic", Meiryo, monospace`;
        }
        col.y -= col.v * dt;
        const head = Math.round(col.y / L.fs) * L.fs;
        const n = col.trail.length;
        if (head + n * L.fs < 0) {
          col.y = H + Math.random() * H * 0.5;
          col.trail = makeTrail(n);
          continue;
        }
        if (Math.random() < 0.08) col.trail[1 + Math.floor(Math.random() * (n - 1))] = glyph();
        for (let k = n - 1; k >= 0; k--) {
          const y = head + k * L.fs;
          if (y < -L.fs || y > H + L.fs) continue;
          if (k === 0) {
            ctx.shadowColor = light ? 'transparent' : 'rgba(56,189,248,0.95)';
            ctx.shadowBlur = L.fs * 0.7;
            ctx.fillStyle = `rgba(${headC},${L.alpha})`;
          } else {
            ctx.shadowBlur = 0;
            ctx.fillStyle = `rgba(${col.pink ? pinkC : trailC},${(L.alpha * (1 - k / n) * 0.9).toFixed(3)})`;
          }
          ctx.fillText(col.trail[k], col.x, y);
        }
      }
      ctx.shadowBlur = 0;
    };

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
    mq.addEventListener('change', run);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    ro.observe(cv);
    return () => {
      cancelAnimationFrame(raf);
      mq.removeEventListener('change', run);
      theme.disconnect();
      ro.disconnect();
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
