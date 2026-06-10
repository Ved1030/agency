import { Request, Response, NextFunction } from 'express';
import { ApiError } from '../utils/ApiError';
import { ApiResponse } from '../utils/ApiResponse';
import { logger } from '../config/logger';
import { HTTP_STATUS } from '../constants/index';

export const errorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  logger.error('Error:', {
    message: err.message,
    stack: err.stack,
    name: err.name,
  });

  if (err instanceof ApiError) {
    res.status(err.statusCode).json(
      ApiResponse.error(err.message, err.errors)
    );
    return;
  }

  if (err.name === 'ValidationError') {
    res.status(HTTP_STATUS.UNPROCESSABLE_ENTITY).json(
      ApiResponse.error('Validation error', [err.message])
    );
    return;
  }

  if (err.name === 'CastError') {
    res.status(HTTP_STATUS.BAD_REQUEST).json(
      ApiResponse.error('Invalid resource ID')
    );
    return;
  }

  if ((err as { code?: number }).code === 11000) {
    res.status(HTTP_STATUS.CONFLICT).json(
      ApiResponse.error('Duplicate resource')
    );
    return;
  }

  res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json(
    ApiResponse.error('Internal server error')
  );
};
