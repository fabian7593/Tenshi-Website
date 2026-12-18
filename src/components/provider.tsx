'use client';
import SearchDialog from '@/components/search';
import { defineI18nUI } from 'fumadocs-ui/i18n';
import { RootProvider } from 'fumadocs-ui/provider/next';
import { type ReactNode } from 'react';
import { i18n, type Lang } from '@/lib/i18n';

/** The texts of the Fumadocs screens (search, table of contents, page actions...). English is built in. */
const i18nUI = defineI18nUI(i18n, {
  en: { displayName: 'English' },
  es: {
    displayName: 'Español',
    'Search(search trigger)': 'Buscar',
    'Search(search dialog)': 'Buscar',
    'Open Search(search trigger)(aria-label)': 'Abrir la búsqueda',
    'Close Search(search dialog)(aria-label)': 'Cerrar la búsqueda',
    'No results found(search dialog)': 'No hay resultados',
    'Search failed(search dialog)': 'La búsqueda falló',
    'Search failed, showing results for {query}(search dialog)': 'La búsqueda falló; resultados para {query}',
    'On this page(table of contents)': 'En esta página',
    'No Headings(table of contents)': 'Sin títulos',
    'Table of Contents(inline table of contents)': 'Contenido',
    'Next Page(pagination)': 'Siguiente',
    'Previous Page(pagination)': 'Anterior',
    'Last updated on(page footer)': 'Última actualización:',
    'Edit on GitHub(edit page)': 'Editar en GitHub',
    'Copy Markdown(page actions)': 'Copiar Markdown',
    'Copied Markdown(page actions)': 'Markdown copiado',
    'Open(page actions)': 'Abrir',
    'Open in GitHub(page actions)': 'Abrir en GitHub',
    'Open in Claude(page actions)': 'Abrir en Claude',
    'Open in ChatGPT(page actions)': 'Abrir en ChatGPT',
    'Open in Cursor(page actions)': 'Abrir en Cursor',
    'Open in Scira AI(page actions)': 'Abrir en Scira AI',
    'View as Markdown(page actions)': 'Ver como Markdown',
    'Read {url}, I want to ask questions about it.(page actions)': 'Lee {url}; quiero hacerte preguntas sobre esa página.',
    'Choose a language(language switcher)': 'Elige un idioma',
    'Language(language switcher)': 'Idioma',
    'Theme(site menu)': 'Tema',
    'Toggle Theme(theme switcher)(aria-label)': 'Cambiar el tema',
    'Light(theme switcher)(aria-label)': 'Claro',
    'Dark(theme switcher)(aria-label)': 'Oscuro',
    'System(theme switcher)(aria-label)': 'Sistema',
    'Toggle Menu(home layout header)(aria-label)': 'Abrir el menú',
    'Open Sidebar(aria-label)': 'Abrir la barra lateral',
    'Open Sidebar(sidebar)(aria-label)': 'Abrir la barra lateral',
    'Close Sidebar(aria-label)': 'Cerrar la barra lateral',
    'Close Sidebar(sidebar)(aria-label)': 'Cerrar la barra lateral',
    'Collapse Sidebar(sidebar)(aria-label)': 'Contraer la barra lateral',
    'Hide Sidebar(sidebar)': 'Ocultar la barra lateral',
    'Show Sidebar(sidebar)': 'Mostrar la barra lateral',
    'Copy Text(code block)(aria-label)': 'Copiar el texto',
    'Copied Text(code block)(aria-label)': 'Texto copiado',
    'Copy Anchor Link(heading anchor)(aria-label)': 'Copiar el enlace',
    'Copied Anchor Link(heading anchor)(aria-label)': 'Enlace copiado',
    'Copy Link(accordion)(aria-label)': 'Copiar el enlace',
    'Copied Link(accordion)(aria-label)': 'Enlace copiado',
    'Skip to Content(skip link)': 'Ir al contenido',
    'Options(aria-label)': 'Opciones',
    'Page Not Found(404 not found page)': 'Página no encontrada',
    'Back to Home(404 not found page)': 'Volver al inicio',
    'The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.(404 not found page)':
      'La página que buscas pudo moverse, cambiar de nombre o no estar disponible por ahora.',
  },
});

export function Provider({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <RootProvider i18n={i18nUI.provider(lang)} search={{ SearchDialog }} theme={{ defaultTheme: 'dark' }}>
      {children}
    </RootProvider>
  );
}
