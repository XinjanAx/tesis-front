import { defineStore } from 'pinia';

export const usePasoProcesoStore = defineStore('paso', {
    state: () => ({
        paso: {
            pasoId: '',
            procesoId: null,
            estado: null,
            descripcionEstado: null,
            observacion: null,
            rol: null,
            pasoNombre: null,
            responsableIdPaso: null,
            fechaInicio: null,
            correoResponsable: null,
            nombreResponsable: null,
            apellidoResponsable: null,
            telefonoResponsable: null
        }
    }),
    actions: {

        limpiarPasoStore() {
            this.$reset();  // Limpia completamente el store  
        },
        // Getters
        getPasoId() {
            return this.paso.pasoId;
        },
        getProcesoId() {
            return this.paso.procesoId;
        },
        getEstado() {
            return this.paso.estado;
        },
        getDescripcionEstado() {
            return this.paso.descripcionEstado;
        },
        getObservacion() {
            return this.paso.observacion;
        },
        getRol() {
            return this.paso.rol;
        },
        getResponsableIdPaso() {
            return this.paso.responsableIdPaso;
        },
        getFechaInicio() {
            return this.paso.fechaInicio;
        },
        getCorreoResponsable() {
            return this.paso.correoResponsable;
        },
        getNombreResponsable() {
            return this.paso.nombreResponsable;
        },
        getApellidoResponsable() {
            return this.paso.apellidoResponsable;
        },
        getPasoNombre() {
            return this.paso.pasoNombre;
        },
        getTelefonoResponsable() {
            return this.paso.telefonoResponsable;
        },

        // Setters
        setPasoId(value) {
            this.paso.pasoId = value;
        },
        setProcesoId(value) {
            this.paso.procesoId = value;
        },
        setEstado(value) {
            this.paso.estado = value;
        },
        setDescripcionEstado(value) {
            this.paso.descripcionEstado = value;
        },
        setObservacion(value) {
            this.paso.observacion = value;
        },
        setRol(value) {
            this.paso.rol = value;
        },
        setResponsableIdPaso(value) {
            this.paso.responsableIdPaso = value;
        },
        setFechaInicio(value) {
            this.paso.fechaInicio = value;
        },
        setCorreoResponsable(value) {
            this.paso.correoResponsable = value;
        },

        setApellidoResponsable(value) {
            this.paso.apellidoResponsable = value
        },
        setNombreResponsable(value) {
            this.paso.nombreResponsable = value
        },
        setPasoNombre(value) {
            this.paso.pasoNombre = value
        },
        setTelefonoResponsable(value) {
            this.paso.telefonoResponsable = value
        },


    },

    persist: true
});

