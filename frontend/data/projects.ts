import type { Project } from '@/types/project';

export const projects: Project[] = [
  {
    id: 'nexus-dashboard',
    title: 'Nexus Analytics Dashboard',
    description:
      'A real-time analytics platform serving 50K+ users with interactive charts, customizable widgets, and drill-down reporting.',
    category: 'Admin Dashboard',
    image: '/images/placeholder.svg',
    tags: ['Next.js', 'TypeScript', 'D3.js', 'PostgreSQL', 'WebSockets'],
    gradient: 'from-blue-500 to-indigo-500',
  },
  {
    id: 'meridian-ecommerce',
    title: 'Meridian E-Commerce',
    description:
      'A premium fashion marketplace handling 10K+ daily transactions with AI-powered recommendations and instant checkout.',
    category: 'E-Commerce',
    image: '/images/placeholder.svg',
    tags: ['React', 'Node.js', 'Stripe', 'Redis', 'Elasticsearch'],
    gradient: 'from-indigo-500 to-purple-500',
  },
  {
    id: 'academe-platform',
    title: 'Academe Institute Portal',
    description:
      'A comprehensive learning management system serving 15K+ students across 50+ programs with virtual classrooms.',
    category: 'Institute Website',
    image: '/images/placeholder.svg',
    tags: ['Next.js', 'GraphQL', 'MongoDB', 'AWS', 'WebRTC'],
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    id: 'ventures-brand',
    title: 'Ventures Capital Website',
    description:
      'A brand-defining website for a top-tier VC firm featuring dynamic portfolio showcases and data-driven storytelling.',
    category: 'Business Website',
    image: '/images/placeholder.svg',
    tags: ['Next.js', 'Framer Motion', 'Sanity CMS', 'Vercel'],
    gradient: 'from-pink-500 to-rose-500',
  },
  {
    id: 'pulse-health',
    title: 'Pulse Healthcare Platform',
    description:
      'A HIPAA-compliant patient management system with telemedicine integration, scheduling, and EHR management.',
    category: 'Custom Application',
    image: '/images/placeholder.svg',
    tags: ['React', 'NestJS', 'PostgreSQL', 'Docker', 'Twilio'],
    gradient: 'from-rose-500 to-orange-500',
  },
  {
    id: 'sailor-logistics',
    title: 'Sailor Logistics Hub',
    description:
      'A logistics optimization platform processing 100K+ shipments monthly with real-time tracking and route optimization.',
    category: 'Custom Application',
    image: '/images/placeholder.svg',
    tags: ['Next.js', 'Python', 'TensorFlow', 'Kafka', 'GCP'],
    gradient: 'from-orange-500 to-yellow-500',
  },
];
