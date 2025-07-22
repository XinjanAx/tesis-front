import apiClient from '../../procesos/helpers/apiClient'


export async function inscripcionDisenio(procesoDisenio) {
  console.log('API base URL:', apiClient.defaults.baseURL);
  try {
    console.log('Datos a enviar:', procesoDisenio);

    const response = await apiClient.post('/disenio/inscripcion', procesoDisenio)
    console.log('Datos enviados con éxito:', response.data)
  } catch (error) {
    console.error('Error al enviar los datos:', error)
  }
}

export async function obtenerProcesoDisenio(procesoId) {
  try {
    const response = await apiClient.get(`/disenio/procesoID/${procesoId}`);    
    return response.data; // Retorna todo el objeto ProcesoDisenio
  } catch (error) {
    console.error('Error al obtener el proceso de diseño:', error);
    return null;
  }
}


