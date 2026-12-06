const configuredUrl = import.meta.env.VITE_API_URL;
const API_URL = (configuredUrl || (import.meta.env.DEV ? 'http://localhost:3000' : '')).replace(/\/$/, '');

export async function apiFetch(path, options = {}) {
  if (!API_URL) throw new Error('VITE_API_URL is not configured for this production build.');
  const token = localStorage.getItem('access_token');
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      Accept: 'application/json',
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  if (!response.ok) {
    let message = `Request failed with status ${response.status}`;
    try {
      const body = await response.json();
      message = Array.isArray(body.message) ? body.message.join(', ') : body.message || message;
    } catch { /* keep status fallback */ }
    if (response.status === 401) {
      localStorage.removeItem('access_token');
      localStorage.removeItem('auth_user');
    }
    throw new Error(message);
  }

  return response.status === 204 ? null : response.json();
}

export { API_URL };
