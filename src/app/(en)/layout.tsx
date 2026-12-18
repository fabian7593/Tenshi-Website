import type { ReactNode } from 'react';
import { RootDocument, siteMetadata } from '@/components/root-document';
import '../global.css';

export const metadata = siteMetadata('en');

export default function Layout({ children }: { children: ReactNode }) {
  return <RootDocument lang="en">{children}</RootDocument>;
}
