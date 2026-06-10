'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import SectionHeading from '@/components/common/SectionHeading';
import CTAButton from '@/components/ui/CTAButton';
import { SITE } from '@/constants/site';

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section className="relative py-24 sm:py-32 bg-[var(--background)]" id="contact">
      <div className="mx-auto max-w-[var(--container-2xl)] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Get in Touch"
          subtitle="Ready to start your next project? Reach out and we'll get back to you within 24 hours."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[var(--primary-muted)] text-[var(--primary)] shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-medium text-[var(--foreground)] mb-1">Email</h4>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors"
                  >
                    {SITE.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[var(--secondary-muted)] text-[var(--secondary)] shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-medium text-[var(--foreground)] mb-1">Phone</h4>
                  <a
                    href={`tel:${SITE.phone}`}
                    className="text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors"
                  >
                    {SITE.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[var(--accent-muted)] text-[var(--accent)] shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-medium text-[var(--foreground)] mb-1">Location</h4>
                  <p className="text-[var(--muted-foreground)]">{SITE.address}</p>
                </div>
              </div>
            </div>

            <div className="mt-10 p-6 rounded-xl bg-[var(--muted)] border border-[var(--border)]">
              <h4 className="font-semibold text-[var(--foreground)] mb-2">Office Hours</h4>
              <div className="space-y-2 text-sm text-[var(--muted-foreground)]">
                <p>Monday — Friday: 9:00 AM — 6:00 PM PST</p>
                <p>Saturday: 10:00 AM — 2:00 PM PST</p>
                <p>Sunday: Closed</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full p-8 rounded-xl bg-[var(--card)] border border-[var(--border)]">
                <div className="w-16 h-16 rounded-full bg-[var(--primary-muted)] flex items-center justify-center mb-4">
                  <Send className="w-8 h-8 text-[var(--primary)]" />
                </div>
                <h3 className="text-xl font-semibold text-[var(--foreground)] mb-2">Message Sent!</h3>
                <p className="text-[var(--muted-foreground)] text-center">
                  Thank you for reaching out. We&apos;ll get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-[var(--foreground)] mb-1.5">
                      Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      className="w-full px-4 py-3 rounded-xl bg-[var(--card)] border border-[var(--input)] text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)] focus:border-transparent transition-all text-sm"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-[var(--foreground)] mb-1.5">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      className="w-full px-4 py-3 rounded-xl bg-[var(--card)] border border-[var(--input)] text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)] focus:border-transparent transition-all text-sm"
                      placeholder="you@company.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-[var(--foreground)] mb-1.5">
                    Company
                  </label>
                  <input
                    id="company"
                    type="text"
                    className="w-full px-4 py-3 rounded-xl bg-[var(--card)] border border-[var(--input)] text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)] focus:border-transparent transition-all text-sm"
                    placeholder="Your company name"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-[var(--foreground)] mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl bg-[var(--card)] border border-[var(--input)] text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)] focus:border-transparent transition-all text-sm resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <CTAButton type="submit">
                  Send Message
                </CTAButton>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
