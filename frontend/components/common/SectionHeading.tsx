'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/helpers';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  light?: boolean;
  className?: string;
}

export default function SectionHeading({
  title,
  subtitle,
  align = 'center',
  light = false,
  className,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
      className={cn(
        'max-w-3xl mb-16',
        align === 'center' && 'mx-auto text-center',
        align === 'left' && 'text-left',
        className
      )}
    >
      <h2
        className={cn(
          'text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight',
          light ? 'text-white' : 'text-[var(--foreground)]'
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            'mt-4 text-lg sm:text-xl leading-relaxed max-w-2xl',
            align === 'center' && 'mx-auto',
            light
              ? 'text-zinc-400'
              : 'text-[var(--muted-foreground)]'
          )}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
