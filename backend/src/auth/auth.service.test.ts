import { describe, it, expect } from 'vitest';
import jwt from 'jsonwebtoken';
import { env } from '../config/env';
import { hashPassword, comparePassword, generateToken, verifyToken } from './auth.service';

describe('Auth Service', () => {
  describe('hashPassword', () => {
    it('produces different output from input', async () => {
      const plain = 'my_secret_password';
      const hash = await hashPassword(plain);
      expect(hash).not.toBe(plain);
      expect(hash).toBeDefined();
    });
  });

  describe('comparePassword', () => {
    it('comparing correct password returns true', async () => {
      const plain = 'my_secret_password';
      const hash = await hashPassword(plain);
      const isMatch = await comparePassword(plain, hash);
      expect(isMatch).toBe(true);
    });

    it('comparing wrong password returns false', async () => {
      const plain = 'my_secret_password';
      const hash = await hashPassword(plain);
      const isMatch = await comparePassword('wrong_password', hash);
      expect(isMatch).toBe(false);
    });
  });

  describe('JWT Tokens', () => {
    const userId = '123';
    const email = 'test@example.com';

    it('generating a token returns a string', () => {
      const token = generateToken(userId, email);
      expect(typeof token).toBe('string');
      expect(token.length).toBeGreaterThan(0);
    });

    it('verifying a valid token returns the payload with sub and email', () => {
      const token = generateToken(userId, email);
      const payload = verifyToken(token);
      expect(payload).toHaveProperty('sub', userId);
      expect(payload).toHaveProperty('email', email);
    });

    it('verifying an invalid token throws', () => {
      expect(() => verifyToken('invalid-token')).toThrow();
    });

    it('verifying an expired token throws', () => {
      const expiredToken = jwt.sign(
        { sub: userId, email },
        env.JWT_SECRET,
        { expiresIn: 0 },
      );
      expect(() => verifyToken(expiredToken)).toThrow();
    });
  });
});