import type { Metadata } from 'next';
import { AppTour } from '@/components/app-tour/app-tour';
import { getDictionary } from '@/lib/dictionary';

const t = getDictionary('en').app;
export const metadata: Metadata = { title: t.metaTitle, description: t.metaDescription };

export default function AppPage() {
  return (
    <main className="flex flex-1 flex-col">
      <AppTour lang="en" />
    </main>
  );
}
