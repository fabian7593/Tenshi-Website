import type { Metadata } from 'next';
import { DocsPageView, docsMetadata, docsStaticParams } from '@/components/docs/docs-page';

export default async function Page(props: PageProps<'/es/docs/[[...slug]]'>) {
  const { slug } = await props.params;
  return <DocsPageView lang="es" slug={slug} />;
}

export function generateStaticParams() {
  return docsStaticParams('es');
}

export async function generateMetadata(props: PageProps<'/es/docs/[[...slug]]'>): Promise<Metadata> {
  const { slug } = await props.params;
  return docsMetadata('es', slug);
}
