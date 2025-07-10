import { defineStore } from 'pinia'
import { useProcesoStore } from './procesoStore'


export const usePropuestaStore = defineStore('propuesta', {
    state: () => ({ // Inicializa el estado

        url: '',
        procesoId: '',
        pasoId: '',
        estado: '',
        revisor: '',
        nota: null

    }),

    actions: {
        //sets y gets de todos los atributos de propuesta para cada atributo
        setUrl(url) {
            this.url = url;
        },
        getUrl() {
            return this.url;
        },
        setProcesoId(procesoId) {
            this.procesoId = procesoId;
        },
        getProcesoId() {
            return this.procesoId;
        },
        setPasoId(pasoId) {
            this.pasoId = pasoId;
        },
        getPasoId() {
            return this.pasoId;
        },
        setEstado(estado) {
            this.estado = estado;
        },
        getEstado() {
            return this.estado;
        },
        setRevisor(revisor) {
            this.revisor = revisor;
        },
        getRevisor() {
            return this.revisor;
        },
        setNota(nota) {
            this.nota = nota;
        },
        getNota() {
            return this.nota;
        },
        persist: true // Opcional: Guarda los datos en LocalStorage
    }


})


