'use client';

import { motion } from 'framer-motion';
import ContactSection from '@/sections/Contact';

export default function ContactPageClient() {
  return (
    <>
      <section className="pt-32 pb-8 bg-[var(--foreground)]">
        <div className="mx-auto max-w-[var(--container-2xl)] px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight mb-6">
              Contact Us
            </h1>
            <p className="text-lg sm:text-xl text-zinc-400 leading-relaxed max-w-2xl">
              Have a project in mind? We&apos;d love to hear about it. Fill out the form and we&apos;ll get back to you within 24 hours.
            </p>
          </motion.div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
