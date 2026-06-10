'use client';

import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import SectionHeading from '@/components/common/SectionHeading';
import { testimonials } from '@/data/testimonials';

export default function TestimonialsSection() {
  return (
    <section className="relative py-24 sm:py-32 bg-[var(--background)]">
      <div className="mx-auto max-w-[var(--container-2xl)] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="What Our Clients Say"
          subtitle="Don't take our word for it — hear from the teams we've partnered with."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-8 rounded-xl bg-[var(--card)] border border-[var(--card-border)] hover:border-[var(--primary)]/20 transition-all duration-300"
            >
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[var(--primary)] text-[var(--primary)]" />
                ))}
              </div>

              <blockquote className="text-[var(--foreground)] leading-relaxed mb-6">
                &ldquo;{testimonial.content}&rdquo;
              </blockquote>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center text-white text-sm font-medium">
                  {testimonial.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <div className="text-sm font-semibold text-[var(--foreground)]">{testimonial.name}</div>
                  <div className="text-xs text-[var(--muted-foreground)]">
                    {testimonial.role}, {testimonial.company}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
