import { Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env';
import { ApiError } from '../utils/ApiError';
import { HTTP_STATUS } from '../constants/index';
import type { TokenPayload } from '../types/index';
import type { AuthRequest } from '../types/express';

export const authenticate = (req: AuthRequest, _res: Response, next: NextFunction): void => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new ApiError(HTTP_STATUS.UNAUTHORIZED, 'Access token is required');
    }

    const token = authHeader.split(' ')[1];
    if (!token) {
      throw new ApiError(HTTP_STATUS.UNAUTHORIZED, 'Access token is required');
    }

    const decoded = jwt.verify(token, env.JWT_SECRET) as TokenPayload;
    req.user = decoded;
    next();
  } catch (error) {
    if (error instanceof ApiError) {
      next(error);
      return;
    }
    if (error instanceof jwt.JsonWebTokenError) {
      next(new ApiError(HTTP_STATUS.UNAUTHORIZED, 'Invalid or expired access token'));
      return;
    }
    next(new ApiError(HTTP_STATUS.UNAUTHORIZED, 'Authentication failed'));
  }
};
