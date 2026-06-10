import { z } from 'zod';

export const createBlogSchema = z.object({
  body: z.object({
    title: z.string().min(5, 'Title must be at least 5 characters').trim(),
    slug: z
      .string()
      .min(3, 'Slug must be at least 3 characters')
      .toLowerCase()
      .trim()
      .regex(/^[a-z0-9-]+$/, 'Slug can only contain lowercase letters, numbers, and hyphens'),
    content: z.string().min(50, 'Content must be at least 50 characters'),
    excerpt: z.string().max(300).optional(),
    author: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid author ID'),
    tags: z.array(z.string().trim()).optional(),
    coverImage: z.string().url().optional(),
    status: z.enum(['draft', 'published', 'archived']).optional(),
  }),
});

export const updateBlogSchema = z.object({
  body: z.object({
    title: z.string().min(5).trim().optional(),
    slug: z
      .string()
      .min(3)
      .toLowerCase()
      .trim()
      .regex(/^[a-z0-9-]+$/)
      .optional(),
    content: z.string().min(50).optional(),
    excerpt: z.string().max(300).optional(),
    tags: z.array(z.string().trim()).optional(),
    coverImage: z.string().url().optional(),
    status: z.enum(['draft', 'published', 'archived']).optional(),
  }),
});
