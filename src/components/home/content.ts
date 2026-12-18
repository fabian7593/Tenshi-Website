import type { Text } from '@/lib/i18n';

/**
 * The words of the home page, in English and Spanish side by side so both stay the same. Every module, skill and
 * command named here exists in the released code (backend 2.1, Tenshi Frontend main); what is still being built says
 * so.
 */

export type ModuleStatus = 'ready' | 'building' | 'later';

const READY: Text = { en: 'Ready', es: 'Listo' };
const FINISHING: Text = { en: 'Phase 3 · finishing', es: 'Fase 3 · terminando' };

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
    status: 'building',
    label: FINISHING,
  },
  {
    key: 'rag',
    title: { en: 'Search with citations', es: 'Búsqueda con citas' },
    text: {
      en: 'Embeddings, hybrid search and answers that cite their source.',
      es: 'Embeddings, búsqueda híbrida y respuestas que citan su fuente.',
    },
    status: 'building',
    label: FINISHING,
  },
  {
    key: 'guardrails',
    title: { en: 'Guardrails', es: 'Guardrails' },
    text: {
      en: 'The OWASP LLM Top 10 of 2026, and an AI that never invents your prices.',
      es: 'El OWASP LLM Top 10 de 2026, y una IA que nunca inventa tus precios.',
    },
    status: 'building',
    label: FINISHING,
  },
  {
    key: 'reports',
    title: { en: 'Reports and schedules', es: 'Reportes y tareas programadas' },
    text: {
      en: 'Questions in words, dashboards, Excel, PDF and PowerPoint.',
      es: 'Preguntas con palabras, tableros, Excel, PDF y PowerPoint.',
    },
    status: 'building',
    label: FINISHING,
  },
  {
    key: 'mcp',
    title: { en: 'MCP, webhooks and jobs', es: 'MCP, webhooks y trabajos' },
    text: {
      en: 'Plug Tenshi into any agent; signed webhooks and durable jobs.',
      es: 'Conecta Tenshi a cualquier agente; webhooks firmados y trabajos que no se pierden.',
    },
    status: 'later',
    label: { en: 'Screens in phase 4', es: 'Pantallas en la fase 4' },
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

export const TOUR_CHAPTERS: Text[] = [
  { en: 'What Tenshi is and what it already does', es: 'Qué es Tenshi y qué ya hace' },
  { en: 'The shape of your SaaS: person, team or agency', es: 'La forma de tu SaaS: persona, equipo o agencia' },
  { en: 'Plans, prices and payments', es: 'Planes, precios y pagos' },
  { en: 'AI with credits, without losing money', es: 'IA con créditos, sin perder dinero' },
  { en: 'Commands, prompts and agents', es: 'Comandos, prompts y agentes' },
  { en: 'Go live', es: 'Salir a producción' },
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
    state: 'now',
  },
  {
    n: '4',
    t: { en: 'Platform operations', es: 'Operación de la plataforma' },
    d: {
      en: 'Webhooks, jobs, uploads, imports, notifications, MCP servers, logs and email.',
      es: 'Webhooks, trabajos, archivos, importaciones, notificaciones, servidores MCP, logs y correo.',
    },
    state: 'next',
  },
  {
    n: '5',
    t: { en: 'Launch', es: 'Lanzamiento' },
    d: {
      en: 'This site, the videos and a Claude Code plugin with the skills of both repos.',
      es: 'Este sitio, los videos y un plugin de Claude Code con los skills de los dos repos.',
    },
    state: 'started',
  },
];

export const PHASE_LABEL: Record<PhaseState, Text> = {
  done: { en: 'DONE', es: 'HECHA' },
  now: { en: 'FINISHING', es: 'TERMINANDO' },
  started: { en: 'STARTED', es: 'INICIADA' },
  next: { en: 'NEXT', es: 'SIGUIENTE' },
};
