import type { Metadata } from 'next';
import { SEO } from '@/constants/site';
import PricingPageClient from './page-client';

export const metadata: Metadata = {
  title: SEO.pricing.title,
  description: SEO.pricing.description,
  openGraph: {
    title: SEO.pricing.title,
    description: SEO.pricing.description,
  },
};

export default function PricingPage() {
  return <PricingPageClient />;
}
