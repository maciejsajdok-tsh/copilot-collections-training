import { Request, Response, NextFunction } from 'express';
import { env } from '../../config/env';

export const errorHandler = (
  err: Record<string, unknown> & { statusCode?: number; message?: string; name?: string; stack?: string },
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  const statusCode = (err.statusCode as number) || 500;
  const message = (err.message as string) || 'Internal Server Error';

  res.status(statusCode).json({
    statusCode,
    error: err.name || 'Error',
    message,
    details: env.NODE_ENV === 'production' ? undefined : (err.stack as string),
  });
};
