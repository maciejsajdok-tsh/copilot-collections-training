import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { RegisterPage } from './register-page';
import { BrowserRouter } from 'react-router';
import { AuthProvider } from './auth-context';
import { apiClient, ApiError } from '../lib/api-client';

vi.mock('../lib/api-client', () => ({
  apiClient: { get: vi.fn(), post: vi.fn() },
  ApiError: class ApiError extends Error {
    statusCode: number;
    details?: unknown;
    constructor(statusCode: number, message: string, details?: unknown) {
      super(message);
      this.statusCode = statusCode;
      this.details = details;
    }
  }
}));

const renderComponent = () => {
  return render(
    <BrowserRouter>
      <AuthProvider>
        <RegisterPage />
      </AuthProvider>
    </BrowserRouter>
  );
};

describe('RegisterPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  it('renders form fields', () => {
    renderComponent();
    expect(screen.getByLabelText(/name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /register/i })).toBeInTheDocument();
  });

  it('validates empty fields', async () => {
    renderComponent();
    fireEvent.click(screen.getByRole('button', { name: /register/i }));
    
    expect(await screen.findByText('Name is required')).toBeInTheDocument();
    expect(screen.getByText('Valid email is required')).toBeInTheDocument();
  });

  it('validates short password', async () => {
    renderComponent();
    const user = userEvent.setup();
    await user.type(screen.getByLabelText(/name/i), 'Test');
    await user.type(screen.getByLabelText(/email/i), 'test@test.com');
    await user.type(screen.getByLabelText(/password/i), '123');
    
    fireEvent.click(screen.getByRole('button', { name: /register/i }));
    
    expect(await screen.findByText('Password must be at least 8 characters')).toBeInTheDocument();
  });

  it('handles successful API call and redirects', async () => {
    vi.mocked(apiClient.post).mockResolvedValueOnce({
      token: 'token',
      user: { id: '1', name: 'Test', email: 'test@test.com' }
    });
    
    renderComponent();
    const user = userEvent.setup();
    await user.type(screen.getByLabelText(/name/i), 'Test');
    await user.type(screen.getByLabelText(/email/i), 'test@test.com');
    await user.type(screen.getByLabelText(/password/i), 'password123');
    
    fireEvent.click(screen.getByRole('button', { name: /register/i }));
    
    expect(apiClient.post).toHaveBeenCalledWith('/api/auth/register', {
      name: 'Test', email: 'test@test.com', password: 'password123'
    });
  });

  it('displays 409 duplicate email error', async () => {
    vi.mocked(apiClient.post).mockRejectedValueOnce(
      new ApiError(409, 'Email already exists')
    );
    
    renderComponent();
    const user = userEvent.setup();
    await user.type(screen.getByLabelText(/name/i), 'Test');
    await user.type(screen.getByLabelText(/email/i), 'test@test.com');
    await user.type(screen.getByLabelText(/password/i), 'password123');
    
    fireEvent.click(screen.getByRole('button', { name: /register/i }));
    
    expect(await screen.findByText('Email already exists')).toBeInTheDocument();
  });

  it('displays generic error on network failure', async () => {
    vi.mocked(apiClient.post).mockRejectedValueOnce(
      new ApiError(0, 'Network Error')
    );
    
    renderComponent();
    const user = userEvent.setup();
    await user.type(screen.getByLabelText(/name/i), 'Test');
    await user.type(screen.getByLabelText(/email/i), 'test@test.com');
    await user.type(screen.getByLabelText(/password/i), 'password123');
    
    fireEvent.click(screen.getByRole('button', { name: /register/i }));
    
    expect(await screen.findByText('Network Error')).toBeInTheDocument();
  });
});
