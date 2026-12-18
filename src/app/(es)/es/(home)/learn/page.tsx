import type { Metadata } from 'next';
import { Course } from '@/components/learn/course';
import { getDictionary } from '@/lib/dictionary';

const t = getDictionary('es').course;
export const metadata: Metadata = { title: t.metaTitle, description: t.metaDescription };

export default function LearnPage() {
  return (
    <main className="flex flex-1 flex-col">
      <Course lang="es" />
    </main>
  );
}
