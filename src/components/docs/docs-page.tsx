import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
  MarkdownCopyButton,
  ViewOptionsPopover,
} from 'fumadocs-ui/layouts/docs/page';
import { createRelativeLink } from 'fumadocs-ui/mdx';
import { Diagram } from '@/components/docs/diagram';
import { SiteVideo } from '@/components/docs/site-video';
import { getMDXComponents } from '@/components/mdx';
import type { Lang } from '@/lib/i18n';
import { getPageImageUrl, gitConfig, withBasePath } from '@/lib/shared';
import { source } from '@/lib/source';

/** A page of the docs in a language. Both route trees (`/docs` and `/es/docs`) render it. */
export async function DocsPageView({ lang, slug }: { lang: Lang; slug?: string[] }) {
  const page = source.getPage(slug, lang);
  if (!page) notFound();

  const { body: MDX, toc } = await page.data.load();
  // fetched by the copy button and opened by "View as Markdown": a plain address, so it needs the base path
  const markdownUrl = withBasePath(`/llms.mdx${page.url}.md`);
  // the loader keeps the path without the language: the Spanish file of `roadmap.mdx` is `roadmap.es.mdx`
  const file = lang === 'en' ? page.path : page.path.replace(/\.(mdx?)$/, `.${lang}.$1`);

  return (
    <DocsPage toc={toc} full={page.data.full}>
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription className="mb-0">{page.data.description}</DocsDescription>
      <div className="flex flex-row items-center gap-2 border-b pb-6">
        <MarkdownCopyButton markdownUrl={markdownUrl} />
        <ViewOptionsPopover
          markdownUrl={markdownUrl}
          githubUrl={
            page.data.editUrl ??
            `https://github.com/${gitConfig.user}/${gitConfig.repo}/blob/${gitConfig.branch}/content/docs/${encodeURI(file)}`
          }
        />
      </div>
      <DocsBody>
        <MDX
          components={getMDXComponents({
            // links to other pages by their relative file path, resolved in the same language
            a: createRelativeLink(source, page),
            // the ```mermaid blocks (src/lib/remark-diagrams.ts)
            Diagram: (props) => <Diagram {...props} lang={lang} />,
            SiteVideo: (props: { name: string; title: string }) => <SiteVideo {...props} lang={lang} />,
          })}
        />
      </DocsBody>
    </DocsPage>
  );
}

export function docsStaticParams(lang: Lang) {
  return source.getPages(lang).map((page) => ({ slug: page.slugs }));
}

export function docsMetadata(lang: Lang, slug?: string[]): Metadata {
  const page = source.getPage(slug, lang);
  if (!page) notFound();
  return {
    title: page.data.title,
    description: page.data.description,
    openGraph: { images: getPageImageUrl(page).url },
  };
}
