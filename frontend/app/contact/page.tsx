import type { Metadata } from 'next';
import { SEO } from '@/constants/site';
import ContactPageClient from './page-client';

export const metadata: Metadata = {
  title: SEO.contact.title,
  description: SEO.contact.description,
  openGraph: {
    title: SEO.contact.title,
    description: SEO.contact.description,
  },
};

export default function ContactPage() {
  return <ContactPageClient />;
}
