import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 15000,
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('hiremate_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Do not auto-clear if checking /me
      if (!error.config.url.includes('/auth/me')) {
        localStorage.removeItem('hiremate_token');
        localStorage.removeItem('hiremate_user');
      }
    }
    return Promise.reject(error);
  }
);

export default api;
