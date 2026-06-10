'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Phone } from 'lucide-react';
import dynamic from 'next/dynamic';
import FloatingGradient from '@/components/ui/FloatingGradient';

const HeroCanvas = dynamic(
  () => import('@/components/three/HeroCanvas'),
  { ssr: false }
);

const stats = [
  { value: '100+', label: 'Projects Ready' },
  { value: '99%', label: 'Client Satisfaction' },
  { value: '24/7', label: 'Support' },
];

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-[#09090b]"
    >
      {/* 3D Scene */}
      <HeroCanvas />

      {/* Floating Gradients */}
      <FloatingGradient className="top-1/4 -left-32 w-96 h-96" color="var(--primary)" />
      <FloatingGradient className="bottom-1/4 -right-32 w-80 h-80" color="var(--secondary)" />
      <FloatingGradient className="top-1/3 left-1/2 -translate-x-1/2 w-64 h-64" color="var(--accent)" />

      <motion.div
        style={{ opacity, scale }}
        className="relative z-10 mx-auto max-w-[var(--container-2xl)] px-4 sm:px-6 lg:px-8 w-full"
      >
        <div className="max-w-4xl mx-auto text-center pt-24 sm:pt-32 pb-16 sm:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <span className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium bg-white/10 text-zinc-300 border border-white/10 mb-6 backdrop-blur-sm">
              Premium Software Development Agency
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight leading-[1.1] text-white mb-6"
          >
            Building Digital{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400">
              Experiences
            </span>{' '}
            That Drive Growth
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="text-lg sm:text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed mb-10"
          >
            Custom websites, dashboards, AI solutions and software products.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 px-8 py-4 bg-white text-zinc-900 rounded-xl font-medium hover:bg-white/90 transition-all duration-200 text-base"
            >
              <Phone className="w-4 h-4 group-hover:rotate-12 transition-transform" />
              Book a Call
            </Link>
            <Link
              href="/portfolio"
              className="group inline-flex items-center gap-2 px-8 py-4 border border-zinc-700 text-zinc-300 rounded-xl font-medium hover:bg-white/5 transition-all duration-200 text-base"
            >
              View Work
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="grid grid-cols-3 gap-8 py-12 border-t border-zinc-800"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-sm text-zinc-500">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
