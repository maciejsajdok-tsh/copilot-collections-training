import { Router, Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { prisma } from '../config/database';
import { hashPassword, comparePassword, generateToken } from './auth.service';
import { registerSchema, loginSchema } from './auth.types';
import { authMiddleware } from '../shared/middleware/auth.middleware';

export const authRouter = Router();

authRouter.post('/register', async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const data = registerSchema.parse(req.body);

    const existingUser = await prisma.user.findUnique({
      where: { email: data.email },
    });

    if (existingUser) {
      res.status(409).json({
        statusCode: 409,
        error: 'Conflict',
        message: 'Email already exists',
      });
      return;
    }

    const hashedPassword = await hashPassword(data.password);
    const user = await prisma.user.create({
      data: {
        email: data.email,
        name: data.name,
        password: hashedPassword,
      },
      select: {
        id: true,
        email: true,
        name: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    const token = generateToken(user.id, user.email);

    res.status(201).json({
      token,
      user,
    });
  } catch (error) {
    if (error instanceof ZodError) {
      res.status(400).json({
        statusCode: 400,
        error: 'Bad Request',
        message: 'Invalid input data',
        details: error.flatten().fieldErrors,
      });
      return;
    }
    next(error);
  }
});

authRouter.post('/login', async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const data = loginSchema.parse(req.body);

    const user = await prisma.user.findUnique({
      where: { email: data.email },
    });

    if (!user) {
      res.status(401).json({
        statusCode: 401,
        error: 'Unauthorized',
        message: 'Invalid email or password',
      });
      return;
    }

    const isMatch = await comparePassword(data.password, user.password);

    if (!isMatch) {
      res.status(401).json({
        statusCode: 401,
        error: 'Unauthorized',
        message: 'Invalid email or password',
      });
      return;
    }

    const token = generateToken(user.id, user.email);

    res.status(200).json({
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
    });
  } catch (error) {
    if (error instanceof ZodError) {
      res.status(400).json({
        statusCode: 400,
        error: 'Bad Request',
        message: 'Invalid input data',
        details: error.flatten().fieldErrors,
      });
      return;
    }
    next(error);
  }
});

authRouter.get('/me', authMiddleware, async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const userId = req.user?.userId;

    if (!userId) {
      res.status(401).json({
        statusCode: 401,
        error: 'Unauthorized',
        message: 'User ID missing from token',
      });
      return;
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        name: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!user) {
      res.status(404).json({
        statusCode: 404,
        error: 'Not Found',
        message: 'User not found',
      });
      return;
    }

    res.status(200).json(user);
  } catch (error) {
    next(error);
  }
});