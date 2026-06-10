import type { Metadata } from 'next';
import { SEO } from '@/constants/site';
import ServicesPageClient from './page-client';

export const metadata: Metadata = {
  title: SEO.services.title,
  description: SEO.services.description,
  openGraph: {
    title: SEO.services.title,
    description: SEO.services.description,
  },
};

export default function ServicesPage() {
  return <ServicesPageClient />;
}
