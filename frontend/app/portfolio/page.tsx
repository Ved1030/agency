import type { Metadata } from 'next';
import { SEO } from '@/constants/site';
import PortfolioPageClient from './page-client';

export const metadata: Metadata = {
  title: SEO.portfolio.title,
  description: SEO.portfolio.description,
  openGraph: {
    title: SEO.portfolio.title,
    description: SEO.portfolio.description,
  },
};

export default function PortfolioPage() {
  return <PortfolioPageClient />;
}
