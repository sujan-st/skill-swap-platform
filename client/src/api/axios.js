import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request Interceptor: Attach Access Token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('skillswap_access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor: Auto Refresh Token on 401
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        const refreshToken = localStorage.getItem('skillswap_refresh_token');
        if (!refreshToken) throw new Error('No refresh token');

        const apiBase = import.meta.env.VITE_API_URL || '/api';
        const res = await axios.post(`${apiBase}/auth/refresh`, { refreshToken });
        const { accessToken } = res.data;

        localStorage.setItem('skillswap_access_token', accessToken);
        originalRequest.headers.Authorization = `Bearer ${accessToken}`;

        return api(originalRequest);
      } catch (err) {
        localStorage.removeItem('skillswap_access_token');
        localStorage.removeItem('skillswap_refresh_token');
        return Promise.reject(err);
      }
    }
    return Promise.reject(error);
  }
);

export default api;
