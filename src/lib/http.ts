import axios from 'axios';
import { useAuthStore } from '../store/auth.store';

console.log('BASE URL:', import.meta.env.VITE_API_BASE_URL);

export const http = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
    timeout: 15000,
    headers: {
      'Content-Type': 'application/json',
    },
});

http.interceptors.request.use((config) => {
    const token = useAuthStore.getState().accessToken;

    if (token) {
        config.headers['Authorization'] = `Bearer ${token}`;
    }

    return config;
});