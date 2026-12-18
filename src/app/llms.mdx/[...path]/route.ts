import { i18n } from '@/lib/i18n';
import { docsLlms } from '@/lib/source';

export const revalidate = false;
// other paths are 404s, never cached responses
export const dynamicParams = false;

export async function GET(_req: Request, { params }: RouteContext<'/llms.mdx/[...path]'>) {
  const { path } = await params;
  // a Spanish page is under /es/docs
  const lang = path[0] === 'es' ? 'es' : 'en';
  return (await docsLlms.serve(`/${path.join('/')}`, lang)) ?? new Response(null, { status: 404 });
}

export async function generateStaticParams() {
  const params: { path: string[] }[] = [];
  for (const lang of i18n.languages) {
    for (const file of await docsLlms.files(lang)) {
      // `/llms.txt` and `/llms-full.txt` have their own routes
      if (!/^\/llms(-full)?\.txt$/.test(file)) params.push({ path: decodeURI(file).slice(1).split('/') });
    }
  }
  return params;
}
