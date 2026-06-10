import { Request, Response, NextFunction } from 'express';
import { AuthService } from '../services/index';
import { ApiResponse } from '../utils/ApiResponse';
import { asyncHandler } from '../utils/asyncHandler';
import { HTTP_STATUS } from '../constants/index';
import { env } from '../config/env';
import type { AuthRequest } from '../types/express';

const authService = new AuthService();

export const register = asyncHandler(async (req: Request, res: Response) => {
  const result = await authService.register(req.body);

  res.cookie('refreshToken', result.refreshToken, {
    httpOnly: true,
    secure: env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  res.status(HTTP_STATUS.CREATED).json(
    ApiResponse.success('Registration successful', {
      user: result.user,
      accessToken: result.accessToken,
    })
  );
});

export const login = asyncHandler(async (req: Request, res: Response) => {
  const { email, password } = req.body;
  const result = await authService.login(email, password);

  res.cookie('refreshToken', result.refreshToken, {
    httpOnly: true,
    secure: env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  res.status(HTTP_STATUS.OK).json(
    ApiResponse.success('Login successful', {
      user: result.user,
      accessToken: result.accessToken,
    })
  );
});

export const logout = asyncHandler(async (req: AuthRequest, res: Response) => {
  if (req.user) {
    await authService.logout(req.user.userId);
  }

  res.clearCookie('refreshToken');
  res.status(HTTP_STATUS.OK).json(
    ApiResponse.success('Logout successful')
  );
});

export const refreshToken = asyncHandler(async (req: Request, res: Response) => {
  const { refreshToken: token } = req.cookies;
  const tokens = await authService.refreshToken(token);

  res.cookie('refreshToken', tokens.refreshToken, {
    httpOnly: true,
    secure: env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  res.status(HTTP_STATUS.OK).json(
    ApiResponse.success('Token refreshed', {
      accessToken: tokens.accessToken,
    })
  );
});

export const getMe = asyncHandler(async (req: AuthRequest, res: Response) => {
  const user = await authService.getMe(req.user!.userId);
  res.status(HTTP_STATUS.OK).json(
    ApiResponse.success('User fetched successfully', user)
  );
});
