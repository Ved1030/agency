import { z } from 'zod';

export const createClientSchema = z.object({
  body: z.object({
    user: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid user ID'),
    company: z.string().min(2, 'Company name must be at least 2 characters').trim(),
    website: z.string().url('Invalid URL').optional(),
    industry: z.string().optional(),
    phone: z.string().optional(),
    notes: z.string().optional(),
  }),
});

export const updateClientSchema = z.object({
  body: z.object({
    company: z.string().min(2).trim().optional(),
    website: z.string().url().optional(),
    industry: z.string().optional(),
    phone: z.string().optional(),
    notes: z.string().optional(),
    status: z.enum(['active', 'inactive', 'lead']).optional(),
  }),
});
