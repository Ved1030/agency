import jwt from 'jsonwebtoken';
import { env } from '../config/env';
import { UserRepository } from '../repositories/index';
import { ApiError } from '../utils/ApiError';
import { HTTP_STATUS } from '../constants/index';
import { UserRole } from '../types/index';
import type { TokenPayload, IUser } from '../types/index';
import { logger } from '../config/logger';

export class AuthService {
  private userRepository: UserRepository;

  constructor() {
    this.userRepository = new UserRepository();
  }

  async register(data: { name: string; email: string; password: string; role?: UserRole }) {
    const existingUser = await this.userRepository.findByEmail(data.email);
    if (existingUser) {
      throw new ApiError(HTTP_STATUS.CONFLICT, 'Email already registered');
    }

    const user = await this.userRepository.create(data as Partial<IUser>);
    const tokens = this.generateTokens(user._id.toString(), user.role);

    await this.userRepository.updateRefreshToken(user._id.toString(), tokens.refreshToken);

    logger.info('User registered successfully', { userId: user._id, email: user.email });

    return {
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      ...tokens,
    };
  }

  async login(email: string, password: string) {
    const user = await this.userRepository.findByEmailWithPassword(email);
    if (!user) {
      throw new ApiError(HTTP_STATUS.UNAUTHORIZED, 'Invalid email or password');
    }

    if (!user.isActive) {
      throw new ApiError(HTTP_STATUS.FORBIDDEN, 'Account is deactivated');
    }

    const isPasswordValid = await (user as any).comparePassword(password);
    if (!isPasswordValid) {
      throw new ApiError(HTTP_STATUS.UNAUTHORIZED, 'Invalid email or password');
    }

    const tokens = this.generateTokens(user._id.toString(), user.role);
    await this.userRepository.updateRefreshToken(user._id.toString(), tokens.refreshToken);

    logger.info('User logged in', { userId: user._id, email: user.email });

    return {
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      ...tokens,
    };
  }

  async logout(userId: string) {
    await this.userRepository.updateRefreshToken(userId, null);
    logger.info('User logged out', { userId });
  }

  async refreshToken(refreshToken: string) {
    try {
      const decoded = jwt.verify(refreshToken, env.JWT_REFRESH_SECRET) as TokenPayload;
      const user = await this.userRepository.findById(decoded.userId);

      if (!user || !user.isActive) {
        throw new ApiError(HTTP_STATUS.UNAUTHORIZED, 'Invalid refresh token');
      }

      const tokens = this.generateTokens(user._id.toString(), user.role);
      await this.userRepository.updateRefreshToken(user._id.toString(), tokens.refreshToken);

      return tokens;
    } catch (error) {
      if (error instanceof ApiError) throw error;
      throw new ApiError(HTTP_STATUS.UNAUTHORIZED, 'Invalid or expired refresh token');
    }
  }

  async getMe(userId: string) {
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new ApiError(HTTP_STATUS.NOT_FOUND, 'User not found');
    }
    return user;
  }

  private generateTokens(userId: string, role: UserRole) {
    const payload: TokenPayload = { userId, role };

    const accessToken = jwt.sign(payload, env.JWT_SECRET, {
      expiresIn: env.JWT_EXPIRES_IN,
    });

    const refreshToken = jwt.sign(payload, env.JWT_REFRESH_SECRET, {
      expiresIn: env.JWT_REFRESH_EXPIRES_IN,
    });

    return { accessToken, refreshToken };
  }
}
