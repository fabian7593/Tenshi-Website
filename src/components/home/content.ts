import type { Text } from '@/lib/i18n';

/**
 * The words of the home page, in English and Spanish side by side so both stay the same. Every module, skill and
 * command named here exists in the released code (backend 2.5, Tenshi Frontend 2.5); what is still being built says
 * so.
 */

export type ModuleStatus = 'ready' | 'building' | 'later';

const READY: Text = { en: 'Ready', es: 'Listo' };

export const MODULES: { key: string; title: Text; text: Text; status: ModuleStatus; label: Text }[] = [
  {
    key: 'auth',
    title: { en: 'Accounts and 2FA', es: 'Cuentas y 2FA' },
    text: {
      en: 'Sign-up, sign-in with Google and others, and a second code from the phone.',
      es: 'Registro, entrada con Google y otros, y un segundo código del teléfono.',
    },
    status: 'ready',
    label: READY,
  },
  {
    key: 'roles',
    title: { en: 'Roles and permissions', es: 'Roles y permisos' },
    text: {
      en: 'Levels, and nobody manages a role at or above their own.',
      es: 'Niveles, y nadie administra un rol de su nivel o más alto.',
    },
    status: 'ready',
    label: READY,
  },
  {
    key: 'organizations',
    title: { en: 'Companies and agencies', es: 'Empresas y agencias' },
    text: {
      en: 'Each company sees only its own data. Teams, brands and domains.',
      es: 'Cada empresa ve solo lo suyo. Equipos, marcas y dominios.',
    },
    status: 'ready',
    label: READY,
  },
  {
    key: 'billing',
    title: { en: 'Plans and coupons', es: 'Planes y cupones' },
    text: {
      en: 'Prices, trials, coupons, plan changes and business metrics.',
      es: 'Precios, pruebas gratis, cupones, cambios de plan y métricas del negocio.',
    },
    status: 'ready',
    label: READY,
  },
  {
    key: 'payments',
    title: { en: 'Payments', es: 'Pagos' },
    text: {
      en: 'Stripe, PayPal, Tilopay or manual, without double charges.',
      es: 'Stripe, PayPal, Tilopay o manual, sin cobros dobles.',
    },
    status: 'ready',
    label: READY,
  },
  {
    key: 'credits',
    title: { en: 'AI credits', es: 'Créditos de IA' },
    text: {
      en: 'A wallet, packs and rates, with margin rules so AI never costs you money.',
      es: 'Una billetera, paquetes y tarifas, con reglas de margen para que la IA nunca te cueste dinero.',
    },
    status: 'ready',
    label: READY,
  },
  {
    key: 'ai',
    title: { en: 'Chat and agents', es: 'Chat y agentes' },
    text: {
      en: 'Models by level that pass an exam, chat on your own files, agents that resume.',
      es: 'Modelos por nivel que pasan un examen, chat sobre tus propios archivos, agentes que se reanudan.',
    },
    status: 'ready',
    label: READY,
  },
  {
    key: 'rag',
    title: { en: 'Search with citations', es: 'Búsqueda con citas' },
    text: {
      en: 'The AI answers from your files and shows where it read it.',
      es: 'La IA responde con tus archivos y muestra dónde lo leyó.',
    },
    status: 'ready',
    label: READY,
  },
  {
    key: 'guardrails',
    title: { en: 'Safe AI', es: 'IA segura' },
    text: {
      en: 'Guards for what goes in and what comes out, and your prices always from your plans.',
      es: 'Filtros para lo que entra y lo que sale, y tus precios siempre desde tus planes.',
    },
    status: 'ready',
    label: READY,
  },
  {
    key: 'reports',
    title: { en: 'Reports and schedules', es: 'Reportes y tareas programadas' },
    text: {
      en: 'Questions in words, dashboards, Excel, PDF and PowerPoint.',
      es: 'Preguntas con palabras, tableros, Excel, PDF y PowerPoint.',
    },
    status: 'ready',
    label: READY,
  },
  {
    key: 'mcp',
    title: { en: 'Connect other tools', es: 'Conecta otras herramientas' },
    text: {
      en: 'Your customers connect their own AI and their systems, with MCP and webhooks.',
      es: 'Tus clientes conectan su propia IA y sus sistemas, con MCP y webhooks.',
    },
    status: 'ready',
    label: READY,
  },
  {
    key: 'i18n',
    title: { en: 'Five languages', es: 'Cinco idiomas' },
    text: {
      en: 'English, Spanish, Portuguese, Japanese and Chinese.',
      es: 'Inglés, español, portugués, japonés y chino.',
    },
    status: 'ready',
    label: READY,
  },
  {
    key: 'tables',
    title: { en: 'Tables of your own', es: 'Tus propias tablas' },
    text: {
      en: 'One command writes the table, its API and its screens. Each company or person sees only its own rows.',
      es: 'Un comando escribe la tabla, su API y sus pantallas. Cada empresa o persona ve solo sus filas.',
    },
    status: 'ready',
    label: READY,
  },
  {
    key: 'udc',
    title: { en: 'Lists you edit', es: 'Listas que tú editas' },
    text: {
      en: 'The options of your forms, on a screen and in each language. No code.',
      es: 'Las opciones de tus formularios, en una pantalla y en cada idioma. Sin código.',
    },
    status: 'ready',
    label: READY,
  },
  {
    key: 'landing',
    title: { en: 'A landing page', es: 'Una landing' },
    text: {
      en: 'Four kinds, for how your customers buy. A skill writes the words with you.',
      es: 'Cuatro tipos, según cómo compran tus clientes. Una skill escribe los textos contigo.',
    },
    status: 'ready',
    label: READY,
  },
  {
    key: 'notification',
    title: { en: 'Notices and a newsletter', es: 'Avisos y boletín' },
    text: {
      en: 'In the app and by email, in the language of each person, who chooses what to receive. The news, only for who says yes.',
      es: 'En la app y por correo, en el idioma de cada persona, que elige qué recibir. Las novedades, solo para quien dice que sí.',
    },
    status: 'ready',
    label: READY,
  },
];

export const SHAPES: { title: Text; text: Text; who: Text }[] = [
  {
    title: { en: 'Personal', es: 'Personal' },
    text: { en: 'One person signs in and pays for themself.', es: 'Una persona entra y paga por sí misma.' },
    who: { en: 'Like a writing or notes app', es: 'Como una app de notas o de escritura' },
  },
  {
    title: { en: 'Team', es: 'Equipo' },
    text: {
      en: 'One account owns many companies and invites its team.',
      es: 'Una cuenta es dueña de varias empresas e invita a su equipo.',
    },
    who: { en: 'Like a project tool', es: 'Como una herramienta de proyectos' },
  },
  {
    title: { en: 'Agency', es: 'Agencia' },
    text: {
      en: 'An agency gives each client a workspace under its brand.',
      es: 'Una agencia le da a cada cliente un espacio con la marca de la agencia.',
    },
    who: { en: 'Like a marketing platform', es: 'Como una plataforma de marketing' },
  },
  {
    title: { en: 'Brands', es: 'Marcas' },
    text: { en: 'One company runs several brands of its own.', es: 'Una empresa maneja varias marcas propias.' },
    who: { en: 'Like a group of stores', es: 'Como un grupo de tiendas' },
  },
];

export const SPEC_STEPS: { n: string; t: Text; d: Text }[] = [
  {
    n: '01',
    t: { en: 'Constitution', es: 'Constitución' },
    d: { en: 'The rules that never change', es: 'Las reglas que nunca cambian' },
  },
  { n: '02', t: { en: 'Spec', es: 'Spec' }, d: { en: 'What and why', es: 'Qué y por qué' } },
  { n: '03', t: { en: 'Plan', es: 'Plan' }, d: { en: 'How, step by step', es: 'Cómo, paso a paso' } },
  { n: '04', t: { en: 'Code', es: 'Código' }, d: { en: 'Small, readable layers', es: 'Capas pequeñas y legibles' } },
  { n: '05', t: { en: 'Tests', es: 'Pruebas' }, d: { en: 'Unit, e2e, security', es: 'Unitarias, e2e, seguridad' } },
  { n: '06', t: { en: 'Docs', es: 'Docs' }, d: { en: 'English and Spanish', es: 'Inglés y español' } },
];

/** The videos of the section "See it working": names of `src/lib/videos.json`, all of them on YouTube. */
export const VIDEOS: { id: string; t: Text; d: Text }[] = [
  {
    id: 'create-a-saas',
    t: { en: 'A SaaS from zero to its first customer', es: 'Un SaaS de cero a su primer cliente' },
    d: { en: 'Huellas, an app for veterinary clinics: from an empty folder to a clinic that works with it.', es: 'Huellas, una app para veterinarias: de una carpeta vacía a una clínica que trabaja con ella.' },
  },
  {
    id: 'architecture',
    t: { en: 'The architecture, piece by piece', es: 'La arquitectura, pieza por pieza' },
    d: { en: 'What happens inside from the moment somebody presses a button until the answer comes back.', es: 'Qué pasa por dentro desde que alguien aprieta un botón hasta que vuelve la respuesta.' },
  },
  {
    id: 'lesson-03',
    t: { en: 'Nobody does more than their role allows', es: 'Nadie hace más de lo que su rol permite' },
    d: { en: 'How people sign in, and how each role opens some doors and not others.', es: 'Cómo entra cada persona, y cómo cada rol abre unas puertas y otras no.' },
  },
  {
    id: 'lesson-05',
    t: { en: 'Each company sees only its own data', es: 'Cada empresa ve solo lo suyo' },
    d: { en: 'Many companies in the same app, and what keeps them apart.', es: 'Muchas empresas en la misma app, y qué las mantiene separadas.' },
  },
  {
    id: 'lesson-06',
    t: { en: 'Plans and payments', es: 'Los planes y los cobros' },
    d: { en: 'How a company pays, and what happens when a payment gets lost on the way.', es: 'Cómo paga una empresa, y qué pasa cuando un pago se pierde en el camino.' },
  },
  {
    id: 'lesson-09',
    t: { en: 'The AI answers with your files', es: 'La IA responde con tus archivos' },
    d: { en: 'How it finds the right page of a document, and says where it read it.', es: 'Cómo encuentra la página correcta de un documento, y dice dónde la leyó.' },
  },
  {
    id: 'security',
    t: { en: 'Ten attacks, and what stops them', es: 'Diez ataques, y qué los frena' },
    d: { en: 'A real app attacked in ten ways, one by one.', es: 'Una app de verdad atacada de diez maneras, una por una.' },
  },
];

export const TOUR_CHAPTERS: Text[] = [
  { en: 'What Tenshi is', es: 'Qué es Tenshi' },
  { en: 'The real app: company, roles and your side', es: 'La app real: empresa, roles y tu lado' },
  { en: 'Who your customer is, and who pays', es: 'Quién es tu cliente y quién paga' },
  { en: 'Money: plans, payments and numbers', es: 'El dinero: planes, cobros y métricas' },
  { en: 'AI without surprise bills', es: 'La IA, sin facturas sorpresa' },
  { en: 'Your turn: from the plugin to your product', es: 'Tu turno: del plugin a tu producto' },
  { en: 'Online', es: 'En línea' },
];

export type PhaseState = 'done' | 'now' | 'started' | 'next';

export const PHASES: { n: string; t: Text; d: Text; state: PhaseState }[] = [
  {
    n: '0',
    t: { en: 'Specification', es: 'Especificación' },
    d: { en: 'Specs, design system and the visual direction.', es: 'Specs, sistema de diseño y la dirección visual.' },
    state: 'done',
  },
  {
    n: '1',
    t: { en: 'Foundation', es: 'Base' },
    d: {
      en: 'Sign-in, themes, languages, account, roles, the generator and the skills.',
      es: 'Inicio de sesión, temas, idiomas, cuenta, roles, el generador y las skills.',
    },
    state: 'done',
  },
  {
    n: '2',
    t: { en: 'SaaS', es: 'SaaS' },
    d: {
      en: 'Companies and agencies, plans, coupons, payments and credits.',
      es: 'Empresas y agencias, planes, cupones, pagos y créditos.',
    },
    state: 'done',
  },
  {
    n: '3',
    t: { en: 'AI', es: 'IA' },
    d: {
      en: 'Chat on your files, agents, prompts, usage and margins, an honest AI.',
      es: 'Chat sobre tus archivos, agentes, prompts, uso y márgenes, una IA honesta.',
    },
    state: 'done',
  },
  {
    n: '4',
    t: { en: 'Platform operations', es: 'Operación de la plataforma' },
    d: {
      en: 'Webhooks, jobs, uploads, imports, notifications, MCP servers, logs and email.',
      es: 'Webhooks, trabajos, archivos, importaciones, notificaciones, servidores MCP, logs y correo.',
    },
    state: 'done',
  },
  {
    n: '5',
    t: { en: 'Launch', es: 'Lanzamiento' },
    d: {
      en: 'This site, version 2.5.1, the plugin, the tour, a SaaS from zero, the course and the app in pictures are out. More videos are planned.',
      es: 'Ya salieron este sitio, la versión 2.5.1, el plugin, el recorrido, un SaaS desde cero, el curso y la app en imágenes. Hay más videos planeados.',
    },
    state: 'started',
  },
];

export const PHASE_LABEL: Record<PhaseState, Text> = {
  done: { en: 'DONE', es: 'HECHA' },
  now: { en: 'IN PROGRESS', es: 'EN CURSO' },
  started: { en: 'STARTED', es: 'INICIADA' },
  next: { en: 'NEXT', es: 'SIGUIENTE' },
};
