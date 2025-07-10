import apiClient from './apiClient'

export async function obtenerLogTitulacionFiltrado(idProceso) {
    try {
        const response = await apiClient.get(`/proceso-log/${idProceso}/proceso/seguimiento-titulacion`);
        console.log('Log filtrado titulacion:', response.data);
        return response.data;
    } catch (error) {
        console.error('Error al obtener los logs de proceso de titulacion:', error);
    }
}