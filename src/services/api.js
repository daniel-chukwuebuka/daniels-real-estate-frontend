import axios from 'axios';

const api = axios.create({ baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1' });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('dre_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

let refreshing = null;
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config;
    if (error.response?.status === 401 && original && !original._retry) {
      const refreshToken = localStorage.getItem('dre_refresh_token');
      if (refreshToken) {
        original._retry = true;
        try {
          refreshing = refreshing || axios.post(`${api.defaults.baseURL}/auth/refresh`, { refresh_token: refreshToken });
          const { data } = await refreshing;
          refreshing = null;
          localStorage.setItem('dre_token', data.access_token);
          localStorage.setItem('dre_refresh_token', data.refresh_token);
          original.headers.Authorization = `Bearer ${data.access_token}`;
          return api(original);
        } catch {
          refreshing = null;
        }
      }
      localStorage.removeItem('dre_token');
      localStorage.removeItem('dre_refresh_token');
      localStorage.removeItem('dre_user');
      if (!window.location.pathname.includes('/login')) window.location.href = '/login';
    }
    return Promise.reject(error);
  },
);

export const apiError = (error, fallback = 'Something went wrong. Please try again.') =>
  error?.response?.data?.error?.message || error?.response?.data?.detail || fallback;

export default api;
