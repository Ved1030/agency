'use client';

import { motion } from 'framer-motion';
import { ExternalLink, ArrowUpRight } from 'lucide-react';
import type { Project } from '@/types/project';
import { cn } from '@/lib/helpers';

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
      className="group relative bg-[var(--card)] border border-[var(--card-border)] rounded-xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:border-[var(--primary)]/30"
    >
      <div className={cn(
        'relative h-52 bg-gradient-to-br flex items-center justify-center overflow-hidden',
        project.gradient
      )}>
        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-300" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
            <span className="text-2xl font-bold text-white">{project.title[0]}</span>
          </div>
        </div>
      </div>

      <div className="p-6">
        <span className="inline-block px-3 py-1 text-xs font-medium rounded-full bg-[var(--primary-muted)] text-[var(--primary)] mb-3">
          {project.category}
        </span>

        <h3 className="text-lg font-semibold text-[var(--foreground)] mb-2 group-hover:text-[var(--primary)] transition-colors">
          {project.title}
        </h3>

        <p className="text-sm text-[var(--muted-foreground)] leading-relaxed mb-4 line-clamp-2">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 text-xs rounded-md bg-[var(--muted)] text-[var(--muted-foreground)]"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-1 text-sm font-medium text-[var(--primary)] opacity-0 group-hover:opacity-100 transition-opacity">
          <span>View Project</span>
          <ArrowUpRight className="w-4 h-4" />
        </div>
      </div>
    </motion.div>
  );
}
