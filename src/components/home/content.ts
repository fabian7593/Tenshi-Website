import type { Text } from '@/lib/i18n';

/**
 * The words of the home page, in English and Spanish side by side so both stay the same. Every module, skill and
 * command named here exists in the released code (backend 2.3, Tenshi Frontend 2.3); what is still being built says
 * so.
 */

export type ModuleStatus = 'ready' | 'building' | 'later';

const READY: Text = { en: 'Ready', es: 'Listo' };

export const MODULES: { key: string; title: Text; text: Text; status: ModuleStatus; label: Text }[] = [
  {
    key: 'auth',
    title: { en: 'Accounts and 2FA', es: 'Cuentas y 2FA' },
    text: {
      en: 'Sign-up, login, sessions, OAuth and codes from an app.',
      es: 'Registro, inicio de sesión, sesiones, OAuth y códigos de una app.',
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
      en: 'Tenant isolation that fails closed, seats, brands and domains.',
      es: 'Aislamiento entre empresas que falla cerrado, puestos, marcas y dominios.',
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
      en: 'Embeddings, hybrid search and answers that cite their source.',
      es: 'Embeddings, búsqueda híbrida y respuestas que citan su fuente.',
    },
    status: 'ready',
    label: READY,
  },
  {
    key: 'guardrails',
    title: { en: 'Guardrails', es: 'Guardrails' },
    text: {
      en: 'The OWASP LLM Top 10 of 2026, and an AI that never invents your prices.',
      es: 'El OWASP LLM Top 10 de 2026, y una IA que nunca inventa tus precios.',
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
    title: { en: 'MCP, webhooks and jobs', es: 'MCP, webhooks y trabajos' },
    text: {
      en: 'Plug Tenshi into any agent; signed webhooks and durable jobs.',
      es: 'Conecta Tenshi a cualquier agente; webhooks firmados y trabajos que no se pierden.',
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
      es: 'Cuatro tipos, según cómo compran tus clientes. Un skill escribe los textos contigo.',
    },
    status: 'ready',
    label: READY,
  },
  {
    key: 'notification',
    title: { en: 'Notices and emails', es: 'Avisos y correos' },
    text: {
      en: 'In the app and by email, in the language of each person, who chooses what to receive.',
      es: 'En la app y por correo, en el idioma de cada persona, que elige qué recibir.',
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

/** The short clips of the home page: `public/videos/<id>.<lang>.mp4`. */
export const CLIPS: { id: string; t: Text; d: Text }[] = [
  {
    id: 'clip-chat',
    t: { en: 'The AI answers with its sources', es: 'La IA responde con sus fuentes' },
    d: { en: 'The answer comes from the files of the company, and says which one.', es: 'La respuesta sale de los archivos de la empresa, y dice de cuál.' },
  },
  {
    id: 'clip-checkout',
    t: { en: 'A payment in test mode', es: 'Un pago en modo de prueba' },
    d: { en: 'The owner of a company chooses a plan, pays, and the plan starts. No card is charged.', es: 'El dueño de una empresa elige un plan, paga y el plan empieza. No se cobra ninguna tarjeta.' },
  },
  {
    id: 'clip-plan',
    t: { en: 'A plan and its prices', es: 'Un plan y sus precios' },
    d: { en: 'Its limits, its prices, and the most that its AI could cost you.', es: 'Sus límites, sus precios y lo máximo que te puede costar su IA.' },
  },
  {
    id: 'clip-credits',
    t: { en: 'The credits and their history', es: 'Los créditos y su historial' },
    d: { en: 'How many are left, and what each one was used for.', es: 'Cuántos quedan y en qué se usó cada uno.' },
  },
  {
    id: 'clip-visitor',
    t: { en: 'The chat for the customers of a company', es: 'El chat para los clientes de una empresa' },
    d: { en: 'It lives on the website of the company, answers with its files, and can call a person.', es: 'Vive en el sitio web de la empresa, responde con sus archivos y puede llamar a una persona.' },
  },
  {
    id: 'clip-roles',
    t: { en: 'Nobody sees more than their level', es: 'Nadie ve más que su nivel' },
    d: { en: 'An administrator does not see the role of the owner, and gives only the roles below their own.', es: 'Un administrador no ve el rol de la dueña, y solo da los roles que están debajo del suyo.' },
  },
  {
    id: 'clip-signin',
    t: { en: 'Signing in with a second step', es: 'Entrar con un segundo paso' },
    d: { en: 'The password first, and then the code of the phone.', es: 'Primero la contraseña, y después el código del teléfono.' },
  },
  {
    id: 'clip-webhook',
    t: { en: 'A webhook and its delivery', es: 'Un webhook y su entrega' },
    d: { en: 'The company sends what happens to its other tools, and sees that it arrived.', es: 'La empresa envía lo que pasa a sus otras herramientas, y ve que llegó.' },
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
      es: 'Inicio de sesión, temas, idiomas, cuenta, roles, el generador y los skills.',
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
      en: 'This site, version 2.3.0, the Claude Code plugin, the first videos and the app in pictures are out. The rest of the videos come next.',
      es: 'Este sitio, la versión 2.3.0, el plugin de Claude Code, los primeros videos y la app en imágenes ya salieron. Sigue el resto de los videos.',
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
