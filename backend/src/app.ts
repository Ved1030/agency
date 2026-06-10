import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import { env } from './config/env';
import { generalLimiter, errorHandler } from './middleware/index';
import routes from './routes/index';
import { logger } from './config/logger';

const app = express();

app.use(helmet());
app.use(cors({
  origin: env.CLIENT_URL,
  credentials: true,
}));
app.use(express.json({ limit: '16kb' }));
app.use(express.urlencoded({ extended: true, limit: '16kb' }));
app.use(cookieParser());

app.use(generalLimiter);

app.use('/api', routes);

app.get('/health', (_req, res) => {
  res.json({
    success: true,
    message: 'VPVM API is running',
    environment: env.NODE_ENV,
    timestamp: new Date().toISOString(),
  });
});

app.use(errorHandler);

export default app;
