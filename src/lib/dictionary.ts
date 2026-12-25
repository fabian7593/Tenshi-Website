import type { Lang } from './i18n';

/**
 * The texts of the site's own screens (the docs bring their own). English is the master; the Spanish entry must have
 * the same keys, which TypeScript checks. Spanish uses «tú» and «» quotes.
 */
const en = {
  meta: {
    title: 'Tenshi - the AI SaaS framework',
    description:
      'Login, roles, companies, plans, payments and AI with credits, already made as modules. Open source, Apache-2.0.',
  },
  nav: { docs: 'Docs', learn: 'Learn', features: 'Features', shapes: 'SaaS models', roadmap: 'Roadmap' },
  hero: {
    title: 'The AI SaaS framework',
    text: 'Login, roles, companies, plans, payments and AI with credits are already made, as modules you turn on or off. You write only what makes your product different.',
    getStarted: 'Get started',
    tour: 'The 6-minute tour',
    openSource: 'Open source · Apache-2.0',
    stack: 'TypeScript · Next.js',
    phase: 'now in phase 5',
  },
  copy: { copy: 'Copy', copied: 'Copied', label: 'Copy the command' },
  ways: {
    eyebrow: 'ONE TASK, THREE WAYS',
    title: 'Run a command, write a prompt, or let an agent do it',
    text: 'Most tasks have a command, a Claude Code skill that asks you what it needs, and soon an agent that plans the steps for you. Use the one that fits you.',
  },
  tour: {
    caption: 'Tenshi in 6 minutes',
    eyebrow: 'THE TOUR',
    title: 'All of Tenshi in one video',
  },
  clips: {
    eyebrow: 'THE REAL APP',
    title: 'See it working',
    text: 'Short clips, recorded in the real app with demo companies. They have no sound.',
    list: 'Pick a clip',
    play: 'Play',
    pause: 'Pause',
  },
  modules: {
    eyebrow: 'BATTERIES INCLUDED',
    title: 'Everything a SaaS needs. Already made.',
    text: 'Each part is a module you turn on or off in tenshi-config.json. Every card says whether its screens are ready or still being built.',
  },
  shapes: {
    eyebrow: 'SAAS MODELS',
    title: 'Pick the shape of your SaaS. Change it later.',
    choose: 'Which one do I choose? →',
  },
  spec: {
    eyebrow: 'SPEC-DRIVEN',
    title: 'Built spec first, documented to the last detail',
    text: 'Every feature of Tenshi starts as a spec and ends with tests and docs in English and Spanish. The same method works for your own features.',
  },
  learn: {
    eyebrow: 'LEARN',
    title: 'From zero to senior in ten lessons',
    text: 'And a special one on security. Each lesson has a short video, the guide and the tests to study, so you can explain every part in an interview.',
    start: 'Start the course',
  },
  roadmap: {
    eyebrow: 'ROADMAP',
    title: 'Built in the open, phase by phase',
    text: 'is out. The web grows in phases, and each one ends with tests, docs and a review of the real app.',
    backend: 'The backend',
    phase: 'Phase',
    all: 'The whole roadmap →',
  },
  repos: {
    view: 'View on GitHub →',
    backend: {
      title: 'The API',
      text: 'Express, TypeORM and MariaDB or MySQL. Your code lives in src/, the framework in tenshi/.',
    },
    frontend: {
      title: 'The app',
      text: 'Next.js, React and Tailwind: sign-in, companies, plans, chat and every screen, in five languages.',
    },
    website: {
      title: 'This site',
      text: 'The docs of both repos, the course and the roadmap. Docs for agents too: llms.txt and every page as Markdown.',
    },
  },
  footer: {
    title: 'Start in two commands',
    before: 'In Claude Code, the plugin asks what you want to sell, downloads the backend and the web, and leaves them running. By hand, the',
    guide: 'getting started guide',
    after: 'has every step.',
    ask: 'I want a SaaS for hair salons',
    videos: 'Videos',
  },
  course: {
    metaTitle: 'Learn Tenshi',
    metaDescription: 'A free course in ten lessons, from a request end to end to RAG, guardrails and agents, and a special one on security.',
    eyebrow: 'FREE COURSE · 10 LESSONS + SECURITY',
    title: 'Learn Tenshi, from a request to agents',
    progress: 'Your progress',
    progressLabel: 'Course progress',
    saved: 'Saved in this browser. No account needed.',
    lesson: 'Lesson',
    special: 'Special lesson',
    videoSoon: 'video coming soon',
    completed: 'Completed',
    markCompleted: 'Mark as completed',
    read: 'READ',
    tests: 'STUDY THE TESTS',
    explain: 'THEN YOU CAN EXPLAIN',
    list: 'THE LESSONS',
    listLabel: 'The lessons',
  },
  video: {
    notRecorded: 'The video is not recorded yet.',
    play: 'Play the video',
    otherVoice: 'In English, with captions in Spanish',
  },
  diagram: { name: 'Diagram', code: 'Code of the diagram' },
  notFound: { title: 'Page not found', text: 'This page does not exist or has moved.', home: 'Back to the home page' },
};

export type Dictionary = typeof en;

const es: Dictionary = {
  meta: {
    title: 'Tenshi - el framework de SaaS con IA',
    description:
      'Login, roles, empresas, planes, pagos e IA con créditos, ya hechos como módulos. Código abierto, Apache-2.0.',
  },
  nav: { docs: 'Docs', learn: 'Aprende', features: 'Funciones', shapes: 'Modelos de SaaS', roadmap: 'Roadmap' },
  hero: {
    title: 'El framework de SaaS con IA',
    text: 'El login, los roles, las empresas, los planes, los pagos y la IA con créditos ya están hechos, como módulos que enciendes o apagas. Tú escribes solo lo que hace distinto a tu producto.',
    getStarted: 'Empieza',
    tour: 'El recorrido de 6 minutos',
    openSource: 'Código abierto · Apache-2.0',
    stack: 'TypeScript · Next.js',
    phase: 'ahora en la fase 5',
  },
  copy: { copy: 'Copiar', copied: 'Copiado', label: 'Copiar el comando' },
  ways: {
    eyebrow: 'UNA TAREA, TRES FORMAS',
    title: 'Corre un comando, escribe un prompt o deja que lo haga un agente',
    text: 'Casi todas las tareas tienen un comando, un skill de Claude Code que te pregunta lo que necesita y, pronto, un agente que planea los pasos por ti. Usa la que te quede mejor.',
  },
  tour: {
    caption: 'Tenshi en 6 minutos',
    eyebrow: 'EL RECORRIDO',
    title: 'Todo Tenshi en un video',
  },
  clips: {
    eyebrow: 'LA APP REAL',
    title: 'Mírala funcionando',
    text: 'Clips cortos, grabados en la app real con empresas de ejemplo. No tienen sonido.',
    list: 'Elige un clip',
    play: 'Reproducir',
    pause: 'Pausar',
  },
  modules: {
    eyebrow: 'TODO INCLUIDO',
    title: 'Todo lo que un SaaS necesita. Ya hecho.',
    text: 'Cada parte es un módulo que enciendes o apagas en tenshi-config.json. Cada tarjeta dice si sus pantallas están listas o todavía en construcción.',
  },
  shapes: {
    eyebrow: 'MODELOS DE SAAS',
    title: 'Elige la forma de tu SaaS. Cámbiala después.',
    choose: '¿Cuál elijo? →',
  },
  spec: {
    eyebrow: 'GUIADO POR SPECS',
    title: 'Primero la spec, documentado hasta el último detalle',
    text: 'Cada función de Tenshi empieza como una spec y termina con pruebas y docs en inglés y español. El mismo método sirve para tus propias funciones.',
  },
  learn: {
    eyebrow: 'APRENDE',
    title: 'De cero a senior en diez lecciones',
    text: 'Y una especial de seguridad. Cada lección tiene un video corto, la guía y las pruebas para estudiar, así puedes explicar cada parte en una entrevista.',
    start: 'Empieza el curso',
  },
  roadmap: {
    eyebrow: 'ROADMAP',
    title: 'Hecho a la vista de todos, fase por fase',
    text: 'ya salió. La web crece por fases, y cada una termina con pruebas, docs y una revisión de la app real.',
    backend: 'El backend',
    phase: 'Fase',
    all: 'Todo el roadmap →',
  },
  repos: {
    view: 'Ver en GitHub →',
    backend: {
      title: 'La API',
      text: 'Express, TypeORM y MariaDB o MySQL. Tu código vive en src/, el framework en tenshi/.',
    },
    frontend: {
      title: 'La app',
      text: 'Next.js, React y Tailwind: el inicio de sesión, las empresas, los planes, el chat y cada pantalla, en cinco idiomas.',
    },
    website: {
      title: 'Este sitio',
      text: 'Las docs de los dos repos, el curso y el roadmap. También docs para agentes: llms.txt y cada página en Markdown.',
    },
  },
  footer: {
    title: 'Empieza con dos comandos',
    before: 'En Claude Code, el plugin te pregunta qué quieres vender, descarga el backend y la web, y los deja en marcha. A mano, la',
    guide: 'guía para empezar',
    after: 'tiene todos los pasos.',
    ask: 'Quiero un SaaS para peluquerías',
    videos: 'Videos',
  },
  course: {
    metaTitle: 'Aprende Tenshi',
    metaDescription: 'Un curso gratis de diez lecciones, desde una petición de principio a fin hasta RAG, guardrails y agentes, y una especial de seguridad.',
    eyebrow: 'CURSO GRATIS · 10 LECCIONES + SEGURIDAD',
    title: 'Aprende Tenshi, de una petición a los agentes',
    progress: 'Tu avance',
    progressLabel: 'Avance del curso',
    saved: 'Se guarda en este navegador. No necesitas cuenta.',
    lesson: 'Lección',
    special: 'Lección especial',
    videoSoon: 'video muy pronto',
    completed: 'Completada',
    markCompleted: 'Marcar como completada',
    read: 'LEE',
    tests: 'ESTUDIA LAS PRUEBAS',
    explain: 'DESPUÉS PODRÁS EXPLICAR',
    list: 'LAS LECCIONES',
    listLabel: 'Las lecciones',
  },
  video: {
    notRecorded: 'El video todavía no está grabado.',
    play: 'Reproducir el video',
    otherVoice: 'En inglés, con subtítulos en español',
  },
  diagram: { name: 'Diagrama', code: 'Código del diagrama' },
  notFound: { title: 'Página no encontrada', text: 'Esta página no existe o se movió.', home: 'Volver al inicio' },
};

const dictionaries: Record<Lang, Dictionary> = { en, es };

export function getDictionary(lang: Lang): Dictionary {
  return dictionaries[lang];
}
