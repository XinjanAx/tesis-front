<template>
    <div class="min-h-screen bg-gray-50 p-8 dark:bg-gray-800 dark:border-gray-700">
        <div
            class="max-w-full mx-auto rounded-lg shadow-md text-gray-900 dark:text-white bg-gray-50 p-10 dark:bg-gray-800 dark:border-gray-700">
            <!-- Encabezado -->
            <h1 class="text-4xl font-bold text-center mb-4">Proceso de titulación</h1>

            <!-- Barra de progreso -->
            <div class="overflow-hidden relative mb-8">
                <BarraProgreso :currentStep="4" class="w-full" />
            </div>

            <!-- Sección de información principal -->
            <div class="mb-8">
                <h2 class="text-2xl font-medium mb-4">Paso 4. Corrección plan de titulación</h2>
                <p class="text-gray-900 dark:text-white">Responsable: {{ datosVistaCorreccionPlan.responsable }}</p>
                <p class="text-gray-900 dark:text-white">Fecha inicial etapa: {{
                    formatFecha(datosVistaCorreccionPlan.fechaInicio) }}</p>
            </div>

            <div v-if="validarResponsablePaso(datosVistaCorreccionPlan.idResponsablePaso)">
                <!-- Grid de documentos e instrucciones -->
                <div class="grid grid-cols-2 gap-12 mb-8">
                    <!-- Documentos requeridos -->
                    <div>
                        <div class="mb-8">
                            <h2 class="mb-2 text-lg font-medium text-gray-900 dark:text-white">Detalle documentos a
                                enviar:
                            </h2>
                            <ul class="max-w-full space-y-1 text-gray-500 list-disc list-inside dark:text-gray-400">
                                <li class="text-sm">Corrección del Plan de titulación (TT005 Trabajo de titulación ó
                                    TT007
                                    Artículo)</li>

                            </ul>
                        </div>
                    </div>

                    <!-- Instrucciones -->
                    <div>
                        <div class="mb-8">
                            <h2 class="mb-2 text-lg font-medium text-gray-900 dark:text-white">Instrucciones</h2>
                            <ul class="max-w-full space-y-1 text-gray-500 list-disc list-inside dark:text-gray-400">
                                <li class="text-sm">Organice los documentos en una carpeta con un nombre claro y
                                    relacionado
                                    con su
                                    trámite.</li>
                                <li class="text-sm">Asegúrese de que los documentos sean legibles y estén completos.
                                </li>
                                <li class="text-sm">No modifique ni elimine la carpeta o los archivos después de
                                    subirlos.
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>


                <!-- Formulario de envío -->
                <div v-if="mostrarInputUrl">
                    <div class="mb-8">
                        <label for="helper-text" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                            1. Inserte el link de la carpeta de OneDrive con la corrección del documento en el siguiente
                            campo

                        </label>
                        <input v-model="datosVistaCorreccionPlan.urlCorreccionPropuesta" type="url" id="helper-text"
                            aria-describedby="helper-text-explanation"
                            class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                            placeholder="https://onedrive.com/ejemplo/carpeta/documentos" :disabled="!mostrarInputUrl">
                    </div>

                    <button @click="validarEnvio"
                        class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800"
                        :disabled="!mostrarInputUrl">
                        {{ datosVistaCorreccionPlan.descripcionEstado == 'En curso' ? 'Enviar' : 'Enviar Corrección' }}
                    </button>
                </div>

                <!-- Mensaje de confirmación -->
                <div v-else class="mb-8 p-4 bg-green-100 rounded-lg dark:bg-green-800">
                    <p class="text-green-700 dark:text-green-200">
                        ✔️ Documentos enviados correctamente. Por favor espere la revisión de sus documentos.
                    </p>
                </div>

                <!-- Tabla de estado del proceso -->
                <div class="flex justify-center mb-8">
                    <div class="relative overflow-x-auto w-full">
                        <h2 class="text-xl font-semibold mb-4 text-center">Tabla de Seguimiento</h2>
                        <table class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                            <thead
                                class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                                <tr>
                                    <th scope="col" class="px-6 py-3 text-center">Estado paso: Registro propuesta</th>
                                    <th scope="col" class="px-6 py-3 text-center">Observaciones</th>
                                    <th scope="col" class="px-6 py-3 text-center">Revisor</th>
                                    <th scope="col" class="px-6 py-3 text-center">Nota</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
                                    <td class="px-6 py-4 text-center">{{ datosVistaCorreccionPlan.descripcionEstado }}
                                    </td>
                                    <td class="px-6 py-4 text-center">
                                        {{ datosVistaCorreccionPlan.observacion == null ? 'Aún no hay observaciones' :
                                            datosVistaCorreccionPlan.observacion }}
                                    </td>
                                    <td class="px-6 py-4 text-center">
                                        {{ datosVistaCorreccionPlan.revisor == null ? 'Aun no se ha asignado un revisor'
                                            :
                                            datosVistaCorreccionPlan.revisor }}
                                    </td>
                                    <td class="px-6 py-4 text-center">
                                        {{ datosVistaCorreccionPlan.nota == null ? '-' : datosVistaCorreccionPlan.nota
                                        }}
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <!-- Botón siguiente -->
                <div v-if="datosVistaCorreccionPlan.descripcionEstado == 'APROBADO'" class="flex justify-end">
                    <button
                        class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800">
                        Siguiente
                    </button>
                </div>
            </div>

            <div v-else>
                <InformacionResponsable :nombre="datosVistaCorreccionPlan.nombreResponsable"
                    :apellido="datosVistaCorreccionPlan.apellidoResponsable"
                    :correo="datosVistaCorreccionPlan.correoResponsable"
                    :telefono="datosVistaCorreccionPlan.telefonoResponsable"
                    :responsable="datosVistaCorreccionPlan.responsable" />
            </div>

            <!-- MODALES -->
            <!-- Modal de Confirmación -->
            <Modal :showConfirmacion="mostrarConfirmacion"
                :mensajeConfirmacion="'¿Está seguro que desea enviar los documentos al Consejo de Posgrado?'"
                @cerrar-modal="mostrarConfirmacion = false" @confirmar-accion="confirmarEnvio" />

            <!-- Modal de Éxito -->
            <Modal :showExito="mostrarExito"
                :mensajeExito="'Sus documentos han sido recibidos correctamente y serán revisados por Secretaría de Posgrado.'"
                @cerrar-modal="mostrarExito = false" />

            <!-- Modal de Advertencia -->
            <Modal :showWarning="mostrarModalAdvertencia" :tituloAdvertencia="'Advertencia'"
                :mensajeAdvertencia="mensajeError" @cerrar-modal="mostrarModalAdvertencia = false" />

        </div>


    </div>
</template>

<script>
import BarraProgreso from '../components/BarraProgreso.vue';
import Modal from '@/modules/titulacion/components/Modal.vue';
import InformacionResponsable from '@/modules/procesos/components/InformacionResponsable.vue';
import { formatFecha } from '@/utils/dateUtils.js';

import { usePasoProcesoStore } from '@/stores/pasoStore';
import { useAuthStore } from "@/stores/authStore";
import { insertarCarpetaDocumento, actualizarUrlDocumentoPaso, obtenerUrlDocumentoPaso, exiteUrlDocumento } from '@/modules/procesos/helpers/carpetaDocumentoCliente';
import { obtenerDatosResponsablePaso } from '../helpers/TitulacionCliente';
import { validarInicializacion } from '@/utils/dataValidationUtils';

//import { usePropuestaStore } from '@/stores/propuestaStore';
import { asignarResponsablePaso, actualizarPaso } from '../../procesos/helpers/pasosProcesoCliente';

const pasoStore = usePasoProcesoStore();

export default {
    components: {
        BarraProgreso,
        Modal,
        InformacionResponsable
    },

    data() {
        return {
            mostrarExito: false,
            mostrarConfirmacion: false,
            mostrarModalAdvertencia: false,
            mostrarInputUrl: false,
            mensajeError: '',
            mostrarFormularioEnvio: false,


            datosVistaCorreccionPlan: {
                responsable: 'Estudiante', // Rol responsable
                observacion: null,
                descripcionEstado: '',
                estado: null,
                revisor: null,
                nota: null,
                fechaInicio: null,
                urlCorreccionPropuesta: '',

                idResponsablePaso: null,
                nombreResponsable: null,
                apellidoResponsable: null,
                telefonoResponsable: null,
                correoResponsable: null
            },

            pasoActual: {
                fechaInicio: new Date(),
                estado: 'FINALIZADO',
                descripcionEstado: 'Completado',
            },
            pasoAnterior: {
                fechaInicio: new Date(),
                estado: 'EN_CURSO',
                descripcionEstado: 'En curso',
            },
            documentoCorreccion: {
                url: '',
                pasoId: null,
                descripcionEstado: 'Completado'
            },
            ID_SECRETARIA: 5,
            PASO_REVISOR: 'revision_idoneidad'
        };
    },

    created() {
        if (this.validarInicializacion(pasoStore.getResponsableIdPaso(), pasoStore.getPasoId())) {

            this.inicializarDatosTabla();

        }

        //this.pasoActual.estado = pasoStore.getEstado();
        this.pasoActual.fechaInicio = pasoStore.getFechaInicio();
    },

    computed: {
        authStore() {
            return useAuthStore();
        },

    },

    methods: {
        validarInicializacion,
        formatFecha,
        validarResponsablePaso(idResponsable) {
            return this.authStore.esResponsablePaso(idResponsable);
        },
        inicializarDatosTabla() {
            this.obtenerDatosTabla();
            this.comprobarMostrarInput();
        },

        async obtenerDatosTabla() {
            await this.obtenerDatosRevisorNota();
            this.datosVistaCorreccionPlan.observacion = pasoStore.getObservacion();
            this.datosVistaCorreccionPlan.descripcionEstado = pasoStore.getDescripcionEstado();
            this.datosVistaCorreccionPlan.fechaInicio = pasoStore.getFechaInicio();
            this.datosVistaCorreccionPlan.idProceso = pasoStore.getProcesoId();

            this.datosVistaCorreccionPlan.idResponsablePaso = pasoStore.getResponsableIdPaso();
            this.datosVistaCorreccionPlan.apellidoResponsable = pasoStore.getApellidoResponsable();
            this.datosVistaCorreccionPlan.nombreResponsable = pasoStore.getNombreResponsable();
            this.datosVistaCorreccionPlan.telefonoResponsable = pasoStore.getTelefonoResponsable();
            this.datosVistaCorreccionPlan.correoResponsable = pasoStore.getCorreoResponsable();
            this.comprobarMostrarInput();

        },

        async obtenerDatosRevisorNota() {
            try {
                const response = await obtenerDatosResponsablePaso(pasoStore.getProcesoId(), this.PASO_REVISOR);
                this.datosVistaCorreccionPlan.revisor = response.responsableCalificacion;
                this.datosVistaCorreccionPlan.nota = response.calificacionPaso;
            } catch (error) {
                this.mostrarError('Error al obtener datos del revisor');
            }
        },

        async confirmarEnvio() {
            this.mostrarConfirmacion = false;

            try {

                this.guardarUrlDocumento();
                //Actualizar paso Actual
                const responsePasoActualizado = await actualizarPaso(pasoStore.getPasoId(), this.pasoActual);
                pasoStore.setDescripcionEstado(responsePasoActualizado.descripcionEstado);
                this.datosVistaCorreccionPlan.descripcionEstado = pasoStore.paso.descripcionEstado;

                //actualizar el paso anterior()
                await actualizarPaso(pasoStore.getPasoId() - 1, this.pasoAnterior);

                this.mostrarInputUrl = false;
                this.mostrarExito = true;

            } catch (error) {
                this.mostrarError('Error al enviar documentos');
            }
        },

        async guardarUrlDocumento() {
            const documento = {
                pasoId: pasoStore.getPasoId(),
                procesoId: pasoStore.getProcesoId(),
                url: this.datosVistaCorreccionPlan.urlCorreccionPropuesta,
            };

            if (await exiteUrlDocumento(documento.pasoId)) {
                await actualizarUrlDocumentoPaso(documento);
            } else {
                await insertarCarpetaDocumento(documento);
            }
        },

        validarFormatoEnlace(url) {
            const regex = /^(https?:\/\/)[^\s$.?#].[^\s]*$/;
            return regex.test(url);
        },

        mostrarError(mensaje) {
            this.mensajeError = mensaje;
            this.mostrarModalAdvertencia = true;
        },

        validarEnvio() {
            if (!this.datosVistaCorreccionPlan.urlCorreccionPropuesta) {
                this.mostrarError('Por favor ingrese un enlace');
                return;
            }

            if (!this.validarFormatoEnlace(this.datosVistaCorreccionPlan.urlCorreccionPropuesta)) {
                this.mostrarError('El enlace no válido');
                return;
            }

            this.mostrarConfirmacion = true;
        },

        comprobarMostrarInput() {
            return pasoStore.getDescripcionEstado() === 'En curso' || pasoStore.getDescripcionEstado() === 'Corrigiendo' ? this.mostrarInputUrl = true : this.mostrarInputUrl = false;
        }
    }
};
</script>