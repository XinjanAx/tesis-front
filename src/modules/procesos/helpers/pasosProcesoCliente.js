import apiClient from './apiClient'

export async function listaPasosProceso(idProceso) {
    try {
        const response = await apiClient.get(`/paso/proceso/${idProceso}`);
        console.log('lista pasos proceso:', response.data);
        return response.data;
    } catch (error) {
        console.error('Error al obtener los datos:', error);
    }
}

export async function asignarResponsablePaso(idPaso, idResposable) {

    try {
        const response = await apiClient.put(`/paso/${idPaso}/${idResposable}`);
        console.log('El responsable se actualizo:', response.data);
        return response.data;
    } catch (error) {
        console.error('Error al obtener los datos:', error);
    }
}

export async function actualizarPaso(idPaso, paso) {


    try {
        console.log('\n\nPaso a actualizar----:',paso);
        const response = await apiClient.put(`/paso/${idPaso}`, paso);
        console.log('El paso se actualizo:', response.data);
        return response.data;
    } catch (error) {
        console.error('Error al obtener los datos:', error);
    }
}


export async function buscarPaso(idPaso) {
    try {
        const response = await apiClient.get(`/paso/${idPaso}`);
        console.log('El paso encontradooo:', response.data);
        return response.data;
    } catch (error) {
        console.error('Error al obtener los datos:', error);
    }
}


export async function validarUsuarioResponsablePaso(idPaso, idPersona) {
    try {
        const response = await apiClient.get(`/paso/${idPaso}/validar-responsable/${idPersona}`);
        console.log('Responsable validacion paso:', response.data);
        return response.data;
    } catch (error) {
        console.error('Error al obtener los datos:', error);
    }
}

