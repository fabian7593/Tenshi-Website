import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { DiamondMark } from '@/components/diamond-mark';
import { currentVersion, repos } from './shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <span className="flex items-center gap-2.5">
          <DiamondMark size={26} />
          <span className="font-display text-[17px] font-extrabold tracking-[.08em]">TENSHI</span>
          <span className="rounded-full border border-fd-border px-2 py-0.5 font-mono text-xs text-fd-muted-foreground">
            v{currentVersion}
          </span>
        </span>
      ),
    },
    links: [
      { text: 'Docs', url: '/docs' },
      { text: 'Learn', url: '/learn' },
      { text: 'Features', url: '/#modules' },
      { text: 'SaaS models', url: '/#shapes' },
      { text: 'Roadmap', url: '/#roadmap' },
    ],
    githubUrl: repos.backend,
  };
}
