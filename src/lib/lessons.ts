import { repos } from './shared';

/**
 * The free course: the ten steps of the learning path of Tenshi Backend (docs/en/LEARNING-PATH.md). Each lesson
 * points to its guides on this site and to the tests worth studying in the backend repository.
 */
export type Lesson = {
  title: string;
  guides: { title: string; href: string }[];
  tests: string[];
  explain: string;
};

const backendRef = 'release/2.1.0';
export const testUrl = (path: string) => `${repos.backend}/blob/${backendRef}/${path}`;

export const LESSONS: Lesson[] = [
  {
    title: 'Layers and a request from end to end',
    guides: [{ title: 'Layers and a request', href: '/docs/backend/core/request-lifecycle' }],
    tests: ['test/e2e/AuthAndCrud.e2e.test.ts', 'test/unit/GenericController.test.ts'],
    explain: 'What each layer does and where a validation error is born.',
  },
  {
    title: 'Modules and the generator',
    guides: [{ title: 'Modules and the generator', href: '/docs/backend/core/modules-and-generator' }],
    tests: ['test/e2e/ModuleGenerator.e2e.test.ts', 'test/e2e/SpecGenerator.e2e.test.ts'],
    explain: 'Why a module is one declaration, and why we generate instead of copy and paste.',
  },
  {
    title: 'Auth, roles and permissions',
    guides: [
      { title: 'Authentication', href: '/docs/backend/modules/auth' },
      { title: '2FA', href: '/docs/backend/modules/two-factor' },
      { title: 'Roles and permissions', href: '/docs/backend/modules/roles-and-permissions' },
    ],
    tests: ['test/e2e/RbacSessions.e2e.test.ts', 'test/e2e/TwoFactor.e2e.test.ts'],
    explain: 'JWT and sessions, one role per user, and anti-escalation.',
  },
  {
    title: 'Transactions and concurrency',
    guides: [{ title: 'Transactions and concurrency', href: '/docs/backend/core/transactions-and-concurrency' }],
    tests: ['test/integration/Transactions.test.ts', 'test/integration/TransactionScope.test.ts'],
    explain: 'Atomicity, savepoints, deadlock retry and row locks.',
  },
  {
    title: 'Multi-tenant',
    guides: [{ title: 'Multi-tenant', href: '/docs/backend/modules/multi-tenant' }],
    tests: ['test/e2e/Organizations.e2e.test.ts', 'test/integration/Tenancy.test.ts'],
    explain: 'Tenant isolation that fails closed.',
  },
  {
    title: 'Payments and reconciliation',
    guides: [
      { title: 'Billing', href: '/docs/backend/modules/billing' },
      { title: 'Payments', href: '/docs/backend/modules/payments' },
    ],
    tests: ['test/e2e/Payments.e2e.test.ts', 'test/e2e/BillingPlans.e2e.test.ts'],
    explain: 'Idempotency keys, the unknown state, proration and coupons.',
  },
  {
    title: 'Cache',
    guides: [{ title: 'Cache', href: '/docs/backend/modules/cache' }],
    tests: ['test/e2e/Cache.e2e.test.ts', 'test/integration/Cache.test.ts'],
    explain: 'Tags, single-flight, ETag and invalidation between processes.',
  },
  {
    title: 'Queue and agents',
    guides: [
      { title: 'Queue and jobs', href: '/docs/backend/modules/queue-and-jobs' },
      { title: 'AI and agents', href: '/docs/backend/modules/ai-and-agents' },
      { title: 'AI credits', href: '/docs/backend/modules/credits' },
    ],
    tests: ['test/integration/JobQueue.test.ts', 'test/e2e/AgentRuns.e2e.test.ts'],
    explain: 'Leases, retries, resumable runs and the credit ledger.',
  },
  {
    title: 'RAG and embeddings',
    guides: [{ title: 'Embeddings, RAG and semantic matching', href: '/docs/backend/modules/embeddings-and-rag' }],
    tests: ['test/e2e/Rag.e2e.test.ts', 'test/e2e/Embeddings.e2e.test.ts'],
    explain: 'Vectors, hybrid search, RRF and citations.',
  },
  {
    title: 'Guardrails, MCP and evals',
    guides: [
      { title: 'Guardrails', href: '/docs/backend/modules/guardrails' },
      { title: 'MCP', href: '/docs/backend/modules/mcp' },
      { title: 'Prompts and evals', href: '/docs/backend/modules/prompts-and-evals' },
    ],
    tests: ['test/unit/OwaspLlmTop10.test.ts', 'test/e2e/Mcp.e2e.test.ts'],
    explain: 'Prompt injection defenses, human approval and measuring AI quality.',
  },
];
