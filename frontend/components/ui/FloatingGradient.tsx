'use client';

import { useEffect, useRef } from 'react';
import { cn } from '@/lib/helpers';

interface FloatingGradientProps {
  className?: string;
  color?: string;
}

export default function FloatingGradient({
  className,
  color = 'var(--primary)',
}: FloatingGradientProps) {
  const orbRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const orb = orbRef.current;
    if (!orb) return;

    let animationFrame: number;
    let x = 0;
    let y = 0;
    let time = 0;

    const animate = () => {
      time += 0.005;
      x = Math.sin(time) * 30;
      y = Math.cos(time * 1.3) * 30;
      if (orb) {
        orb.style.transform = `translate(${x}px, ${y}px)`;
      }
      animationFrame = requestAnimationFrame(animate);
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, []);

  return (
    <div
      ref={orbRef}
      className={cn(
        'pointer-events-none absolute rounded-full blur-[100px] opacity-20',
        className
      )}
      style={{ backgroundColor: color }}
    />
  );
}
