'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import FloatingGradient from '@/components/ui/FloatingGradient';

export default function CTASection() {
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden bg-[var(--foreground)]">
      <FloatingGradient className="top-1/2 left-1/4 -translate-y-1/2 w-96 h-96" color="var(--primary)" />
      <FloatingGradient className="bottom-0 right-1/4 w-80 h-80" color="var(--secondary)" />

      <div className="relative z-10 mx-auto max-w-[var(--container-2xl)] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight mb-6">
            Ready to Build Something{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400">
              Extraordinary
            </span>
            ?
          </h2>
          <p className="text-lg sm:text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed mb-10">
            Let&apos;s discuss your project. Tell us about your vision and we&apos;ll create a digital experience that drives real results.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-zinc-900 rounded-xl font-medium hover:bg-white/90 transition-all duration-200"
            >
              Start Your Project <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 px-8 py-4 border border-zinc-700 text-zinc-300 rounded-xl font-medium hover:bg-white/5 transition-all duration-200"
            >
              View Pricing
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
