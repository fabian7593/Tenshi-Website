import type { Metadata } from 'next';
import { Course } from '@/components/learn/course';

export const metadata: Metadata = {
  title: 'Learn Tenshi',
  description: 'A free course in ten lessons, from a request end to end to RAG, guardrails and agents.',
};

export default function LearnPage() {
  return (
    <main className="flex flex-1 flex-col">
      <Course />
    </main>
  );
}
