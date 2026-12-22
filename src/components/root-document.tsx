import { Inter, JetBrains_Mono, Unbounded } from 'next/font/google';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Provider } from '@/components/provider';
import { getDictionary } from '@/lib/dictionary';
import type { Lang } from '@/lib/i18n';
import { siteUrl } from '@/lib/shared';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const unbounded = Unbounded({ subsets: ['latin'], weight: ['600', '800'], variable: '--font-unbounded' });
const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains' });

/** The `<html>` of a language. Each language has its own root layout, so the page says which language it is in. */
export function RootDocument({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <html
      lang={lang}
      className={`${inter.className} ${inter.variable} ${unbounded.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col">
        <Provider lang={lang}>{children}</Provider>
      </body>
    </html>
  );
}

export function siteMetadata(lang: Lang): Metadata {
  const t = getDictionary(lang).meta;
  return {
    // the social images of the docs (`/og/docs/...`) are resolved from here, base path included
    metadataBase: new URL(`${siteUrl}/`),
    title: { default: t.title, template: '%s | Tenshi' },
    description: t.description,
  };
}
