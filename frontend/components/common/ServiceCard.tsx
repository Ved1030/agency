'use client';

import { motion } from 'framer-motion';
import {
  Globe,
  GraduationCap,
  ShoppingCart,
  LayoutDashboard,
  Code2,
  Check,
} from 'lucide-react';
import type { Service } from '@/types/service';
import { cn } from '@/lib/helpers';

const iconMap: Record<string, React.ElementType> = {
  Globe,
  GraduationCap,
  ShoppingCart,
  LayoutDashboard,
  Code2,
};

interface ServiceCardProps {
  service: Service;
  index: number;
}

export default function ServiceCard({ service, index }: ServiceCardProps) {
  const Icon = iconMap[service.icon] || Code2;

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
      whileHover={{ y: -6 }}
      className="group relative bg-[var(--card)] border border-[var(--card-border)] rounded-xl p-8 transition-all duration-300 hover:shadow-xl hover:border-[var(--primary)]/30"
    >
      <div className={cn(
        'inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br mb-5 text-white',
        service.gradient
      )}>
        <Icon className="w-6 h-6" />
      </div>

      <h3 className="text-xl font-semibold mb-3 text-[var(--foreground)]">
        {service.title}
      </h3>

      <p className="text-[var(--muted-foreground)] leading-relaxed mb-6">
        {service.description}
      </p>

      <ul className="space-y-2.5">
        {service.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-sm text-[var(--muted-foreground)]">
            <Check className="w-4 h-4 mt-0.5 text-[var(--primary)] shrink-0" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
