'use client';

import { motion } from 'framer-motion';
import {
  Search,
  PenLine,
  Code2,
  Rocket,
  ShieldCheck,
  RefreshCw,
} from 'lucide-react';
import SectionHeading from '@/components/common/SectionHeading';

const steps = [
  {
    icon: Search,
    title: 'Discovery & Research',
    description:
      'We dive deep into your business, audience, and goals to define a clear roadmap for success.',
    gradient: 'from-blue-500 to-indigo-500',
  },
  {
    icon: PenLine,
    title: 'Design & Prototyping',
    description:
      'We craft pixel-perfect designs and interactive prototypes that look great and feel intuitive.',
    gradient: 'from-indigo-500 to-purple-500',
  },
  {
    icon: Code2,
    title: 'Development & Build',
    description:
      'We build using modern, scalable architectures with clean code, thorough testing, and daily updates.',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    icon: Rocket,
    title: 'Launch & Deployment',
    description:
      'We deploy to production with zero downtime, configure DNS, SSL, CDN, and monitoring.',
    gradient: 'from-pink-500 to-rose-500',
  },
  {
    icon: ShieldCheck,
    title: 'Quality Assurance',
    description:
      'We run comprehensive QA including performance audits, cross-browser testing, and security scans.',
    gradient: 'from-rose-500 to-orange-500',
  },
  {
    icon: RefreshCw,
    title: 'Support & Growth',
    description:
      'Post-launch, we provide ongoing support, analytics monitoring, and iterative improvements.',
    gradient: 'from-orange-500 to-yellow-500',
  },
];

export default function ProcessSection() {
  return (
    <section className="relative py-24 sm:py-32 bg-[var(--muted)]">
      <div className="mx-auto max-w-[var(--container-2xl)] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Our Development Process"
          subtitle="A proven end-to-end methodology that ensures every project is delivered on time, on budget, and beyond expectations."
        />

        <div className="relative">
          <div className="absolute left-6 top-0 bottom-0 w-px bg-[var(--border)] hidden md:block" />

          <div className="space-y-12">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative md:pl-16"
                >
                  <div className="hidden md:flex absolute left-0 top-0 items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br text-white shadow-lg">
                    <Icon className="w-5 h-5" />
                  </div>

                  <div className="flex md:hidden items-center gap-4 mb-3">
                    <div className={`flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br text-white ${step.gradient}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-medium text-[var(--primary)]">
                      Step {index + 1}
                    </span>
                  </div>

                  <div className="hidden md:flex items-center gap-2 mb-2">
                    <span className="text-sm font-medium text-[var(--primary)]">
                      Step {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold text-[var(--foreground)] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-[var(--muted-foreground)] max-w-2xl leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
