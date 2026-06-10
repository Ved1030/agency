'use client';

import Link from 'next/link';
import { Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';
import { SITE, NAV_LINKS } from '@/constants/site';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[var(--foreground)] text-[var(--background)]">
      <div className="mx-auto max-w-[var(--container-2xl)] px-4 sm:px-6 lg:px-8 pt-20 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-2">
            <Link href="/" className="text-2xl font-bold tracking-tight">
              {SITE.name}
            </Link>
            <p className="mt-4 text-zinc-400 max-w-md leading-relaxed">
              {SITE.tagline}. We craft digital products that deliver measurable results for businesses worldwide.
            </p>
            <div className="flex flex-col gap-3 mt-6">
              <a
                href={`mailto:${SITE.email}`}
                className="flex items-center gap-3 text-zinc-400 hover:text-white transition-colors text-sm"
              >
                <Mail className="w-4 h-4" />
                {SITE.email}
              </a>
              <a
                href={`tel:${SITE.phone}`}
                className="flex items-center gap-3 text-zinc-400 hover:text-white transition-colors text-sm"
              >
                <Phone className="w-4 h-4" />
                {SITE.phone}
              </a>
              <div className="flex items-center gap-3 text-zinc-400 text-sm">
                <MapPin className="w-4 h-4" />
                {SITE.address}
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-zinc-500">Navigation</h4>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-zinc-400 hover:text-white transition-colors text-sm flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-zinc-500">Services</h4>
            <ul className="space-y-3">
              {['Business Websites', 'Institute Websites', 'E-Commerce Stores', 'Admin Dashboards', 'Custom Applications'].map(
                (service) => (
                  <li key={service}>
                    <Link
                      href="/services"
                      className="text-zinc-400 hover:text-white transition-colors text-sm"
                    >
                      {service}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-zinc-500 text-sm">
            &copy; {currentYear} {SITE.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href={SITE.social.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-white transition-colors text-sm"
            >
              Twitter
            </a>
            <a
              href={SITE.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-white transition-colors text-sm"
            >
              GitHub
            </a>
            <a
              href={SITE.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-white transition-colors text-sm"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
