import apiClient from './apiClient'

export async function insertarCarpetaDocumento(documento) {
    console.log('documento a enviar', documento);

    try {
        const response = await apiClient.post('/carpeta-documento', documento);
        return response.data

    } catch (error) {
        console.error('Error al obtener los datos:', error);
    }
}

export async function obtenerUrlDocumentoPaso(idPaso) {
    console.log('id del paso-----------------------', idPaso);

    try {
        const response = await apiClient.get(`/carpeta-documento/paso/${idPaso}`);
        console.log('URL response:', response);
        return response.data;
    } catch (error) {
        console.error('Error al obtener los datos:', error);
    }
}


export async function actualizarUrlDocumentoPaso(documento) {
  try {
    const pasoId = documento.pasoId;
    console.log('\n----------id actualizar documento',pasoId);
    
    const nombre = encodeURIComponent(documento.nombre); // importante para espacios u otros caracteres
    const response = await apiClient.put(
      `/carpeta-documento/paso/${pasoId}/nombre/${nombre}`,
      documento
    );
    console.log('URL response actualizado:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error al obtener los datos:', error);
    throw error;
  }
}

export async function exiteUrlDocumento(idPaso, docName) {
  try {
    const encodedDocName = encodeURIComponent(docName); // Muy importante para evitar errores por espacios
        
    const response = await apiClient.get(`/carpeta-documento/paso/existe/${idPaso}/${encodedDocName}`);
    return response.data;
  } catch (error) {
    console.error(`Error al comprobar si existe el documento con idPaso: ${idPaso} y nombre: ${docName}`, error);
    return false; // Devuelve false por defecto si hay error
  }
}

