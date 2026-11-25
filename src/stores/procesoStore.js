import { defineStore } from 'pinia'
import apiClient from '@/modules/procesos/helpers/apiClient'

export const useProcesoStore = defineStore('proceso', {
    state: () => ({
        procesoGeneral: {
            tipoProceso: '',
            requirienteId: '',
            procesoId: null,
            fechaInicio: null,
            fechaFin: null,
            finalizado: false,
        },

        pasosProceso: null,

    }),
    actions: {
        async getProcesoPasosCompleto(processId) {
            try {
                const ProcesoPasosCompleto = await apiClient.get(`/proceso/${processId}/pasos`);
                console.log('lista pasos proceso:', ProcesoPasosCompleto.data);
                this.pasosProceso = ProcesoPasosCompleto.data;
            } catch (error) {
                console.error('Error al obtener los datos:', error);
            }
        },
        setTipoProceso(tipo) {
            this.procesoGeneral.tipoProceso = tipo;
        },        
        setProcesoId(id) {
            this.procesoGeneral.procesoId = id;
        },
        setRequirienteId(id) {
            this.procesoGeneral.requirienteId = id;
        },
        setFechaInicio(fecha) {
            this.procesoGeneral.fechaInicio = fecha;
        },
        setFechaFin(fecha) {
            this.procesoGeneral.fechaFin = fecha;
        },
        setFinalizado(status) {
            this.procesoGeneral.finalizado = status;
        },
        getProcesoId() {
            return this.procesoGeneral.procesoId;
        },
        getRequirienteId() {
            return this.procesoGeneral.requirienteId;
        },
    },
    persist: true // Guarda los datos en LocalStorage
});

