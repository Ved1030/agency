'use client';

import { motion } from 'framer-motion';
import { Target, Eye, Heart, Award } from 'lucide-react';

const values = [
  {
    icon: Target,
    title: 'Mission',
    description:
      'To empower businesses with digital products that drive measurable growth. We believe great software should be both beautiful and functional — form meets purpose.',
    gradient: 'from-blue-500 to-indigo-500',
  },
  {
    icon: Eye,
    title: 'Vision',
    description:
      'To be the most trusted development partner for businesses worldwide, setting the standard for quality, transparency, and innovation in digital product delivery.',
    gradient: 'from-indigo-500 to-purple-500',
  },
  {
    icon: Heart,
    title: 'Values',
    description:
      'We champion craftsmanship over shortcuts. Every line of code, every pixel, every interaction is intentional. We communicate openly, deliver honestly, and take pride in our work.',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    icon: Award,
    title: 'Excellence',
    description:
      'We never compromise on quality. From architecture reviews to performance budgets to accessibility standards — we hold ourselves to the highest bar.',
    gradient: 'from-pink-500 to-rose-500',
  },
];

export default function AboutPageClient() {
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
              About VPVM
            </h1>
            <p className="text-lg sm:text-xl text-zinc-400 leading-relaxed max-w-2xl">
              We&apos;re a small, focused team of engineers, designers, and strategists who believe the best digital products are built at the intersection of technical excellence and business acumen.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-[var(--background)]">
        <div className="mx-auto max-w-[var(--container-2xl)] px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mb-20"
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--foreground)] mb-6">Our Story</h2>
            <div className="space-y-4 text-[var(--muted-foreground)] leading-relaxed">
              <p>
                VPVM was founded on a simple belief: businesses deserve better digital products. Too many agencies deliver cookie-cutter solutions that look good but fail to move the needle. We set out to change that.
              </p>
              <p>
                Over the past 8+ years, we&apos;ve partnered with startups, enterprises, and institutions across industries — from fashion e-commerce to healthcare platforms to educational portals. Every project has taught us something new and sharpened our craft.
              </p>
              <p>
                Today, VPVM is a team of 12 professionals spanning design, frontend engineering, backend development, and DevOps. We&apos;re remote-first, based in San Francisco, and work with clients around the world.
              </p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="p-8 rounded-xl bg-[var(--card)] border border-[var(--card-border)]"
                >
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br text-white mb-4 ${value.gradient}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-semibold text-[var(--foreground)] mb-3">{value.title}</h3>
                  <p className="text-[var(--muted-foreground)] leading-relaxed">{value.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
