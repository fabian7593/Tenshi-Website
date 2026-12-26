# Tenshi Website

**Sitio publicado: [fabian7593.github.io/Tenshi-Website](https://fabian7593.github.io/Tenshi-Website/)**

[English](README.md) · **Español**

El sitio del producto y de la documentación de [Tenshi](https://github.com/fabian7593/Tenshi-Backend), el framework
de SaaS con IA. Está hecho con Next.js y Fumadocs y se exporta como sitio estático.

> **Estado: Tenshi 2.3.0 y su plugin de Claude Code ya salieron (fase 5).** La página de inicio, la documentación de los dos
> repositorios de código y el curso están listos, en inglés (`/`) y en español (`/es`). La app se muestra paso a paso en
> imágenes, en los dos idiomas, y sigue el resto de los videos. Mira
> el [roadmap](content/docs/roadmap.mdx).

## Los repositorios de Tenshi

| Repositorio | Qué es |
| --- | --- |
| [Tenshi-Backend](https://github.com/fabian7593/Tenshi-Backend) | La API: Express, TypeORM y MariaDB, MySQL, PostgreSQL o SQL Server, los módulos, el generador y los skills |
| [Tenshi-Frontend](https://github.com/fabian7593/Tenshi-Frontend) | La app: Next.js, React y Tailwind, todas las pantallas, en cinco idiomas |
| [Tenshi-Website](https://github.com/fabian7593/Tenshi-Website) | Este sitio: la documentación de los dos repositorios, el curso, el roadmap y los videos |

## Inicio rápido

Necesitas Node.js 22.13 o más nuevo.

```bash
npm ci           # instala
npm run dev      # http://localhost:3000
npm run build    # sitio estático en out/
```

`dev` y `build` copian primero las guías de los dos repositorios de código (`npm run sync-docs`; necesita git y
red). Para leer otra rama o una copia local, define `TENSHI_BACKEND_REF`, `TENSHI_FRONTEND_REF`,
`TENSHI_BACKEND_DIR` o `TENSHI_FRONTEND_DIR`; mira [la spec](specs/001-site.md#how-the-docs-are-copied).

## Publicación

[`.github/workflows/pages.yml`](.github/workflows/pages.yml) compila el sitio y lo publica en GitHub Pages con cada
push a `main`, cuando lo corres a mano y una vez al día, para que las guías copiadas estén al día. GitHub Pages lo
sirve bajo `/Tenshi-Website`: el workflow define `PAGES_BASE_PATH` y `PAGES_SITE_URL`, y una compilación local sin
ellas queda en `/`. Para probar en local la compilación de GitHub Pages:

```bash
PAGES_BASE_PATH=/Tenshi-Website npm run build
```

## Dónde está cada cosa

| Ruta | Qué contiene |
| --- | --- |
| `content/docs/` | Las páginas de este sitio; `backend/` y `frontend/` se copian al construir y no se suben |
| `src/app/` | Las rutas de cada idioma (`(en)` en `/`, `(es)` en `/es`), la búsqueda, `llms.txt`, `llms-full.txt` y el Markdown de cada página |
| `src/components/` | El diamante, la lluvia del hero, las secciones del inicio y el curso |
| `src/lib/lessons.ts` | Las diez lecciones del curso y la especial |
| `src/lib/dictionary.ts` | Los textos de las pantallas del sitio, en inglés y en español |
| `scripts/sync-docs.mjs` | Copia las guías de los repositorios de código |
| `specs/` | Qué debe hacer el sitio y por qué |
| `docs/en/`, `docs/es/` | Guías sobre el propio sitio, como la [guía de videos](docs/es/VIDEO-GUIDE.md) |
| `design/prototype/` | El marcado de referencia de la dirección visual propuesta |

## Reglas

- El inglés es el maestro; cada página tiene su espejo en español.
- La documentación empieza en la versión 2.1. No se publica nada más viejo.
- Ningún secreto, dato personal ni ruta local en ningún archivo.

## Licencia

[Apache-2.0](LICENSE).
