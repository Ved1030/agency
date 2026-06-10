'use client';

import { motion } from 'framer-motion';
import SectionHeading from '@/components/common/SectionHeading';
import ServiceCard from '@/components/common/ServiceCard';
import { services } from '@/data/services';

export default function ServicesPageClient() {
  return (
    <>
      <section className="pt-32 pb-24 bg-[var(--foreground)]">
        <div className="mx-auto max-w-[var(--container-2xl)] px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight mb-6">
              Our Services
            </h1>
            <p className="text-lg sm:text-xl text-zinc-400 leading-relaxed max-w-2xl">
              We offer end-to-end software development services — from strategy and design to development and deployment. Every project is built with modern technology and a focus on measurable results.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-[var(--background)]">
        <div className="mx-auto max-w-[var(--container-2xl)] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.slice(0, 3).map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 max-w-4xl mx-auto">
            {services.slice(3).map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index + 3} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
