'use client';

import { cn } from '@/lib/helpers';

interface TechBadgeProps {
  name: string;
  variant?: 'default' | 'outline' | 'ghost';
  className?: string;
}

export default function TechBadge({ name, variant = 'default', className }: TechBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200',
        variant === 'default' &&
          'bg-[var(--muted)] text-[var(--muted-foreground)] border border-[var(--border)] hover:border-[var(--primary)]/30 hover:text-[var(--primary)]',
        variant === 'outline' &&
          'bg-transparent text-[var(--muted-foreground)] border border-[var(--border)] hover:border-[var(--primary)]/40 hover:text-[var(--primary)]',
        variant === 'ghost' &&
          'bg-transparent text-[var(--muted-foreground)] hover:bg-[var(--muted)]',
        className
      )}
    >
      {name}
    </span>
  );
}
