import {
  getUserLocalStorage,
  setUserLocalStorage,
} from '@/context/AuthProvider/util';
import axios from 'axios';
import { isDemoMode } from '@/lib/demo';
import { demoAdapter } from '@/mocks/adapter';

function resolveBaseUrl() {
  // Demo mode: requests are answered by the mock API in src/mocks
  if (isDemoMode) return `${import.meta.env.BASE_URL}demo-api/`;

  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const prefix = import.meta.env.VITE_PREFIX;
  if (!backendUrl || !prefix) {
    throw new Error(
      'Set VITE_BACKEND_URL and VITE_PREFIX, or VITE_DEMO_MODE=true to use mock data',
    );
  }
  return `${backendUrl}${prefix}`;
}

export const API = axios.create({
  baseURL: resolveBaseUrl(),
  // Demo mode answers in memory with the mock handlers
  adapter: isDemoMode ? demoAdapter : undefined,
});

API.interceptors.request.use(
  (config) => {
    const user = getUserLocalStorage();
    config.headers.Authorization = user?.token ? `Bearer ${user.token}` : '';
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// Interceptor de resposta
API.interceptors.response.use(
  (response) => response, // se sucesso, apenas retorna
  (error) => {
    // Hooks cannot run here (outside a component), so clear the stored
    // session directly and send the user back to the login page
    if (error.response?.status === 401) {
      setUserLocalStorage(null);
      window.location.href = `${import.meta.env.BASE_URL}login`;
    }
    return Promise.reject(error);
  },
);
