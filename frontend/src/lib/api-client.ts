export class ApiError extends Error {
  statusCode: number;
  details?: Record<string, string[]>;

  constructor(statusCode: number, message: string, details?: Record<string, string[]>) {
    super(message);
    this.statusCode = statusCode;
    this.details = details;
    this.name = 'ApiError';
  }
}

async function fetchWithAuth<T>(url: string, options: RequestInit = {}): Promise<T> {
  const headers = new Headers(options.headers);
  headers.set('Content-Type', 'application/json');

  const token = localStorage.getItem('auth_token');
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  let response: Response;
  try {
    response = await fetch(url, { ...options, headers });
  } catch {
    throw new ApiError(0, 'Network Error');
  }

  if (!response.ok) {
    let errorData;
    try {
      errorData = await response.json();
    } catch {
      throw new ApiError(response.status, response.statusText);
    }
    throw new ApiError(
      response.status,
      errorData.message || response.statusText,
      errorData.details
    );
  }

  return response.json() as Promise<T>;
}

export const apiClient = {
  get: <T>(url: string) => fetchWithAuth<T>(url, { method: 'GET' }),
  post: <T>(url: string, body: unknown) =>
    fetchWithAuth<T>(url, { method: 'POST', body: JSON.stringify(body) }),
};

