import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { env } from '../config/env';

export const hashPassword = async (plain: string): Promise<string> => {
  return bcrypt.hash(plain, 12);
};

export const comparePassword = async (plain: string, hash: string): Promise<boolean> => {
  return bcrypt.compare(plain, hash);
};

export const generateToken = (userId: string, email: string): string => {
  return jwt.sign({ sub: userId, email }, env.JWT_SECRET, {
    algorithm: 'HS256',
    expiresIn: env.JWT_EXPIRES_IN,
  });
};

export const verifyToken = (token: string): { sub: string; email: string } => {
  const payload = jwt.verify(token, env.JWT_SECRET) as { sub: string; email: string };
  return payload;
};