import { useState } from 'react';
import type { SyntheticEvent } from 'react';
import { useNavigate, Navigate, Link } from 'react-router';
import { useAuth } from './auth-context';
import { apiClient, ApiError } from '../lib/api-client';
import type { AuthResponse } from './auth.types';

export function RegisterPage() {
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const [formError, setFormError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [isLoading, setIsLoading] = useState(false);

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const validate = () => {
    let valid = true;
    const errors: Record<string, string[]> = {};
    if (!name.trim()) {
      errors.name = ['Name is required'];
      valid = false;
    }
    if (!email.trim() || !/^\S+@\S+\.\S+$/.test(email)) {
      errors.email = ['Valid email is required'];
      valid = false;
    }
    if (password.length < 8) {
      errors.password = ['Password must be at least 8 characters'];
      valid = false;
    }
    setFieldErrors(errors);
    return valid;
  };

  const handleSubmit = async (e: SyntheticEvent) => {
    e.preventDefault();
    setFormError('');
    if (!validate()) return;

    setIsLoading(true);
    try {
      const data = await apiClient.post<AuthResponse>('/api/auth/register', {
        name,
        email,
        password,
      });
      login(data.token, data.user);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      if (err instanceof ApiError) {
        if (err.statusCode === 409) {
          setFormError('Email already exists');
        } else if (err.statusCode === 400 && err.details) {
          setFieldErrors(err.details);
        } else {
          setFormError(err.message || 'Something went wrong');
        }
      } else {
        setFormError('An unexpected error occurred');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="register-container">
      <h2>Register</h2>
      {formError && <div role="alert" className="form-error">{formError}</div>}
      <form onSubmit={handleSubmit} noValidate>
        <div className="field-group">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={!!fieldErrors.name}
            aria-describedby={fieldErrors.name ? 'name-error' : undefined}
          />
          {fieldErrors.name && (
            <span id="name-error" className="field-error" role="alert">
              {fieldErrors.name[0]}
            </span>
          )}
        </div>
        <div className="field-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={!!fieldErrors.email}
            aria-describedby={fieldErrors.email ? 'email-error' : undefined}
          />
          {fieldErrors.email && (
            <span id="email-error" className="field-error" role="alert">
              {fieldErrors.email[0]}
            </span>
          )}
        </div>
        <div className="field-group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-invalid={!!fieldErrors.password}
            aria-describedby={fieldErrors.password ? 'password-error' : undefined}
          />
          {fieldErrors.password && (
            <span id="password-error" className="field-error" role="alert">
              {fieldErrors.password[0]}
            </span>
          )}
        </div>
        <button type="submit" disabled={isLoading}>
          {isLoading ? 'Loading...' : 'Register'}
        </button>
      </form>
      <p>
        Already have an account? <Link to="/login">Log in</Link>
      </p>
    </div>
  );
}