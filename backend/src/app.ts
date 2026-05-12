import express from 'express';
import cors from 'cors';
import { env } from './config/env';
import { errorHandler } from './shared/middleware/error-handler.middleware';
import { healthRouter } from './health/health.controller';
import { authRouter } from './auth/auth.controller';
import { authMiddleware } from './shared/middleware/auth.middleware';

const app = express();

app.use(express.json());
app.use(cors({ origin: env.CORS_ORIGIN }));

app.use('/health', healthRouter);

app.use('/api/auth', authRouter);

app.use('/api', authMiddleware);

app.use(errorHandler);

export default app;
