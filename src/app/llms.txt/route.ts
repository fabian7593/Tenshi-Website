import { docsLlms } from '@/lib/source';

export const revalidate = false;

// for agents the docs are in English, the master language
export async function GET() {
  return (await docsLlms.serve('/llms.txt', 'en'))!;
}
