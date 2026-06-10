import { UserRole } from '../types/index';

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  ACCEPTED: 202,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE_ENTITY: 422,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_SERVER_ERROR: 500,
} as const;

export const ROLES = {
  ADMIN: UserRole.ADMIN,
  CLIENT: UserRole.CLIENT,
  DEVELOPER: UserRole.DEVELOPER,
} as const;

export const LEAD_SOURCES = ['website', 'referral', 'social', 'other'] as const;

export const LEAD_STATUSES = ['new', 'contacted', 'qualified', 'converted', 'lost'] as const;

export const PROJECT_STATUSES = ['planning', 'in-progress', 'completed', 'on-hold', 'cancelled'] as const;

export const PRIORITY_LEVELS = ['low', 'medium', 'high', 'critical'] as const;

export const BLOG_STATUSES = ['draft', 'published', 'archived'] as const;

export const CLIENT_STATUSES = ['active', 'inactive', 'lead'] as const;
