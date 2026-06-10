import { z } from 'zod';

export const createLeadSchema = z.object({
  body: z.object({
    name: z.string().min(2, 'Name must be at least 2 characters').trim(),
    email: z.string().email('Invalid email format').toLowerCase().trim(),
    phone: z.string().optional(),
    company: z.string().optional(),
    message: z.string().optional(),
    source: z.enum(['website', 'referral', 'social', 'other']).optional(),
  }),
});

export const updateLeadSchema = z.object({
  body: z.object({
    name: z.string().min(2).trim().optional(),
    email: z.string().email().toLowerCase().trim().optional(),
    phone: z.string().optional(),
    company: z.string().optional(),
    message: z.string().optional(),
    source: z.enum(['website', 'referral', 'social', 'other']).optional(),
    status: z.enum(['new', 'contacted', 'qualified', 'converted', 'lost']).optional(),
  }),
});
