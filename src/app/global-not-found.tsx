import type { Metadata } from 'next';
import Link from 'next/link';
import { DiamondMark } from '@/components/diamond-mark';
import { RootDocument } from '@/components/root-document';
import { getDictionary } from '@/lib/dictionary';
import './global.css';

export const metadata: Metadata = { title: '404 | Tenshi' };

const en = getDictionary('en').notFound;
const es = getDictionary('es').notFound;

/**
 * The 404 page of the whole site. The static host serves one page for every missing address, in either language,
 * so it speaks both.
 */
export default function GlobalNotFound() {
  return (
    <RootDocument lang="en">
      <main className="tenshi-dots flex flex-1 flex-col items-center justify-center gap-5 px-6 py-24 text-center">
        <DiamondMark size={96} glow="strong" />
        <p className="font-mono text-sm text-fd-muted-foreground">404</p>
        <h1 className="font-display text-3xl font-semibold">{en.title}</h1>
        <p className="text-fd-muted-foreground">{en.text}</p>
        <p lang="es" className="text-fd-muted-foreground">
          {es.title}. {es.text}
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/" className="tenshi-btn rounded-xl bg-fd-primary px-5 py-3 font-bold text-fd-primary-foreground">
            {en.home}
          </Link>
          <Link href="/es/" lang="es" className="tenshi-btn rounded-xl border border-fd-border bg-fd-card px-5 py-3 font-semibold">
            {es.home}
          </Link>
        </div>
      </main>
    </RootDocument>
  );
}
