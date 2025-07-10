import { defineStore } from 'pinia'
import { useProcesoStore } from './procesoStore'


export const useTitulacionStore = defineStore('titulacion', {
    state: () => ({ // Inicializa el estado
        procesoTitulacion: {
            tipoProceso: 'TITULACION',
            requirienteId: '',
            fechaInicio: '',
            fechaFin: null,
            finalizado: false,
            grupo: null,
            idInvolucrados: [],
        }
    }),

    actions: {
        setDatosProcesoGeneral(procesoGeneral) {
            this.procesoTitulacion.procesoGeneral = procesoGeneral
        },

        agregarParticipante(idInvolucrados, grupo) {
            this.procesoTitulacion.participantes.push(idInvolucrados)
            this.procesoTitulacion.grupo = grupo
        },




    },

    //persist: true // Opcional: Guarda los datos en LocalStorage
})


