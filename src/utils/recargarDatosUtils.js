import { ESTADOS_PASO, MAP_PASOS_RUTAS } from "@/constants/constants"
import apiClient from "@/modules/procesos/helpers/apiClient"
import { usePasoProcesoStore } from '@/stores/pasoStore';


const pasoStore = usePasoProcesoStore();
/**
 * Actualiza el paso actual en el store.
 * @param {number|string} procesoId - ID del proceso.
 * @param {string|null} [pasoNombre=null] - Nombre del paso a buscar (usado cuando hay más de un paso en curso).
 */
export async function actualizarPasoStore(procesoId = null, pasoNombre = null) {
    // si se necesita colocar una validacion de ningun null o redirigir a HOME
    try {
        const responsePasos = await apiClient.get(`/proceso/${procesoId}/pasos`)
        const pasosActuales = filtrarPasosActuales(responsePasos.data)

        if (pasosActuales && pasosActuales.length > 0) {
            let pasoActual = null;
            if (pasosActuales.length === 1) {
                pasoActual = pasosActuales[0];
            } else {
                pasoActual = pasosActuales.find(paso => paso.pasoNombre === pasoNombre);
            }
            pasoStore.$reset();
            guardarPasoStore(pasoActual);
        } else {
            console.warn("No se encontró un paso válido (EN CURSO) para guardar en el store");
        }
    } catch (error) {
        console.error("no se pudo obtener los paso del proceso", error);
    }
}


function filtrarPasosActuales(pasos) {
    //return pasos.find(paso => paso.pasoEstado === ESTADOS_PASO.EN_CURSO)
    return pasos.filter(paso => paso.pasoEstado === ESTADOS_PASO.EN_CURSO);

}

function guardarPasoStore(pasoActual) {
    console.log('PASO RECARGADOOOOOOO:', JSON.stringify(pasoActual, null, 2));

    pasoStore.setPasoId(pasoActual.pasoId);
    pasoStore.setProcesoId(pasoActual.procesoId);
    pasoStore.setEstado(pasoActual.pasoEstado);
    pasoStore.setPasoNombre(pasoActual.pasoNombre);
    pasoStore.setDescripcionEstado(pasoActual.descripcionEstado)
    pasoStore.setObservacion(pasoActual.observacion)
    pasoStore.setFechaInicio(pasoActual.pasoFechaInicio)
    pasoStore.setRol(pasoActual.rol);
    pasoStore.setResponsableIdPaso(pasoActual.responsableId);
    pasoStore.setCorreoResponsable(pasoActual.responsableCorreo);
    pasoStore.setApellidoResponsable(pasoActual.responsableApellido);
    pasoStore.setNombreResponsable(pasoActual.responsableNombre);
    pasoStore.setTelefonoResponsable(pasoActual.responsableTelefono);


}

export function obtenerRutaPaso(nombreDelPaso) {
    console.log('nombreDelPasoParametrotrtrtrt', nombreDelPaso);
    const rutaPaso = MAP_PASOS_RUTAS[nombreDelPaso];
    console.log('rutaPasoooooooooooooo', rutaPaso);
    return rutaPaso


}


