import { llms, loader } from 'fumadocs-core/source';
import { i18n } from './i18n';
import { docsRoute, withBasePath } from './shared';
import { defineDocs } from 'fumadocs-mdx/macro';
import { applyMdxPreset } from 'fumadocs-mdx/config';
import { metaSchema, pageSchema } from 'fumadocs-core/source/schema';
import { z } from 'zod';
import { remarkDiagrams } from './remark-diagrams';

const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    // editUrl: the page in its own repository, for the pages copied from Tenshi Backend and Tenshi Frontend
    schema: pageSchema.extend({ editUrl: z.string().url().optional() }),
    // the copied guides may name a language the highlighter does not know (caddyfile...): show it as plain text
    mdxOptions: applyMdxPreset({ remarkPlugins: [remarkDiagrams], rehypeCodeOptions: { fallbackLanguage: 'text' } }),
  },
  meta: {
    schema: metaSchema,
  },
});

// See https://fumadocs.dev/docs/headless/source-api for more info. English pages are at /docs, Spanish at /es/docs.
export const source = loader(docs.toFumadocsSource(), {
  baseUrl: docsRoute,
  i18n,
  plugins: [],
});

// the links written into llms.txt are plain text: with a base path (GitHub Pages) they must carry it
export const docsLlms = llms(source, {
  renderPage: async (page) => `# ${page.data.title} (${withBasePath(page.url)})
${page.data.description ? `\n${page.data.description}\n` : ''}
${await page.data.getText('processed')}`,
  // link to the files under `/llms.mdx`
  renderUrl: (item) => withBasePath(/^\/.*\.(md|txt)$/.test(item.url) ? `/llms.mdx${item.url}` : item.url),
});
