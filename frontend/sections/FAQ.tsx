'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import SectionHeading from '@/components/common/SectionHeading';

const faqs = [
  {
    question: 'What is your typical project timeline?',
    answer: 'Project timelines vary based on scope and complexity. A standard business website typically takes 4–6 weeks, while complex web applications can take 8–16 weeks. We provide a detailed timeline during our discovery phase.',
  },
  {
    question: 'What technologies do you use?',
    answer: 'We specialize in modern technologies including Next.js, React, TypeScript, Node.js, Python, and cloud platforms like AWS and Vercel. Our tech stack is chosen for performance, scalability, and maintainability.',
  },
  {
    question: 'Do you offer post-launch support?',
    answer: 'Yes, all our projects include post-launch support. We offer maintenance packages that cover updates, monitoring, security patches, and feature enhancements to keep your digital product running smoothly.',
  },
  {
    question: 'How do you handle project communication?',
    answer: 'We believe in transparent, frequent communication. You\'ll have a dedicated project manager, weekly progress updates, and access to a shared project management dashboard where you can track milestones in real time.',
  },
  {
    question: 'Can you work with our existing team?',
    answer: 'Absolutely. We regularly collaborate with in-house teams, design agencies, and marketing departments. Our team can integrate seamlessly with your workflow and tools.',
  },
  {
    question: 'What is your pricing model?',
    answer: 'We offer both fixed-price and time-and-materials engagement models. Fixed-price works best for well-defined projects, while T&M provides flexibility for evolving scopes. We\'ll recommend the best fit during our consultation.',
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="relative py-24 sm:py-32 bg-[var(--background)]" id="faq">
      <div className="mx-auto max-w-[var(--container-2xl)] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Frequently Asked Questions"
          subtitle="Everything you need to know about working with VPVM. Can&apos;t find what you&apos;re looking for? Get in touch."
        />

        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="flex items-center justify-between w-full px-6 py-5 text-left transition-colors hover:bg-[var(--muted)]/50"
              >
                <span className="text-base font-medium text-[var(--foreground)] pr-4">
                  {faq.question}
                </span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="shrink-0 text-[var(--muted-foreground)]"
                >
                  <ChevronDown className="w-5 h-5" />
                </motion.div>
              </button>
              <AnimatePresence initial={false}>
                {openIndex === index && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5 text-[var(--muted-foreground)] leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
