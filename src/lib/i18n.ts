import { defineI18n } from 'fumadocs-core/i18n';

/**
 * English is the master language, at `/`. Spanish is its mirror, at `/es`. A Spanish page is the file of the English
 * page with `.es` before the extension (`roadmap.es.mdx`, `meta.es.json`); a page with no translation shows English.
 * The site is a static export with no middleware, so each language has its own route tree (`app/(en)`, `app/(es)/es`).
 */
export const i18n = defineI18n({
  defaultLanguage: 'en',
  languages: ['en', 'es'],
  hideLocale: 'default-locale',
  parser: 'dot',
});

export type Lang = (typeof i18n.languages)[number];

/** A path of the site in a language: `/docs` stays `/docs` in English and is `/es/docs` in Spanish. */
export function localize(lang: Lang, path: string): string {
  if (lang === i18n.defaultLanguage) return path;
  return path === '/' ? `/${lang}/` : `/${lang}${path}`;
}

/** In a text of both languages, the one of `lang`. */
export type Text = Record<Lang, string>;
