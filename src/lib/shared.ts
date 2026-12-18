export const appName = 'Tenshi';
export const docsRoute = '/docs';
export const docsImageRoute = '/og/docs';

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
