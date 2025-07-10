import axios from 'axios';
import { useAuthStore } from '@/stores/authStore';
import { useLoadingStore } from '@/stores/loadingStore';

const apiClient = axios.create({
  baseURL: process.env.VUE_APP_SPRING_URL,
  timeout: 10000,
});

// Interceptor para incluir el token de autorización
apiClient.interceptors.request.use((config) => {
  const authStore = useAuthStore();
  const token = authStore.user?.token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

// Manejo de respuestas y errores (opcional)
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Manejo de errores global
    if (error.response?.status === 401) {
      // Lógica para redirigir al login o renovar el token
    }
    return Promise.reject(error);
  }
);

// Interceptor para manejar la carga
apiClient.interceptors.request.use((config) => {
    const loadingStore = useLoadingStore();
    loadingStore.setLoading(true);
    return config;
  }, (error) => {
    const loadingStore = useLoadingStore();
    loadingStore.setLoading(false);
    return Promise.reject(error);
  });
  
  apiClient.interceptors.response.use(
    (response) => {
      const loadingStore = useLoadingStore();
      loadingStore.setLoading(false);
      return response;
    },
    (error) => {
      const loadingStore = useLoadingStore();
      loadingStore.setLoading(false);
      return Promise.reject(error);
    }
  );



export default apiClient;