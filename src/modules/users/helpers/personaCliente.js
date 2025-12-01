import apiClient from '../../procesos/helpers/apiClient'

export async function listarPersonasPorRol(rol, excluirIds = []) {
  try {
    let url = `/persona/roles/${rol}`;

    if (excluirIds.length > 0) {
      const queryString = excluirIds.map(id => `excluirIds=${id}`).join('&');
      url += `?${queryString}`;
    }

    const response = await apiClient.get(url);
    return response.data;
  } catch (error) {
    console.error('Error al obtener los datos:', error);
  }
}


export async function obtenerPersona(idKeycloak) {
  try {
    const response = await apiClient.get(`/persona/idKeycloak/${idKeycloak}`);
    //    console.log('Datos obtenidos:', response);
    return response.data;
  } catch (error) {
    console.error('Error al obtener los datos:', error);
  }
}

// export async function listarPersonasPorRolExcluyendo(rol, idPersonaExcluida) {
//   console.log('lista DE personas excluyendo :' + idPersonaExcluida);
//   try {
//     const response = await apiClient.get(`/persona/roles/${rol}/excluyendo/${idPersonaExcluida}`);
//     console.log('lista DE :' + rol, response);
//     return response.data;
//   } catch (error) {
//     console.error('Error al obtener los datos:', error);
//   }
// }


export async function obtenerMisProcesos(idPersona) {

  try {
    const response = await apiClient.get(`/persona/${idPersona}/mis-procesos`)
    console.log('mis procesos: ', response.data)
    return response.data
  } catch (error) {
    console.error('Error al enviar los datos:', error)
  }
}



export async function insertarPersona(persona) {
  try {
    // Convertir Proxy → Objeto JSON normal
    const data = JSON.parse(JSON.stringify(persona));

    const response = await apiClient.post(
      "/persona",
      data,
      {
        headers: { "Content-Type": "application/json" }
      }
    );

    console.log("PERSONA INGRESADA RESPONSE ", response.data);
    return response.data;

  } catch (error) {
    console.error("Error al enviar los datos:", error);
    throw error;
  }
}

export async function eliminarPersona(idKeycloakPersona) {

  try {
    const response = await apiClient.delete(`persona/${idKeycloakPersona}`)
    console.log('PERSONA eliminada RESPONSE ', response.data)
    return response.data
  } catch (error) {
    console.error('Error al enviar los datos:', error)
  }
}


export async function actualizarPersona(idPersona, persona) {

  try {
    const response = await apiClient.put(`/persona/${idPersona}`, persona)

    console.log("-----persona",persona);
    
    console.log('PERSONA ACTUALIZADA RESPONSE ', response.data)
    return response.data
  } catch (error) {
    console.error('Error al enviar los datos:', error)
  }
}

export async function buscarPersonaPorCedula(cedula) {

  try {
    const response = await apiClient.get(`/persona/cedula/${cedula}`,)
    console.log('PERSONA encontrada RESPONSE ', response.data)
    return response.data
  } catch (error) {
    console.error('Error al enviar los datos:', error)
  }
}


export async function buscarTodosPersona() {

  try {
    const response = await apiClient.get('/persona')
    console.log('PERSONAS OBTENIDAS ', response.data)
    return response.data
  } catch (error) {
    console.error('Error al enviar los datos:', error)
  }
}


// export async function insertarPersonaKeycloak(userKeycloak) {

//   try {
//     const response = await apiClient.post('/keycloak/user/create', userKeycloak)
//     console.log('PERSONA KEYCLOAK RESPONSE ', response.data)
//     return response.data
//   } catch (error) {
//     console.error('Error al enviar los datos:', error)
//   }
// }



