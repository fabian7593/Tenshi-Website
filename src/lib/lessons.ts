import type { Text } from './i18n';
import { repos } from './shared';

/**
 * The free course: the ten steps of the learning path of Tenshi Backend (docs/en/LEARNING-PATH.md). Each lesson
 * points to its guides on this site (the path of the English page; the course adds `/es` in Spanish) and to the tests
 * worth studying in the backend repository. The titles of the guides are the titles of their pages.
 */
export type Lesson = {
  title: Text;
  guides: { title: Text; href: string }[];
  tests: string[];
  explain: Text;
};

const backendRef = 'release/2.1.0';
export const testUrl = (path: string) => `${repos.backend}/blob/${backendRef}/${path}`;

export const LESSONS: Lesson[] = [
  {
    title: { en: 'Layers and a request from end to end', es: 'Capas y una petición de principio a fin' },
    guides: [
      {
        title: { en: 'Layers and a request', es: 'Capas y una petición' },
        href: '/docs/backend/core/request-lifecycle',
      },
    ],
    tests: ['test/e2e/AuthAndCrud.e2e.test.ts', 'test/unit/GenericController.test.ts'],
    explain: {
      en: 'What each layer does and where a validation error is born.',
      es: 'Qué hace cada capa y dónde nace un error de validación.',
    },
  },
  {
    title: { en: 'Modules and the generator', es: 'Módulos y el generador' },
    guides: [
      {
        title: { en: 'Modules and the generator', es: 'Módulos y el generador' },
        href: '/docs/backend/core/modules-and-generator',
      },
    ],
    tests: ['test/e2e/ModuleGenerator.e2e.test.ts', 'test/e2e/SpecGenerator.e2e.test.ts'],
    explain: {
      en: 'Why a module is one declaration, and why we generate instead of copy and paste.',
      es: 'Por qué un módulo es una sola declaración, y por qué generamos en vez de copiar y pegar.',
    },
  },
  {
    title: { en: 'Auth, roles and permissions', es: 'Autenticación, roles y permisos' },
    guides: [
      { title: { en: 'Authentication', es: 'Autenticación' }, href: '/docs/backend/modules/auth' },
      { title: { en: '2FA', es: '2FA' }, href: '/docs/backend/modules/two-factor' },
      {
        title: { en: 'Roles and permissions', es: 'Roles y permisos' },
        href: '/docs/backend/modules/roles-and-permissions',
      },
    ],
    tests: ['test/e2e/RbacSessions.e2e.test.ts', 'test/e2e/TwoFactor.e2e.test.ts'],
    explain: {
      en: 'JWT and sessions, one role per user, and anti-escalation.',
      es: 'JWT y sesiones, un rol por usuario y la anti-escalada.',
    },
  },
  {
    title: { en: 'Transactions and concurrency', es: 'Transacciones y concurrencia' },
    guides: [
      {
        title: { en: 'Transactions and concurrency', es: 'Transacciones y concurrencia' },
        href: '/docs/backend/core/transactions-and-concurrency',
      },
    ],
    tests: ['test/integration/Transactions.test.ts', 'test/integration/TransactionScope.test.ts'],
    explain: {
      en: 'Atomicity, savepoints, deadlock retry and row locks.',
      es: 'Atomicidad, savepoints, reintento ante deadlocks y bloqueo de filas.',
    },
  },
  {
    title: { en: 'Multi-tenant', es: 'Multi-tenant' },
    guides: [{ title: { en: 'Multi-tenant', es: 'Multi-tenant' }, href: '/docs/backend/modules/multi-tenant' }],
    tests: ['test/e2e/Organizations.e2e.test.ts', 'test/integration/Tenancy.test.ts'],
    explain: { en: 'Tenant isolation that fails closed.', es: 'Aislamiento entre empresas que falla cerrado.' },
  },
  {
    title: { en: 'Payments and reconciliation', es: 'Pagos y conciliación' },
    guides: [
      { title: { en: 'Billing', es: 'Billing' }, href: '/docs/backend/modules/billing' },
      { title: { en: 'Payments', es: 'Pagos' }, href: '/docs/backend/modules/payments' },
    ],
    tests: ['test/e2e/Payments.e2e.test.ts', 'test/e2e/BillingPlans.e2e.test.ts'],
    explain: {
      en: 'Idempotency keys, the unknown state, proration and coupons.',
      es: 'Claves de idempotencia, el estado desconocido, prorrateo y cupones.',
    },
  },
  {
    title: { en: 'Cache', es: 'Caché' },
    guides: [{ title: { en: 'Cache', es: 'Caché' }, href: '/docs/backend/modules/cache' }],
    tests: ['test/e2e/Cache.e2e.test.ts', 'test/integration/Cache.test.ts'],
    explain: {
      en: 'Tags, single-flight, ETag and invalidation between processes.',
      es: 'Etiquetas, single-flight, ETag e invalidación entre procesos.',
    },
  },
  {
    title: { en: 'Queue and agents', es: 'Cola y agentes' },
    guides: [
      { title: { en: 'Queue and jobs', es: 'Cola y trabajos' }, href: '/docs/backend/modules/queue-and-jobs' },
      { title: { en: 'AI and agents', es: 'IA y agentes' }, href: '/docs/backend/modules/ai-and-agents' },
      { title: { en: 'AI credits', es: 'Créditos de IA' }, href: '/docs/backend/modules/credits' },
    ],
    tests: ['test/integration/JobQueue.test.ts', 'test/e2e/AgentRuns.e2e.test.ts'],
    explain: {
      en: 'Leases, retries, resumable runs and the credit ledger.',
      es: 'Leases, reintentos, corridas que se reanudan y el libro de créditos.',
    },
  },
  {
    title: { en: 'RAG and embeddings', es: 'RAG y embeddings' },
    guides: [
      {
        title: { en: 'Embeddings, RAG and semantic matching', es: 'Embeddings, RAG y coincidencia semántica' },
        href: '/docs/backend/modules/embeddings-and-rag',
      },
    ],
    tests: ['test/e2e/Rag.e2e.test.ts', 'test/e2e/Embeddings.e2e.test.ts'],
    explain: { en: 'Vectors, hybrid search, RRF and citations.', es: 'Vectores, búsqueda híbrida, RRF y citas.' },
  },
  {
    title: { en: 'Guardrails, MCP and evals', es: 'Guardrails, MCP y evals' },
    guides: [
      { title: { en: 'Guardrails', es: 'Guardrails' }, href: '/docs/backend/modules/guardrails' },
      { title: { en: 'MCP', es: 'MCP' }, href: '/docs/backend/modules/mcp' },
      { title: { en: 'Prompts and evals', es: 'Prompts y evals' }, href: '/docs/backend/modules/prompts-and-evals' },
    ],
    tests: ['test/unit/OwaspLlmTop10.test.ts', 'test/e2e/Mcp.e2e.test.ts'],
    explain: {
      en: 'Prompt injection defenses, human approval and measuring AI quality.',
      es: 'Defensas contra prompt injection, aprobación humana y cómo medir la calidad de la IA.',
    },
  },
];
