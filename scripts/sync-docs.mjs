// Copies the docs of Tenshi Backend and Tenshi Frontend into content/docs/backend and content/docs/frontend, so every
// page of the site matches the code it describes. Those folders are generated: never edit them by hand.
//
// docs/en is the master and becomes `<page>.md`; docs/es is its mirror and becomes `<page>.es.md` (the site shows it at
// /es/docs). A page with no Spanish file shows the English one.
//
// Where the docs come from, for each repository:
// - a local checkout, when TENSHI_BACKEND_DIR or TENSHI_FRONTEND_DIR is set (to preview docs that are not pushed yet);
// - otherwise a shallow, docs-only clone of the public repository into .repos/, at TENSHI_BACKEND_REF or
//   TENSHI_FRONTEND_REF (the released branch by default).
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const owner = 'fabian7593';

const REPOS = [
  {
    key: 'backend',
    name: 'Tenshi-Backend',
    ref: process.env.TENSHI_BACKEND_REF || 'main',
    localDir: process.env.TENSHI_BACKEND_DIR,
    title: 'Backend',
    description: {
      en: 'The API: modules, the generator, the skills and the learning path.',
      es: 'La API: los módulos, el generador, las skills y la ruta de aprendizaje.',
    },
    pages: [
      '---Start here---',
      'what-you-can-build',
      'getting-started',
      'databases',
      'build-and-sell',
      'learning-path',
      'working-with-claude',
      'skills',
      '---Set it up---',
      'product-shapes',
      'saas-models',
      'who-decides-what',
      'configuration',
      'payments-sandbox',
      'deployment',
      'security',
      'upgrading',
      '---How it works---',
      'core',
      'modules',
      '---Reference---',
      'architecture',
      'conventions',
      'patterns',
      'solid',
      'testing',
      'glossary',
      'i18n-glossary',
      'adr',
    ],
    folders: {
      core: { en: 'The core', es: 'El núcleo' },
      modules: { en: 'Modules', es: 'Módulos' },
      adr: { en: 'Decisions (ADR)', es: 'Decisiones (ADR)' },
    },
  },
  {
    key: 'frontend',
    name: 'Tenshi-Frontend',
    ref: process.env.TENSHI_FRONTEND_REF || 'main',
    localDir: process.env.TENSHI_FRONTEND_DIR,
    title: 'Frontend',
    description: {
      en: 'The app: templates, every screen, the backend-for-frontend and its security.',
      es: 'La app: las plantillas, cada pantalla, el backend-for-frontend y su seguridad.',
    },
    pages: [
      '---Start here---',
      'getting-started',
      'screens',
      'configuration',
      'templates',
      'architecture',
      '---Sell---',
      'landing',
      'saas-and-roles',
      'branding-and-agency',
      'plans-and-prices',
      'checkout',
      'subscriptions',
      'platform-payments',
      'payments-sandbox',
      'credits',
      'business-metrics',
      'notices',
      'notifications',
      '---AI---',
      'ai',
      'ai-complete',
      'ai-prompts',
      'ai-search',
      'ai-usage',
      'reports',
      'schedules',
      'ai-memory',
      'ai-tools',
      'connect-your-ai',
      'customer-chat',
      '---Operations---',
      'webhooks',
      'background-tasks',
      'files-and-imports',
      'lists',
      'email-and-announcements',
      'logs-cache-and-flags',
      'menu-and-modules',
      '---Reference---',
      'generator',
      'languages',
      'i18n-glossary',
      'security',
      'testing',
      'deployment',
    ],
    folders: {},
  },
];

const LANGS = ['en', 'es'];

/** The separators of the menu, in Spanish. English is what REPOS says. */
const SEPARATORS_ES = {
  'Start here': 'Empieza aquí',
  'Set it up': 'Configúralo',
  'How it works': 'Cómo funciona',
  Reference: 'Referencia',
  Sell: 'Vende',
  AI: 'IA',
  Operations: 'Operaciones',
};

const INDEX_TEXT = {
  en: (repo) =>
    `These pages come from the \`docs/en\` folder of [${repo.name}](https://github.com/${owner}/${repo.name}). Pick a page in the menu.`,
  es: (repo) =>
    `Estas páginas vienen de la carpeta \`docs/es\` de [${repo.name}](https://github.com/${owner}/${repo.name}). Elige una página en el menú.`,
};

/** `getting-started.md` in English, `getting-started.es.md` in Spanish. */
const inLang = (file, lang) => (lang === 'en' ? file : file.replace(/\.(md|json)$/, `.${lang}.$1`));

function git(args, cwd) {
  execFileSync('git', args, { cwd, stdio: ['ignore', 'ignore', 'inherit'] });
}

/** The folder that holds the repository's docs, cloning or updating the public repository when needed. */
const checkouts = new Map();
function checkout(repo) {
  if (!checkouts.has(repo.key)) checkouts.set(repo.key, download(repo));
  return checkouts.get(repo.key);
}

function download(repo) {
  if (repo.localDir) return path.resolve(repo.localDir);
  const dir = path.join(root, '.repos', repo.name);
  const url = `https://github.com/${owner}/${repo.name}.git`;
  if (!existsSync(path.join(dir, '.git'))) {
    mkdirSync(path.dirname(dir), { recursive: true });
    git(['clone', '--quiet', '--depth', '1', '--filter=blob:none', '--sparse', '--branch', repo.ref, url, dir]);
    git(['sparse-checkout', 'set', 'docs'], dir);
  } else {
    git(['fetch', '--quiet', '--depth', '1', 'origin', repo.ref], dir);
    git(['checkout', '--quiet', '--force', 'FETCH_HEAD'], dir);
  }
  return dir;
}

function walk(dir, base = '') {
  const out = [];
  for (const entry of readdirSync(dir).sort()) {
    const abs = path.join(dir, entry);
    const rel = base ? `${base}/${entry}` : entry;
    if (statSync(abs).isDirectory()) out.push(...walk(abs, rel));
    else if (entry.endsWith('.md')) out.push(rel);
  }
  return out;
}

/** docs/en/GETTING-STARTED.md -> getting-started.md; a README is the index of its folder. */
function outputName(rel) {
  const parts = rel.split('/');
  const file = parts.pop();
  const name = file.toLowerCase() === 'readme.md' ? 'index.md' : file.toLowerCase();
  return [...parts.map((p) => p.toLowerCase()), name].join('/');
}

function plain(markdown) {
  return markdown
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/\*\*|__|`/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Every page of the other product in a language: `modules/mcp.md` -> { title, link } seen from the page `fromOut`. */
function otherPage(repo, lang, file, fromOut) {
  const other = REPOS.find((r) => r.key !== repo.key);
  const abs = path.join(checkout(other), 'docs', lang, file);
  // the exact name, also on a disk that ignores the case: DEPLOYMENT.md is of the backend, deployment.md of the web
  if (!existsSync(abs) || !readdirSync(path.dirname(abs)).includes(path.basename(abs))) return null;
  const h1 = /^#\s+(.*)$/m.exec(readFileSync(abs, 'utf8'));
  const from = path.posix.join(repo.key, path.posix.dirname(fromOut));
  return { title: h1 ? h1[1].trim() : file, link: path.posix.relative(from, path.posix.join(other.key, outputName(file))) };
}

function convert(repo, lang, rel, text) {
  const blob = `https://github.com/${owner}/${repo.name}/blob/${repo.ref}`;
  const lines = text.replace(/\r\n/g, '\n').split('\n');
  const h1 = lines.findIndex((line) => /^#\s+/.test(line));
  const title = h1 >= 0 ? plain(lines[h1].replace(/^#\s+/, '')) : path.basename(rel, '.md');
  if (h1 >= 0) lines.splice(h1, 1);
  // the line under the title links the other language and the index of the repository: the site has its own
  const nav = lines.findIndex((line) => line.trim() !== '');
  if (nav >= 0 && /^>/.test(lines[nav]) && /\.\.\/(es|en)\//.test(lines[nav])) lines.splice(nav, 1);

  let body = lines.join('\n').replace(/^\s+/, '');
  const docsDir = `docs/${lang}/`;
  const repoRel = `${docsDir}${rel}`;
  const fromOut = outputName(rel);
  // the other product lives in this site too: its pages open here, not in GitHub
  const otherDocs = /^https:\/\/github\.com\/fabian7593\/Tenshi-(Backend|Frontend)\/blob\/main\/docs\/(?:en|es)\/([^#]+\.md)(#.*)?$/;
  body = body.replace(/(!?)\[([^\]]*)\]\(([^)\s]+)(\s+"[^"]*")?\)/g, (match, bang, label, target, titlePart = '') => {
    const cross = bang ? null : otherDocs.exec(target);
    if (cross && `Tenshi-${cross[1]}` !== repo.name) {
      const page = otherPage(repo, lang, cross[2], fromOut);
      if (page) return `[${label}](${page.link}${cross[3] ?? ''}${titlePart})`;
    }
    if (/^(https?:|mailto:|#)/.test(target)) return match;
    const [file, hash = ''] = target.split('#');
    const anchor = hash ? `#${hash}` : '';
    const resolved = path.posix.normalize(path.posix.join(path.posix.dirname(repoRel), file));
    // a link to a page of the same language stays a relative link: the site resolves it in that language
    if (!bang && resolved.startsWith(docsDir) && resolved.endsWith('.md')) {
      const to = outputName(resolved.slice(docsDir.length));
      let link = path.posix.relative(path.posix.dirname(fromOut), to);
      if (!link.startsWith('.')) link = `./${link}`;
      return `[${label}](${link}${anchor}${titlePart})`;
    }
    if (resolved.startsWith('..')) return label;
    const url = bang ? `${blob.replace('/blob/', '/raw/')}/${resolved}` : `${blob}/${resolved}${anchor}`;
    return `${bang}[${label}](${url}${titlePart})`;
  });

  // a page of the other product named as a file (`docs/en/modules/mcp.md`) becomes its link, outside the code blocks
  body = body
    .split(/(^```[\s\S]*?^```)/m)
    .map((part) =>
      part.startsWith('```')
        ? part
        : part.replace(/(?<!\[)`docs\/(?:en|es)\/([\w/-]+\.md)`(?!\])/g, (match, file) => {
            const page = otherPage(repo, lang, file, fromOut);
            return page ? `[${page.title}](${page.link})` : match;
          }),
    )
    .join('');

  const firstParagraph = body.split(/\n\s*\n/).find((p) => p.trim() && !/^(#|>|\||-|\*|```|<|\d+\.)/.test(p.trim()));
  const plainFirst = firstParagraph ? plain(firstParagraph) : '';
  const description = plainFirst.length <= 240 ? plainFirst : '';
  // the site shows the description under the title: the same words do not come twice, unless they carry a link
  if (description && body.startsWith(firstParagraph) && !/\]\(/.test(firstParagraph)) body = body.slice(firstParagraph.length).trimStart();
  const front = [
    '---',
    `title: ${JSON.stringify(title)}`,
    ...(description ? [`description: ${JSON.stringify(description)}`] : []),
    `editUrl: ${JSON.stringify(`${blob}/${repoRel}`)}`,
    '---',
    '',
  ];
  return `${front.join('\n')}${body.trimEnd()}\n`;
}

function syncRepo(repo) {
  const docs = path.join(checkout(repo), 'docs');
  if (!existsSync(path.join(docs, 'en'))) throw new Error(`${repo.name}: docs/en was not found`);
  const target = path.join(root, 'content', 'docs', repo.key);
  rmSync(target, { recursive: true, force: true });

  const counts = [];
  for (const lang of LANGS) {
    const source = path.join(docs, lang);
    if (!existsSync(source)) continue;
    const files = walk(source);
    const written = new Set();
    for (const rel of files) {
      const out = outputName(rel);
      const abs = path.join(target, inLang(out, lang));
      mkdirSync(path.dirname(abs), { recursive: true });
      writeFileSync(abs, convert(repo, lang, rel, readFileSync(path.join(source, rel), 'utf8')));
      written.add(out.replace(/\.md$/, ''));
    }

    if (!written.has('index')) {
      writeFileSync(
        path.join(target, inLang('index.md', lang)),
        `---\ntitle: ${JSON.stringify(`Tenshi ${repo.title}`)}\ndescription: ${JSON.stringify(repo.description[lang])}\n---\n\n` +
          `${INDEX_TEXT[lang](repo)}\n`,
      );
    }
    const exists = (page) => page.startsWith('---') || written.has(page) || existsSync(path.join(target, page));
    const label = (page) => {
      if (lang === 'en' || !page.startsWith('---')) return page;
      const name = page.slice(3, -3);
      return `---${SEPARATORS_ES[name] ?? name}---`;
    };
    const pages = ['index', ...repo.pages.filter(exists).map(label), '...'];
    if (lang === 'en') {
      // a new page of the repository goes to the end of the menu until it gets its place in REPOS
      const listed = new Set(repo.pages);
      const unlisted = [...new Set([...written].map((page) => page.split('/')[0]))].filter(
        (page) => page !== 'index' && !listed.has(page),
      );
      if (unlisted.length) console.warn(`${repo.name}: ${unlisted.join(', ')} not in REPOS.pages, so the menu shows them last`);
    }
    writeFileSync(
      path.join(target, inLang('meta.json', lang)),
      `${JSON.stringify({ title: repo.title, description: repo.description[lang], root: true, pages }, null, 2)}\n`,
    );
    for (const [folder, title] of Object.entries(repo.folders)) {
      if (existsSync(path.join(target, folder))) {
        writeFileSync(path.join(target, folder, inLang('meta.json', lang)), `${JSON.stringify({ title: title[lang] }, null, 2)}\n`);
      }
    }
    counts.push(`${files.length} ${lang}`);
  }
  console.log(`${repo.name} (${repo.localDir ? 'local checkout' : repo.ref}): ${counts.join(', ')} pages`);
}

for (const repo of REPOS) syncRepo(repo);
