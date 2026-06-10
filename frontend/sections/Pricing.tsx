'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import SectionHeading from '@/components/common/SectionHeading';
import PricingCard from '@/components/common/PricingCard';
import { pricingPlans } from '@/data/pricing';

export default function PricingSection() {
  return (
    <section className="relative py-24 sm:py-32 bg-[var(--muted)]">
      <div className="mx-auto max-w-[var(--container-2xl)] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Transparent Pricing"
          subtitle="No hidden fees. No surprises. Choose the engagement model that fits your project scope and budget."
        />

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto items-start"
        >
          {pricingPlans.map((plan, index) => (
            <PricingCard key={plan.id} plan={plan} index={index} />
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-12 text-center"
        >
          <p className="text-[var(--muted-foreground)] mb-4">
            Not sure which plan fits? Let us recommend the right solution for your project.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-[var(--primary)] font-medium hover:underline underline-offset-4"
          >
            Get a Custom Quote <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
