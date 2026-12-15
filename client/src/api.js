import axios from 'axios';

const api = axios.create({
  baseURL: 'https://civiclens-k3kq.onrender.com/api',
  headers: { 'Content-Type': 'application/json' },
  timeout: 30000,
});

api.interceptors.request.use(function (config) {
  const token = localStorage.getItem('civiclens_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;
