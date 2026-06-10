'use client';

import { motion } from 'framer-motion';
import SectionHeading from '@/components/common/SectionHeading';
import TechBadge from '@/components/common/TechBadge';
import { techCategories } from '@/data/tech-stack';

export default function TechStackSection() {
  return (
    <section className="relative py-24 sm:py-32 bg-[var(--background)]">
      <div className="mx-auto max-w-[var(--container-2xl)] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Our Technology Stack"
          subtitle="We leverage cutting-edge tools and frameworks to build fast, secure, and scalable digital products."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {techCategories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-6 rounded-xl bg-[var(--card)] border border-[var(--card-border)]"
            >
              <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--primary)] mb-4">
                {category.name}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <TechBadge key={item} name={item} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
