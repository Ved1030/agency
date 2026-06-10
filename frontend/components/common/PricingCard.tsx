'use client';

import { motion } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';
import type { PricingPlan } from '@/types/common';
import { cn } from '@/lib/helpers';

interface PricingCardProps {
  plan: PricingPlan;
  index: number;
}

export default function PricingCard({ plan, index }: PricingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.15, ease: [0.25, 0.1, 0.25, 1] }}
      className={cn(
        'relative flex flex-col rounded-2xl border p-8 transition-all duration-300',
        plan.highlighted
          ? 'bg-[var(--primary)] border-[var(--primary)] text-white scale-[1.02] shadow-xl shadow-[var(--primary)]/20'
          : 'bg-[var(--card)] border-[var(--card-border)] text-[var(--foreground)] hover:border-[var(--primary)]/30 hover:shadow-lg'
      )}
    >
      {plan.highlighted && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-white text-[var(--primary)] text-sm font-semibold rounded-full shadow-md">
          Most Popular
        </div>
      )}

      <div className="mb-6">
        <h3 className={cn(
          'text-xl font-bold mb-2',
          plan.highlighted ? 'text-white' : 'text-[var(--foreground)]'
        )}>
          {plan.name}
        </h3>
        <p className={cn(
          'text-sm leading-relaxed',
          plan.highlighted ? 'text-white/80' : 'text-[var(--muted-foreground)]'
        )}>
          {plan.description}
        </p>
      </div>

      <div className="mb-6">
        <span className="text-4xl font-bold">{plan.price}</span>
        {plan.period && (
          <span className={cn(
            'text-sm ml-2',
            plan.highlighted ? 'text-white/70' : 'text-[var(--muted-foreground)]'
          )}>
            /{plan.period}
          </span>
        )}
      </div>

      <ul className="space-y-3 mb-8 flex-1">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-sm">
            <Check className={cn(
              'w-4 h-4 mt-0.5 shrink-0',
              plan.highlighted ? 'text-white' : 'text-[var(--primary)]'
            )} />
            <span className={plan.highlighted ? 'text-white/90' : 'text-[var(--muted-foreground)]'}>
              {feature}
            </span>
          </li>
        ))}
      </ul>

      <button
        className={cn(
          'inline-flex items-center justify-center gap-2 w-full py-3 px-6 rounded-xl font-medium text-sm transition-all duration-200',
          plan.highlighted
            ? 'bg-white text-[var(--primary)] hover:bg-white/90'
            : 'bg-[var(--foreground)] text-[var(--background)] hover:opacity-90'
        )}
      >
        {plan.cta}
        <ArrowRight className="w-4 h-4" />
      </button>
    </motion.div>
  );
}
