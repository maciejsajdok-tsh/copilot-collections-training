import { describe, it, expect, beforeEach, vi } from 'vitest';
import { apiClient, ApiError } from './api-client';

describe('apiClient', () => {
  const mockFetch = vi.fn();
  globalThis.fetch = mockFetch;

  beforeEach(() => {
    mockFetch.mockReset();
    localStorage.clear();
  });

  it('makes GET request and parses JSON', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ success: true }),
    });

    const result = await apiClient.get('/test');
    expect(result).toEqual({ success: true });
    expect(mockFetch).toHaveBeenCalledWith('/test', expect.objectContaining({ method: 'GET' }));
  });

  it('makes POST request with stringified body', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ success: true }),
    });

    const result = await apiClient.post('/test', { data: 123 });
    expect(result).toEqual({ success: true });
    expect(mockFetch).toHaveBeenCalledWith('/test', expect.objectContaining({
      method: 'POST',
      body: JSON.stringify({ data: 123 }),
    }));
  });

  it('adds Authorization header if token in localStorage', async () => {
    localStorage.setItem('auth_token', 'test-token');
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ success: true }),
    });

    await apiClient.get('/test');
    const callArgs = mockFetch.mock.calls[0][1];
    expect(callArgs.headers.get('Authorization')).toBe('Bearer test-token');
  });

  it('omits Authorization header if no token', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ success: true }),
    });

    await apiClient.get('/test');
    const callArgs = mockFetch.mock.calls[0][1];
    expect(callArgs.headers.get('Authorization')).toBeNull();
  });

  it('throws ApiError on non-2xx response', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: false,
      status: 400,
      json: async () => ({ message: 'Bad Request', details: { field: ['error'] } }),
    });

    try {
      await apiClient.get('/test');
      expect.fail('Should have thrown');
    } catch (err) {
      expect(err).toBeInstanceOf(ApiError);
      expect((err as ApiError).statusCode).toBe(400);
      expect((err as ApiError).message).toBe('Bad Request');
      expect((err as ApiError).details).toEqual({ field: ['error'] });
    }
  });

  it('throws ApiError with statusCode 0 on network error', async () => {
    mockFetch.mockRejectedValueOnce(new Error('Network failure'));

    try {
      await apiClient.get('/test');
      expect.fail('Should have thrown');
    } catch (err) {
      expect(err).toBeInstanceOf(ApiError);
      expect((err as ApiError).statusCode).toBe(0);
      expect((err as ApiError).message).toBe('Network Error');
    }
  });
});