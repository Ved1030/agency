import { z } from 'zod';

export const createProjectSchema = z.object({
  body: z.object({
    title: z.string().min(3, 'Title must be at least 3 characters').trim(),
    description: z.string().min(10, 'Description must be at least 10 characters').trim(),
    client: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid client ID'),
    status: z.enum(['planning', 'in-progress', 'completed', 'on-hold', 'cancelled']).optional(),
    priority: z.enum(['low', 'medium', 'high', 'critical']).optional(),
    startDate: z.string().datetime().optional(),
    endDate: z.string().datetime().optional(),
    budget: z.number().min(0).optional(),
    technologies: z.array(z.string().trim()).optional(),
  }),
});

export const updateProjectSchema = z.object({
  body: z.object({
    title: z.string().min(3).trim().optional(),
    description: z.string().min(10).trim().optional(),
    status: z.enum(['planning', 'in-progress', 'completed', 'on-hold', 'cancelled']).optional(),
    priority: z.enum(['low', 'medium', 'high', 'critical']).optional(),
    startDate: z.string().datetime().optional(),
    endDate: z.string().datetime().optional(),
    budget: z.number().min(0).optional(),
    technologies: z.array(z.string().trim()).optional(),
  }),
});
