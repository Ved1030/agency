import { Router } from 'express';
import { register, login, logout, refreshToken, getMe } from '../controllers/index';
import { authenticate } from '../middleware/index';
import { validate } from '../middleware/index';
import { authLimiter } from '../middleware/index';
import { registerSchema, loginSchema, refreshTokenSchema } from '../validations/index';

const router = Router();

router.post('/register', authLimiter, validate(registerSchema), register);
router.post('/login', authLimiter, validate(loginSchema), login);
router.post('/logout', authenticate, logout);
router.post('/refresh-token', validate(refreshTokenSchema), refreshToken);
router.get('/me', authenticate, getMe);

export default router;
