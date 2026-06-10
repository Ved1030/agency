'use client';

import { motion } from 'framer-motion';
import SectionHeading from '@/components/common/SectionHeading';
import ProjectCard from '@/components/common/ProjectCard';
import { projects } from '@/data/projects';

export default function PortfolioPageClient() {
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
              Our Portfolio
            </h1>
            <p className="text-lg sm:text-xl text-zinc-400 leading-relaxed max-w-2xl">
              A selection of projects we&apos;re proud to have delivered. Each one represents a partnership built on trust, transparency, and technical excellence.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-[var(--background)]">
        <div className="mx-auto max-w-[var(--container-2xl)] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
