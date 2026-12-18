/**
 * The words of the home page. Every module, skill and command named here exists in the released code (backend 2.1,
 * Tenshi Frontend main); what is still being built says so.
 */

export type ModuleStatus = 'ready' | 'building' | 'later';

export const MODULES: { key: string; title: string; text: string; status: ModuleStatus; label: string }[] = [
  { key: 'auth', title: 'Accounts and 2FA', text: 'Sign-up, login, sessions, OAuth and codes from an app.', status: 'ready', label: 'Ready' },
  { key: 'roles', title: 'Roles and permissions', text: 'Levels, and nobody manages a role at or above their own.', status: 'ready', label: 'Ready' },
  { key: 'organizations', title: 'Companies and agencies', text: 'Tenant isolation that fails closed, seats, brands and domains.', status: 'ready', label: 'Ready' },
  { key: 'billing', title: 'Plans and coupons', text: 'Prices, trials, coupons, plan changes and business metrics.', status: 'ready', label: 'Ready' },
  { key: 'payments', title: 'Payments', text: 'Stripe, PayPal, Tilopay or manual, without double charges.', status: 'ready', label: 'Ready' },
  { key: 'credits', title: 'AI credits', text: 'A wallet, packs and rates, with margin rules so AI never costs you money.', status: 'ready', label: 'Ready' },
  { key: 'ai', title: 'Chat and agents', text: 'Models by level, chat on your own files, agents that resume.', status: 'building', label: 'Phase 3 · finishing' },
  { key: 'rag', title: 'Search with citations', text: 'Embeddings, hybrid search and answers that cite their source.', status: 'building', label: 'Phase 3 · finishing' },
  { key: 'guardrails', title: 'Guardrails', text: 'The OWASP LLM Top 10, and an AI that never invents your prices.', status: 'building', label: 'Phase 3 · finishing' },
  { key: 'reports', title: 'Reports and schedules', text: 'Questions in words, dashboards, Excel, PDF and PowerPoint.', status: 'building', label: 'Phase 3 · finishing' },
  { key: 'mcp', title: 'MCP, webhooks and jobs', text: 'Plug Tenshi into any agent; signed webhooks and durable jobs.', status: 'later', label: 'Screens in phase 4' },
  { key: 'i18n', title: 'Five languages', text: 'English, Spanish, Portuguese, Japanese and Chinese.', status: 'ready', label: 'Ready' },
];

export const SHAPES = [
  { title: 'Personal', text: 'One person signs in and pays for themself.', who: 'Like a writing or notes app' },
  { title: 'Team', text: 'One account owns many companies and invites its team.', who: 'Like a project tool' },
  { title: 'Agency', text: 'An agency gives each client a workspace under its brand.', who: 'Like a marketing platform' },
  { title: 'Brands', text: 'One company runs several brands of its own.', who: 'Like a group of stores' },
];

export const SPEC_STEPS = [
  { n: '01', t: 'Constitution', d: 'The rules that never change' },
  { n: '02', t: 'Spec', d: 'What and why' },
  { n: '03', t: 'Plan', d: 'How, step by step' },
  { n: '04', t: 'Code', d: 'Small, readable layers' },
  { n: '05', t: 'Tests', d: 'Unit, e2e, security' },
  { n: '06', t: 'Docs', d: 'English and Spanish' },
];

export const TOUR_CHAPTERS = [
  'What Tenshi is and what it already does',
  'The shape of your SaaS: person, team or agency',
  'Plans, prices and payments',
  'AI with credits, without losing money',
  'Commands, prompts and agents',
  'Go live',
];

export type PhaseState = 'done' | 'now' | 'started' | 'next';

export const PHASES: { n: string; t: string; d: string; state: PhaseState }[] = [
  { n: '0', t: 'Specification', d: 'Specs, design system and the visual direction.', state: 'done' },
  { n: '1', t: 'Foundation', d: 'Sign-in, themes, languages, account, roles, the generator and the skills.', state: 'done' },
  { n: '2', t: 'SaaS', d: 'Companies and agencies, plans, coupons, payments and credits.', state: 'done' },
  { n: '3', t: 'AI', d: 'Chat on your files, agents, prompts, usage and margins, an honest AI.', state: 'now' },
  { n: '4', t: 'Platform operations', d: 'Webhooks, jobs, uploads, imports, notifications, MCP servers, logs and email.', state: 'next' },
  { n: '5', t: 'Launch', d: 'This site, the videos and a Claude Code plugin with the skills of both repos.', state: 'started' },
];

export const PHASE_LABEL: Record<PhaseState, string> = {
  done: 'DONE',
  now: 'FINISHING',
  started: 'STARTED',
  next: 'NEXT',
};
