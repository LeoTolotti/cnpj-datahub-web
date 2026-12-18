import {
  getUserLocalStorage,
  setUserLocalStorage,
} from '@/context/AuthProvider/util';
import axios from 'axios';

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
const PREFIX = import.meta.env.VITE_PREFIX;

if (!BACKEND_URL || !PREFIX) {
  throw new Error('ENV não está definida!');
}

export const API = axios.create({
  baseURL: `${BACKEND_URL}${PREFIX}`,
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
      window.location.href = '/login';
    }
    return Promise.reject(error);
  },
);
