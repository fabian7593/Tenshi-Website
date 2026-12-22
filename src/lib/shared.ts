export const appName = 'Tenshi';
export const docsRoute = '/docs';
export const docsImageRoute = '/og/docs';

/**
 * The path the site is served under: empty locally, `/Tenshi-Website` on GitHub Pages (see next.config.mjs). next/link
 * and the router add it on their own; a plain `<a>`, a fetch or a link written into a text file needs `withBasePath`.
 */
export const basePath = process.env.TENSHI_BASE_PATH ?? '';

/** The full address of the site, with the base path: the base of the social images. */
export const siteUrl = process.env.TENSHI_SITE_URL ?? 'http://localhost:3000';

/** `/llms.txt` becomes `/Tenshi-Website/llms.txt` on GitHub Pages. */
export function withBasePath(path: string): string {
  return `${basePath}${path}`;
}

/** The latest released version. The docs start here: nothing older is published. */
export const currentVersion = '2.1';

/** This site's own repository, used by "Edit on GitHub". */
export const gitConfig = {
  user: 'fabian7593',
  repo: 'Tenshi-Website',
  branch: 'main',
};

/** The three repositories of Tenshi. There is no GitHub organization yet. */
export const repos = {
  backend: 'https://github.com/fabian7593/Tenshi-Backend',
  frontend: 'https://github.com/fabian7593/Tenshi-Frontend',
  website: 'https://github.com/fabian7593/Tenshi-Website',
};

/** The social image of a docs page: `/og/docs/<page>/image.png`, with `es` first for a Spanish page. */
export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...(page.locale === 'es' ? ['es'] : []), ...page.slugs, 'image.png'];

  return { segments, url: `${docsImageRoute}/${segments.join('/')}` };
}
