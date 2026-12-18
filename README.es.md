# Tenshi Website

[English](README.md) · **Español**

El sitio del producto y de la documentación de [Tenshi](https://github.com/fabian7593/Tenshi-Backend), el framework
de SaaS con IA. Está hecho con Next.js y Fumadocs y se exporta como sitio estático.

> **Estado: fase 5 iniciada.** La marca, el hero y las primeras páginas están listos. La documentación de los dos
> repositorios de código se leerá de sus carpetas `docs/` al construir el sitio. Mira el
> [roadmap](content/docs/roadmap.mdx).

## Los repositorios de Tenshi

| Repositorio | Qué es |
| --- | --- |
| [Tenshi-Backend](https://github.com/fabian7593/Tenshi-Backend) | La API: Express, TypeORM y MariaDB o MySQL, los módulos, el generador y los skills |
| [Tenshi-Frontend](https://github.com/fabian7593/Tenshi-Frontend) | La app: Next.js, React y Tailwind, todas las pantallas, en cinco idiomas |
| [Tenshi-Website](https://github.com/fabian7593/Tenshi-Website) | Este sitio: la documentación de los dos repositorios, el curso, el roadmap y los videos |

## Inicio rápido

Necesitas Node.js 22.13 o más nuevo.

```bash
npm ci           # instala
npm run dev      # http://localhost:3000
npm run build    # sitio estático en out/
```

## Dónde está cada cosa

| Ruta | Qué contiene |
| --- | --- |
| `content/docs/` | Las páginas de este sitio (la documentación de los repositorios de código no se copia aquí) |
| `src/app/` | Las rutas: inicio, documentación, búsqueda, `llms.txt`, `llms-full.txt` y el Markdown de cada página |
| `src/components/` | El diamante, la lluvia del hero y los componentes de las páginas |
| `specs/` | Qué debe hacer el sitio y por qué |
| `docs/en/`, `docs/es/` | Guías sobre el propio sitio, como la [guía de videos](docs/es/VIDEO-GUIDE.md) |
| `design/prototype/` | El marcado de referencia de la dirección visual propuesta |

## Reglas

- El inglés es el maestro; cada página tiene su espejo en español.
- La documentación empieza en la versión 2.1. No se publica nada más viejo.
- Ningún secreto, dato personal ni ruta local en ningún archivo.

## Licencia

[Apache-2.0](LICENSE).
