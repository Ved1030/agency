import { Response, NextFunction } from 'express';
import { UserRole } from '../types/index';
import { ApiError } from '../utils/ApiError';
import { HTTP_STATUS } from '../constants/index';
import type { AuthRequest } from '../types/express';

export const authorizeAdmin = (req: AuthRequest, _res: Response, next: NextFunction): void => {
  if (!req.user || req.user.role !== UserRole.ADMIN) {
    next(new ApiError(HTTP_STATUS.FORBIDDEN, 'Admin access required'));
    return;
  }
  next();
};

export const authorizeRoles = (...roles: UserRole[]) => {
  return (req: AuthRequest, _res: Response, next: NextFunction): void => {
    if (!req.user || !roles.includes(req.user.role)) {
      next(new ApiError(HTTP_STATUS.FORBIDDEN, 'Insufficient permissions'));
      return;
    }
    next();
  };
};
