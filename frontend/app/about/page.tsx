import type { Metadata } from 'next';
import { SEO } from '@/constants/site';
import AboutPageClient from './page-client';

export const metadata: Metadata = {
  title: SEO.about.title,
  description: SEO.about.description,
  openGraph: {
    title: SEO.about.title,
    description: SEO.about.description,
  },
};

export default function AboutPage() {
  return <AboutPageClient />;
}
