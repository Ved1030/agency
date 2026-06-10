import type { Service } from '@/types/service';

export const services: Service[] = [
  {
    id: 'business-websites',
    title: 'Business Websites',
    description:
      'High-performance websites that establish your brand authority and convert visitors into loyal customers. Built with modern frameworks for speed, SEO, and scalability.',
    icon: 'Globe',
    features: [
      'Custom design tailored to your brand',
      'Blazing fast load times',
      'SEO-optimized architecture',
      'CMS integration for easy updates',
      'Analytics & conversion tracking',
      'Ongoing support & maintenance',
    ],
    gradient: 'from-blue-500 to-indigo-500',
  },
  {
    id: 'institute-websites',
    title: 'Institute Websites',
    description:
      'Comprehensive digital platforms for educational institutions with student portals, course management, and integrated communication tools.',
    icon: 'GraduationCap',
    features: [
      'Student portals & dashboards',
      'Course catalog & management',
      'Event calendar integration',
      'Fee payment gateways',
      'Faculty & staff management',
      'Mobile-responsive design',
    ],
    gradient: 'from-indigo-500 to-purple-500',
  },
  {
    id: 'ecommerce',
    title: 'E-Commerce Stores',
    description:
      'Revenue-generating online stores with seamless checkout experiences, inventory management, and powerful marketing integrations.',
    icon: 'ShoppingCart',
    features: [
      'Custom storefront design',
      'Secure payment processing',
      'Inventory & order management',
      'Product filtering & search',
      'Abandoned cart recovery',
      'Multi-currency support',
    ],
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    id: 'admin-dashboards',
    title: 'Admin Dashboards',
    description:
      'Data-rich control panels that give you real-time visibility into your business operations with intuitive visualizations and actionable insights.',
    icon: 'LayoutDashboard',
    features: [
      'Real-time data visualization',
      'Custom KPI tracking',
      'User & role management',
      'Export & reporting tools',
      'API integrations',
      'Responsive & accessible',
    ],
    gradient: 'from-pink-500 to-rose-500',
  },
  {
    id: 'custom-apps',
    title: 'Custom Web Applications',
    description:
      'End-to-end development of complex web applications with modern architecture, robust APIs, and delightful user experiences.',
    icon: 'Code2',
    features: [
      'Full-stack development',
      'Cloud-native architecture',
      'RESTful & GraphQL APIs',
      'Authentication & authorization',
      'Database design & optimization',
      'CI/CD & DevOps setup',
    ],
    gradient: 'from-rose-500 to-orange-500',
  },
];
