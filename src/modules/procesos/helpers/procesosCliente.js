import apiClient from './apiClient'

export async function listarProcesos() {
    try {
        const response = await apiClient.get('/proceso/mis-procesos');
        console.log('lista procesos:', response);
        return response.data;
    } catch (error) {
        console.error('Error al obtener los datos de proceso:', error);
    }
}