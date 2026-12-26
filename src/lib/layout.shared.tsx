import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { DiamondMark } from '@/components/diamond-mark';
import { getDictionary } from './dictionary';
import { localize, type Lang } from './i18n';
import { currentVersion, repos } from './shared';

/**
 * The top bar of every page. The language switch appears on its own: the provider knows both languages. Inside the
 * docs (`inDocs`) only the Docs link stays: the others lead to the home page and take the reader out of the docs.
 */
export function baseOptions(lang: Lang, { inDocs = false }: { inDocs?: boolean } = {}): BaseLayoutProps {
  const t = getDictionary(lang).nav;
  const siteLinks = [
    { text: t.app, url: localize(lang, '/app') },
    { text: t.learn, url: localize(lang, '/learn') },
    { text: t.features, url: localize(lang, '/#modules') },
    { text: t.shapes, url: localize(lang, '/#shapes') },
    { text: t.roadmap, url: localize(lang, '/#roadmap') },
  ];
  return {
    nav: {
      url: localize(lang, '/'),
      title: (
        <span className="flex items-center gap-2.5">
          <DiamondMark size={26} />
          <span className="font-display text-[17px] font-extrabold tracking-[.08em]">TENSHI</span>
          {/* On a small laptop the links of the site need its place; inside the docs there is room. */}
          <span
            className={`rounded-full border border-fd-border px-2 py-0.5 font-mono text-xs text-fd-muted-foreground ${inDocs ? '' : 'lg:max-xl:hidden'}`}
          >
            v{currentVersion}
          </span>
        </span>
      ),
    },
    links: [{ text: t.docs, url: localize(lang, '/docs') }, ...(inDocs ? [] : siteLinks)],
    githubUrl: repos.backend,
  };
}
