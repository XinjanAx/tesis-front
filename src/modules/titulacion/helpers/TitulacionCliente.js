import apiClient from '../../procesos/helpers/apiClient'


export async function inscripcionTitulacion(procesoTitulacion) {


  try {
    console.log('Datos a enviar:', procesoTitulacion);

    const response = await apiClient.post('/titulacion/inscripcion', procesoTitulacion)
    console.log('Datos enviados con éxito:', response.data)
  } catch (error) {
    console.error('Error al enviar los datos:', error)
  }
}


//obtiene una persona (TUTOR, REVISOR, LECTOR)  del proceso de titulacion depende del rol que tenga
export async function obtenerDatosResponsablePaso(idProcesoTitulacion, nombrePaso) {

  try {
    //console.log('id proceso para obtener revisor:', idProcesoTitulacion);

    const response = await apiClient.get(`/titulacion/${idProcesoTitulacion}/paso/${nombrePaso}`)
    console.log('calificaion y responsableeeeeeeeeeeeeeeeeeee:', response.data)
    return response.data
  } catch (error) {
    console.error('Error al enviar los datos:', error)
  }
}

export async function insertarCalificacionPasoEspecifico(idProcesoTitulacion, datosPasoCalificacion) {

  try {
    const response = await apiClient.post(`/titulacion/${idProcesoTitulacion}/calificacion`, datosPasoCalificacion)
    return response.data
  } catch (error) {
    console.error('Error al enviar los datos:', error)
  }
}


export async function insertarTutorTitulacion(idProcesoTitulacion, personaTutor) {

  try {
    const response = await apiClient.post(`/titulacion/${idProcesoTitulacion}/tutor`, personaTutor)
    console.log('Tutor obtenido:', response.data)
    return response.data
  } catch (error) {
    console.error('Error al enviar los datos:', error)
  }
}

export async function obtenerTutorTitulacion(idProcesoTitulacion) {

  try {
    const response = await apiClient.get(`/titulacion/${idProcesoTitulacion}/tutor`)
    console.log('Tutor obtenido:', response)
    return response.data
  } catch (error) {
    console.error('Error al enviar los datos:', error)
  }
}
//-------------------------------------------------

export async function insertarPersonaTribunalUno(idProcesoTitulacion, personaTribunalUno) {

  try {
    const response = await apiClient.post(`/titulacion/${idProcesoTitulacion}/tribunal-uno`, personaTribunalUno)
    console.log('Persona Tribunal 1 obtenido:', response.data)
    return response.data
  } catch (error) {
    console.error('Error al enviar los datos:', error)
  }
}

export async function insertarPersonaTribunalDos(idProcesoTitulacion, personaTribunalUno) {

  try {
    const response = await apiClient.post(`/titulacion/${idProcesoTitulacion}/tribunal-dos`, personaTribunalUno)
    console.log('Persona Tribunal 2:', response.data)
    return response.data
  } catch (error) {
    console.error('Error al enviar los datos:', error)
  }
}
//-------------------------------------------------



export async function buscarPersonasTribunal(idProcesoTitulacion) {
  try {
    const response = await apiClient.get(`/titulacion/${idProcesoTitulacion}/tribunal`)
    console.log('Persona lista tribunal:', response)
    return response.data
  } catch (error) {
    console.error('Error al enviar los datos:', error)
  }
}


export async function actualizarFechaDefensa(idProcesoTitulacion, fechaDefensa) {

  try {
    const encodedFecha = encodeURIComponent(fechaDefensa);
    const response = await apiClient.put(`/titulacion/${idProcesoTitulacion}/fecha-defensa/${encodedFecha}`)
    console.log('Persona Tribunal 2:', response.data)
    return response.data
  } catch (error) {
    console.error('Error al enviar los datos:', error)
  }
}

export async function obtenerFechaDefensa(idProcesoTitulacion) {
  try {
    const response = await apiClient.get(`/titulacion/${idProcesoTitulacion}/fecha-defensa`)
    console.log('Persona lista tribunal:', response)
    return response.data
  } catch (error) {
    console.error('Error al enviar los datos:', error)
  }
}



export async function actualizarProcesoTitulacion(idProcesoTitulacion, procesoTitulacionDto) {

  try {
    const response = await apiClient.put(`/titulacion/${idProcesoTitulacion}`, procesoTitulacionDto)
    console.log('PROCESO ACTUALIZADO:', response.data)
    return response.data
  } catch (error) {
    console.error('Error al enviar los datos:', error)
  }
}

export async function obtenerProcesoTitulacion(idProcesoTitulacion) {

  try {
    const response = await apiClient.get(`/titulacion/${idProcesoTitulacion}`)
    console.log('PROCESO Titulacion obtenido: ', response.data)
    return response.data
  } catch (error) {
    console.error('Error al enviar los datos:', error)
  }
}

export async function obtenerCantidadProcesosTitulacion(idTtuor) {
  try {

    const response = await apiClient.get(`/titulacion/cantidad-procesos/persona/${idTtuor}`)
    console.log('numero de PROCESO Titulacion: ', response)
    return response.data
  } catch (error) {
    console.error('Error al enviar los datos:', error)
  }

}


