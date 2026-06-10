'use client';

import { motion } from 'framer-motion';
import {
  Lightbulb,
  Gauge,
  ShieldCheck,
  Headphones,
  Users,
  GitBranch,
} from 'lucide-react';
import SectionHeading from '@/components/common/SectionHeading';

const reasons = [
  {
    icon: Lightbulb,
    title: 'Strategic Approach',
    description:
      'We don\'t just code — we understand your business goals and craft solutions that drive real growth.',
    gradient: 'from-blue-500 to-indigo-500',
  },
  {
    icon: Gauge,
    title: 'Performance First',
    description:
      'Every site we build is optimized for speed, scoring 95+ on Lighthouse. Fast sites win users and rank higher.',
    gradient: 'from-indigo-500 to-purple-500',
  },
  {
    icon: ShieldCheck,
    title: 'Enterprise Security',
    description:
      'We implement best-in-class security practices including encryption, auth, and regular audits.',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    icon: Headphones,
    title: 'Dedicated Support',
    description:
      'Post-launch, we stand by our work with responsive support and ongoing maintenance to keep you running.',
    gradient: 'from-pink-500 to-rose-500',
  },
  {
    icon: Users,
    title: 'Collaborative Process',
    description:
      'You\'re in the loop at every stage. Regular updates, feedback rounds, and transparent communication.',
    gradient: 'from-rose-500 to-orange-500',
  },
  {
    icon: GitBranch,
    title: 'Modern Tech Stack',
    description:
      'We use the latest frameworks and tools — Next.js, TypeScript, Tailwind, and cloud-native infrastructure.',
    gradient: 'from-orange-500 to-yellow-500',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative py-24 sm:py-32 bg-[var(--background)]">
      <div className="mx-auto max-w-[var(--container-2xl)] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Why Choose VPVM"
          subtitle="We combine technical excellence with strategic thinking to deliver digital products that outperform expectations."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -4 }}
                className="group p-6 rounded-xl bg-[var(--card)] border border-[var(--card-border)] hover:border-[var(--primary)]/20 transition-all duration-300 hover:shadow-lg"
              >
                <div className={`inline-flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br mb-4 text-white ${reason.gradient}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-semibold text-[var(--foreground)] mb-2">{reason.title}</h3>
                <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">{reason.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
