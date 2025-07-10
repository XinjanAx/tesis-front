import axios from 'axios';

import { useAuthStore } from '@/stores/authStore'; // Asegúrate de que existe este store

const authStore = useAuthStore();
const api = axios.create();
api.defaults.baseURL = 'http://localhost:9090/API/UCE/Posgrado';  // URL de tu API

export async function fetchData() {


  // if (!keycloak.authenticated) {
  //   throw new Error("Usuario no autenticado");
  // }
  
  const token = authStore.user.token; // Obtén el token de Keycloak
  console.log("Token en el api.js: ", token)
  // Verifica si el token está disponible antes de hacer la solicitud
  if (!token) {
    throw new Error('Token no disponible');
  }

  // Realiza la solicitud con el token en los encabezados
  const response = await api.get('/persona', {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,  // Incluye el token en los encabezados
    },
  });

  return response.data;
}
