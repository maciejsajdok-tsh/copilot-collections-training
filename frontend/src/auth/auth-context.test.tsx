import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor, act } from '@testing-library/react';
import { AuthProvider, useAuth } from './auth-context';
import { apiClient } from '../lib/api-client';

vi.mock('../lib/api-client', () => ({
  apiClient: {
    get: vi.fn(),
  },
}));

function TestComponent() {
  const { user, isAuthenticated, login, logout, isLoading } = useAuth();
  
  if (isLoading) return <div>Loading...</div>;
  
  return (
    <div>
      <div data-testid="auth-status">{isAuthenticated ? 'Yes' : 'No'}</div>
      <div data-testid="user-name">{user?.name || 'None'}</div>
      <button onClick={() => login('new-token', { id: '1', email: 'test@test.com', name: 'Test User' })}>Login</button>
      <button onClick={logout}>Logout</button>
    </div>
  );
}

describe('AuthContext', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  it('provides initial unauthenticated state', () => {
    render(<AuthProvider><TestComponent /></AuthProvider>);
    expect(screen.getByTestId('auth-status')).toHaveTextContent('No');
  });

  it('updates state and stores token on login', async () => {
    vi.mocked(apiClient.get).mockResolvedValue({ id: '1', email: 'test@test.com', name: 'Test User' });
    render(<AuthProvider><TestComponent /></AuthProvider>);
    await act(async () => {
      screen.getByText('Login').click();
    });
    await waitFor(() => {
      expect(screen.getByTestId('auth-status')).toHaveTextContent('Yes');
    });
    expect(screen.getByTestId('user-name')).toHaveTextContent('Test User');
    expect(localStorage.getItem('auth_token')).toBe('new-token');
  });

  it('clears state and token on logout', async () => {
    vi.mocked(apiClient.get).mockResolvedValue({ id: '1', email: 'test@test.com', name: 'Test User' });
    render(<AuthProvider><TestComponent /></AuthProvider>);
    await act(async () => {
      screen.getByText('Login').click();
    });
    await waitFor(() => {
      expect(screen.getByTestId('auth-status')).toHaveTextContent('Yes');
    });
    await act(async () => {
      screen.getByText('Logout').click();
    });
    expect(screen.getByTestId('auth-status')).toHaveTextContent('No');
    expect(localStorage.getItem('auth_token')).toBeNull();
  });

  it('validates existing token on mount', async () => {
    localStorage.setItem('auth_token', 'valid-token');
    vi.mocked(apiClient.get).mockResolvedValueOnce({ id: '1', email: 'test@test.com', name: 'Mount User' });
    
    render(<AuthProvider><TestComponent /></AuthProvider>);
    
    expect(screen.getByText('Loading...')).toBeInTheDocument();
    
    await waitFor(() => {
      expect(screen.getByTestId('auth-status')).toHaveTextContent('Yes');
    });
    expect(screen.getByTestId('user-name')).toHaveTextContent('Mount User');
  });

  it('clears token if validation fails on mount', async () => {
    localStorage.setItem('auth_token', 'invalid-token');
    vi.mocked(apiClient.get).mockRejectedValueOnce(new Error('Invalid token'));
    
    render(<AuthProvider><TestComponent /></AuthProvider>);
    
    await waitFor(() => {
      expect(screen.getByTestId('auth-status')).toHaveTextContent('No');
    });
    expect(localStorage.getItem('auth_token')).toBeNull();
  });
});