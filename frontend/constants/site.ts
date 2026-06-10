export const SITE = {
  name: 'VPVM',
  tagline: 'Building Digital Experiences That Drive Growth',
  description:
    'VPVM is a premium software development agency crafting bespoke web applications, dashboards, e-commerce stores, and digital experiences that drive measurable business growth.',
  url: 'https://vpvm.agency',
  email: 'hello@vpvm.agency',
  phone: '+1 (555) 123-4567',
  address: 'San Francisco, CA',
  social: {
    twitter: 'https://twitter.com/vpvm',
    github: 'https://github.com/vpvm',
    linkedin: 'https://linkedin.com/company/vpvm',
  },
} as const;

export const WHATSAPP_NUMBER = '15551234567';
export const WHATSAPP_MESSAGE = 'Hello VPVM, I would like to discuss a project.';

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
] as const;

export const SEO = {
  home: {
    title: 'VPVM — Building Digital Experiences That Drive Growth',
    description:
      'VPVM is a premium software development agency. We build bespoke web applications, dashboards, e-commerce stores, and digital experiences.',
  },
  services: {
    title: 'Services — VPVM',
    description:
      'From business websites to custom web applications, VPVM delivers world-class software solutions tailored to your needs.',
  },
  portfolio: {
    title: 'Portfolio — VPVM',
    description:
      'Explore our showcase of premium digital projects spanning web apps, dashboards, e-commerce, and more.',
  },
  about: {
    title: 'About — VPVM',
    description:
      'Learn about VPVM: our mission, team, values, and the process behind building exceptional digital products.',
  },
  contact: {
    title: 'Contact — VPVM',
    description:
      'Get in touch with VPVM. Start your next project with a team that delivers excellence.',
  },
  pricing: {
    title: 'Pricing — VPVM',
    description:
      'Transparent pricing for premium software development. Choose the plan that fits your project scope.',
  },
} as const;
