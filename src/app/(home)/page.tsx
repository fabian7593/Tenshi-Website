import Link from 'next/link';
import { DiamondMark } from '@/components/diamond-mark';
import { MatrixRain } from '@/components/home/matrix-rain';
import { repos } from '@/lib/shared';

const REPOS = [
  { name: 'Tenshi-Backend', title: 'The API', text: 'Express, TypeORM and MariaDB or MySQL. Your code lives in src/, the framework in tenshi/.', url: repos.backend },
  { name: 'Tenshi-Frontend', title: 'The app', text: 'Next.js, React and Tailwind: sign-in, companies, plans, chat and every screen, in five languages.', url: repos.frontend },
  { name: 'Tenshi-Website', title: 'This site', text: 'The docs of both repos, the course and the roadmap. Docs for agents too: llms.txt and every page as Markdown.', url: repos.website },
];

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col">
      <section className="relative overflow-hidden border-b border-fd-border">
        <MatrixRain className="pointer-events-none absolute inset-0 h-full w-full [mask-image:radial-gradient(ellipse_42%_48%_at_50%_50%,rgb(0_0_0/.14)_60%,#000_100%)]" />
        <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-5 px-6 py-20 text-center">
          <DiamondMark size={176} glow="strong" />
          <div className="flex flex-col items-center">
            <span className="font-display text-[44px] font-extrabold tracking-[.1em]">TENSHI</span>
            <span className="text-xl tracking-[.3em] text-fd-muted-foreground">天使</span>
          </div>
          <h1 className="font-display text-4xl font-semibold leading-tight md:text-5xl">
            The AI SaaS framework<span className="text-[var(--tenshi-pink)]">.</span>
          </h1>
          <p className="max-w-2xl text-lg text-fd-muted-foreground">
            Login, roles, companies, plans, payments and AI with credits are already made, as modules you turn on or
            off. You write only what makes your product different.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/docs" className="rounded-xl bg-fd-primary px-6 py-3 font-bold text-fd-primary-foreground">
              Get started
            </Link>
            <Link href="/docs/roadmap" className="rounded-xl border border-fd-border bg-fd-card px-6 py-3 font-semibold">
              Roadmap
            </Link>
          </div>
          <code className="rounded-xl border border-[#1f2836] bg-[#05070a] px-4 py-2 font-mono text-[#e6edf5]">
            <span className="text-[#f472b6]">$</span> npm run tenshi init
          </code>
        </div>
      </section>
      <section className="mx-auto grid w-full max-w-6xl gap-4 px-6 py-16 md:grid-cols-3">
        {REPOS.map((r) => (
          <a key={r.name} href={r.url} className="flex flex-col gap-2 rounded-2xl border border-fd-border bg-fd-card p-6 hover:border-fd-primary">
            <span className="font-mono text-xs text-fd-primary">{r.name}</span>
            <span className="font-display text-xl font-semibold">{r.title}</span>
            <span className="text-sm text-fd-muted-foreground">{r.text}</span>
          </a>
        ))}
      </section>
    </main>
  );
}
