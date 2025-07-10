<template>
    <div class="min-h-screen  dark:bg-gray-800 dark:border-gray-700">
        <div
            class="max-w-full mx-auto rounded-lg shadow-md text-gray-900 dark:text-white  p-10 dark:bg-gray-800 dark:border-gray-700">
            <h1 class="text-4xl font-bold text-center mb-4">Proceso de titulación</h1>
            <div class="overflow-hidden relative mb-8">
                <BarraProgreso :currentStep="8" class="w-full" />
            </div>

            <div class="mb-8">
                <h2 class="text-2xl font-medium mb-4">Paso 8. Revisión del trabajo de titulación
                    <BotonRecargarDatos @click="recargarDatos" />
                </h2>
                <p class="text-gray-900 dark:text-white"> <strong>Responsable:</strong> {{
                    datosVistaRevisionLectores.responsable }}
                    {{ datosVistaRevisionLectores.nombreResponsable }} {{ datosVistaRevisionLectores.apellidoResponsable
                    }}
                </p>
                <p class="text-gray-900 dark:text-white"> <strong>Fecha inicial etapa:</strong> {{
                    formatFecha(datosVistaRevisionLectores.fechaInicio) }}</p>
            </div>


            <div v-if="validarResponsablePaso(datosVistaRevisionLectores.idResponsablePaso)">
                <!-- Instrucciones para la secretaría -->
                <div class="mb-8">
                    <h2 class="mb-2 text-lg font-medium text-gray-900 dark:text-white">Instrucciones</h2>
                    <ul class="max-w-full space-y-1 text-gray-500 list-disc list-inside dark:text-gray-400">
                        <li class="text-sm">
                            <strong>Si el trabajo no es aprobado:</strong>
                            <ul class="list-disc pl-5">
                                <li>Seleccione la opción <strong>"Observar Trabajo"</strong> en el apartado 2.</li>
                                <li>Indique los motivos en el campo de <strong>observaciones</strong>.</li>
                                <li>Puede adjuntar un enlace con observaciones detalladas para que el estudiante pueda
                                    corregir el
                                    trabajo.</li>
                            </ul>
                        </li>
                        <li class="text-sm">
                            <strong>Si el trabajo es aprobado:</strong>
                            <ul class="list-disc pl-5">
                                <li>Seleccione la opción <strong>"Aprobar Trabajo"</strong> en el apartado 2.</li>
                                <li>Complete todos los campos requeridos.</li>
                                <li>Asegúrese de incluir el conjunto de documentos previamente entregados por el
                                    estudiante.</li>
                            </ul>
                        </li>

                        <li class="text-sm">Suba <strong>un solo enlace</strong> que contenga ambos archivos requeridos.
                        </li>
                    </ul>
                </div>

                <!-- Instruccion 1 -->

                <!-- link de la documentación del estudiante para la secretaría -->
                <div class="mb-8">
                    <label for="helper-text" class="block mb-6 text-sm font-medium text-gray-900 dark:text-white">
                        1. Link del trabajo final:
                        <a :href="datosVistaRevisionLectores.urlTrabajoTitulacion" target="_blank"
                            class="text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300">
                            {{ datosVistaRevisionLectores.urlTrabajoTitulacion }}
                        </a>
                    </label>
                </div>

                <div v-if="mostrarFormularioEnvio">

                    <!-- Radio buttons -->
                    <div class="mb-8">
                        <label class="block mb-6 text-sm font-medium text-gray-900 dark:text-white">2. Marque una
                            opción,
                            dependiendo
                            si
                            el trabajo de titulación es aprobado o no</label>
                        <div class="flex items-center space-x-4 mb-4">
                            <label class="flex items-center">
                                <input type="radio" v-model="selectedReporteStatus" value="linkAprobado"
                                    class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600">
                                <span class="ml-2 text-base ">Aprobar</span>
                            </label>
                            <label class="flex items-center">
                                <input type="radio" v-model="selectedReporteStatus" value="linkRechazado"
                                    class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600">
                                <span class="ml-2 text-base">Solicitar correcciones</span>
                            </label>
                        </div>
                    </div>

                    <!-- Sección de observaciones -->
                    <div v-if="selectedReporteStatus === 'linkRechazado'" class="mt-4">
                        <div class="mb-8">
                            <label for="link-informe-aprobacion"
                                class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                                3. Link del informe de la revisión del trabajo de titulación para el estudiante
                            </label>
                            <input v-model="datosVistaRevisionLectores.urlRevisionLectorDeTrabajoTitulacion" type="url"
                                id="link-informe-aprobacion" :disabled="accionConfirmada"
                                class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                placeholder="https://onedrive.com/ejemplo/carpeta/informe-revision-trabajo-titulacion" />
                        </div>
                        <label class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                            Observaciones del trabajo de titulación (máximo 250 caracteres)
                        </label>
                        <textarea v-model="datosVistaRevisionLectores.observaciones" rows="4"
                            class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                            placeholder="Describa los inconvenientes encontrados...">
            </textarea>

                        <button @click="validarObservaciones"
                            class="mt-2 bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline">
                            Enviar Observaciones
                        </button>
                    </div>

                    <div v-if="selectedReporteStatus === 'linkAprobado'">
                        <!-- Campo para subir el link del informe de aprobación -->
                        <div class="mb-8">
                            <label for="link-informe-aprobacion"
                                class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                                3. Link del informe de la revisión del trabajo de titulación
                            </label>
                            <input v-model="datosVistaRevisionLectores.urlRevisionLectorDeTrabajoTitulacion" type="url"
                                id="link-informe-aprobacion" :disabled="accionConfirmada"
                                class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                placeholder="https://onedrive.com/ejemplo/carpeta/revision-trabajo-titulacion" />
                        </div>

                        <div class="mb-8">
                            <label for="link-informe-aprobacion"
                                class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                                4. Calificación del trabajo de titulación <div class="font-bold">(La nota debe estar en
                                    un rango de
                                    entre 16 y 20 para aprobar)</div>
                            </label>
                            <input v-model="datosVistaRevisionLectores.calificacionTrabajoLectoria"
                                @input="validarNumero" type="text" id="calificacion" :disabled="accionConfirmada"
                                class="text-center text-lg bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500 block max-w-40 p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                placeholder="0.00" pattern="[0-9]*" inputmode="numeric" />
                        </div>


                        <!-- Botón para aprobar y notificar -->
                        <div class="mb-8 flex justify-center">
                            <button @click="validarAprobacion"
                                :disabled="!datosVistaRevisionLectores.urlRevisionLectorDeTrabajoTitulacion || !datosVistaRevisionLectores.calificacionTrabajoLectoria || accionConfirmada"
                                class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline disabled:bg-gray-400 disabled:cursor-not-allowed">
                                Enviar reporte
                            </button>
                        </div>
                    </div>
                </div>
                <div v-else class="mb-8 p-4 bg-green-100 rounded-lg dark:bg-green-800">
                    <p class="text-green-700 dark:text-green-200">
                        ✔️ Se ha procesado la petición correctamente.
                    </p>
                </div>


                <!-- Modal confirmación envío -->
                <Modal :showConfirmacion="showConfirmarEnvio" :mensajeConfirmacion="mensajeConfirmacion"
                    @cerrar-modal="showConfirmarEnvio = false" @confirmar-accion=" confirmarEnvio()" />

                <!-- Modal éxito envío -->
                <Modal :showExito="showSuccessEnvio"
                    :mensajeExito="'El plan de titulación ha sido aprobado y notificado correctamente.'"
                    @cerrar-modal="showSuccessEnvio = false" />

                <!-- Modal de Advertencia -->
                <Modal :showWarning="showWarning" :tituloAdvertencia="'Advertencia'" :mensajeAdvertencia="mensajeError"
                    @cerrar-modal="showWarning = false" />
            </div>
            <div v-else>
                <!-- componente infomacion -->
                <InformacionResponsable :nombre="datosVistaRevisionLectores.nombreResponsable"
                    :apellido="datosVistaRevisionLectores.apellidoResponsable"
                    :correo="datosVistaRevisionLectores.correoResponsable"
                    :telefono="datosVistaRevisionLectores.telefonoResponsable"
                    :responsable="datosVistaRevisionLectores.responsable" />
            </div>

            <div v-if="validarRoles([ROL_SECRETARIA, ROL_ADMINISTRADOR])">
                <TablaSeguimientoProcesoTitulacion :logsProcesoTitulacion="logsProcesados" />
            </div>

        </div>
    </div>
</template>

<script>

/*------------------------------------------------------------------*/
/************************************************************** */
/*ESTE COMPONENTE ES MUY SIMILAR A APROBAR PLAN DE TITULACION*----------------------------------------------------------------------/
/*SE DEBE REVISAR SI HACER UN COMPONENTE COMUN*
/************************************************************** */
/*------------------------------------------------------------------*/

import BarraProgreso from '../components/BarraProgreso.vue';
import Modal from '@/modules/titulacion/components/Modal.vue';

import InformacionResponsable from '@/modules/procesos/components/InformacionResponsable.vue';
import TablaSeguimientoProcesoTitulacion from '@/modules/procesos/components/TablaSeguimientoLogs.vue'
import BotonRecargarDatos from '@/modules/procesos/components/BotonRecargarDatos.vue';
import { actualizarPasoStore, obtenerRutaPaso } from '@/utils/recargarDatosUtils';
import { obtenerLogTitulacionFiltrado } from '@/modules/procesos/helpers/logsProcesoCliente'
import { formatFecha } from '@/utils/dateUtils.js';
import { validarStoreNoNull } from '@/utils/dataValidationUtils';
import { useAuthStore } from "@/stores/authStore";
import { usePasoProcesoStore } from '@/stores/pasoStore';
import { useProcesoStore } from '@/stores/procesoStore'
import { ROLES, PASO_NOMBRE } from '@/constants/constants';

import { insertarCalificacionPasoEspecifico, obtenerDatosResponsablePaso } from '../helpers/TitulacionCliente'
import { insertarCarpetaDocumento, actualizarUrlDocumentoPaso, obtenerUrlDocumentoPaso, exiteUrlDocumento } from '@/modules/procesos/helpers/carpetaDocumentoCliente';
import { asignarResponsablePaso, actualizarPaso, buscarPaso } from '../../procesos/helpers/pasosProcesoCliente';


const pasoStore = usePasoProcesoStore();
const procesoStore = useProcesoStore();


export default {
    components: {
        BarraProgreso,
        Modal,
        InformacionResponsable,
        TablaSeguimientoProcesoTitulacion,
        BotonRecargarDatos
    },

    data() {
        return {
            // Variables para control de vistas
            showWarning: false,
            showConfirmarEnvio: false,
            showSuccessEnvio: false,
            accionConfirmada: false, // Estado para bloquear cambios después de confirmar
            selectedReporteStatus: '',
            mensajeConfirmacion: '',
            mensajeError: null,
            mostrarFormularioEnvio: false,

            // Datos del paso
            datosVistaRevisionLectores: {
                responsable: 'Lector',
                fechaInicio: null,
                estado: null,
                calificacionTrabajoLectoria: null,
                urlTrabajoTitulacion: '',
                urlRevisionLectorDeTrabajoTitulacion: '',
                observaciones: '',
                idResponsablePaso: null,
                nombreResponsable: null,
                apellidoResponsable: null,
                telefonoResponsable: null,
                correoResponsable: null
            },


            pasoActualCompletado: {
                fechaInicio: new Date(),
                estado: 'FINALIZADO',
                descripcionEstado: 'Completado',
                observacion: '',
            },
            pasoActualRechazado: {
                fechaInicio: new Date(),
                estado: 'PENDIENTE',
                descripcionEstado: 'Rechazado',
                observacion: '',
            },
            pasoSiguienteAprobado: {
                fechaInicio: new Date(),
                estado: 'EN_CURSO',
                descripcionEstado: 'En curso',

            },
            pasoSiguienteCorregir: {
                fechaInicio: new Date(),
                estado: 'EN_CURSO',
                descripcionEstado: 'Corrigiendo',

            },
            pasoAnterior: {
                fechaInicio: new Date(),
                estado: 'EN_CURSO',
                descripcionEstado: 'Corrigiendo',
                observacion: '',

            },
            ROL_SECRETARIA: ROLES.SECRETARIA,
            ROL_ADMINISTRADOR: ROLES.ADMINISTRADOR,
            logsProceso: [],
        };
    },
    created() {
        if (this.validarStoreNoNull(pasoStore.getResponsableIdPaso(), pasoStore.getPasoId())) {
            this.inicializarDatos();
        }

    },

    computed: {

        authStore() {
            return useAuthStore();
        },
        logsProcesados() {
            return this.logsProceso;
        },

    },

    methods: {
        validarStoreNoNull,
        formatFecha,
        // Acceso al store de autenticación para validar roles
        validarRol(rol) {
            return this.authStore.tieneRol(rol);
        },
        validarRoles(roles) {
            return this.authStore.tieneAlgunRol(roles);
        },
        validarResponsablePaso(idResponsable) {
            return this.authStore.esResponsablePaso(idResponsable);
        },
        async recargarDatos() {
            try {
                await actualizarPasoStore(pasoStore.getProcesoId(), PASO_NOMBRE.REVISION_LECTOR_2)
                const rutaRedireccion = obtenerRutaPaso(pasoStore.getPasoNombre())

                if (this.$route.path === rutaRedireccion) {
                    // Estamos en la misma ruta → recargar datos manualmente
                    this.resetData();
                    await this.inicializarDatos();
                } else {
                    // Redirige a otra vista → el nuevo componente se montará y llamará su mounted()
                    this.$router.push(rutaRedireccion);
                }
            } catch (error) {
                console.error('Error al recargar los datos:', error);
            }
        },

        //funcion para inicializar los datos de la vista
        async inicializarDatos() {
            try {
                this.datosVistaRevisionLectores.fechaInicio = pasoStore.getFechaInicio();
                this.datosVistaRevisionLectores.urlTrabajoTitulacion = await this.obtenerUrlDocPaso(pasoStore.getPasoId());

                this.datosVistaRevisionLectores.apellidoResponsable = pasoStore.getApellidoResponsable();
                this.datosVistaRevisionLectores.nombreResponsable = pasoStore.getNombreResponsable();
                this.datosVistaRevisionLectores.telefonoResponsable = pasoStore.getTelefonoResponsable();
                this.datosVistaRevisionLectores.correoResponsable = pasoStore.getCorreoResponsable();
                this.datosVistaRevisionLectores.idResponsablePaso = pasoStore.getResponsableIdPaso();
                if (this.validarRoles([ROLES.SECRETARIA, ROLES.ADMINISTRADOR])) {
                    this.logsProceso = await obtenerLogTitulacionFiltrado(pasoStore.getProcesoId());
                }
                this.comprobarMostrarInput();
            } catch (error) {
                console.error("Error al inicializar los datos de la vista:", error);
            }

        },



        async obtenerUrlDocPaso(pasoId) {

            try {
                if (await exiteUrlDocumento(pasoId + 1)) {
                    const { url } = await obtenerUrlDocumentoPaso(pasoId + 1);//DIRENCIA CON EL REVLECTOR2
                    return url;
                }
                const { url } = await obtenerUrlDocumentoPaso(pasoId - 3); //DIRENCIA CON EL REVLECTOR2
                return url;
            } catch (error) {
                console.error("Error al obtener la URL del documento:", error);
            }

        },

        // Método para confirmar la aprobación
        async confirmarEnvio() {
            try {

                this.guardarUrlDocumento();
                const pasoId = pasoStore.getPasoId();
                if (this.selectedReporteStatus === 'linkAprobado') {
                    this.guardarCalificacionLectoria(this.datosVistaRevisionLectores.calificacionTrabajoLectoria);

                    this.pasoActualCompletado.observacion = this.datosVistaRevisionLectores.observaciones
                    const responsePasoActualizado = await actualizarPaso(pasoId, this.pasoActualCompletado);
                    pasoStore.setDescripcionEstado(responsePasoActualizado.descripcionEstado);
                } else {
                    this.pasoActualRechazado.observacion = this.datosVistaRevisionLectores.observaciones
                    const responsePasoActualizado = await actualizarPaso(pasoId, this.pasoActualRechazado);
                    pasoStore.setDescripcionEstado(responsePasoActualizado.descripcionEstado);
                }
                this.comprobarPasoCorreccion(pasoId);
                //this.actualizarPasoProceso(pasoStore.getPasoId());

            }
            catch (error) {
                console.error('Error al en el envio del plan de tesis:', error);
            }
            this.showConfirmarEnvio = false;
            this.accionConfirmada = true; // Bloquear cambios después de confirmar
            this.showSuccessEnvio = true;
            this.mostrarFormularioEnvio = false;

        },



        async guardarUrlDocumento() {

            const documento = {
                pasoId: pasoStore.getPasoId(),
                procesoId: pasoStore.getProcesoId(),
                url: this.datosVistaRevisionLectores.urlRevisionLectorDeTrabajoTitulacion,
            }
            try {
                if (!await exiteUrlDocumento(documento.pasoId)) {
                    await insertarCarpetaDocumento(documento)

                } else {
                    await actualizarUrlDocumentoPaso(documento)
                }
            } catch (error) {
                console.error('Error al enviar la documentación:', error);
            }

        },

        async actualizarPasoProceso(pasoId) {
            try {
                this.pasoActualCompletado.observacion = this.datosVistaRevisionLectores.observaciones
                const responsePasoActualizado = await actualizarPaso(pasoId, this.pasoActualCompletado);
                pasoStore.setDescripcionEstado(responsePasoActualizado.descripcionEstado);

                this.comprobarPasoCorreccion(pasoId);

            } catch (error) {
                console.error('Error al actualizar el informe:', error);
            }

        },

        async comprobarPasoCorreccion(pasoId) {
            try {
                const pasoCorreccionLetoria = await buscarPaso(pasoId + 1);
                //const calificacion = await obtenerDatosResponsablePaso(pasoStore.getProcesoId(), 'revision_lector_1');
                console.log('pasoCorreccionLetoriaaaaaaaaaaa', pasoCorreccionLetoria);
                if (pasoCorreccionLetoria.descripcionEstado === 'Pendiente') await asignarResponsablePaso(pasoStore.getPasoId() + 1, procesoStore.getRequirienteId());

                // if (calificacion.calificacionPaso === null) {
                //     await actualizarPaso(pasoId + 1, this.pasoSiguienteCorregir);
                // } else {
                if (this.datosVistaRevisionLectores.calificacionTrabajoLectoria !== null) {
                    await actualizarPaso(pasoId + 1, this.pasoSiguienteAprobado);
                } else {
                    await actualizarPaso(pasoId + 1, this.pasoSiguienteCorregir);
                }
                //x| }

            } catch (error) {
                console.error('Error al actualizar el Paso Correccion:', error);
            }

        },


        // Método para validar la aprobación
        validarAprobacion() {
            if (!this.datosVistaRevisionLectores.urlRevisionLectorDeTrabajoTitulacion && !this.datosVistaRevisionLectores.calificacionTrabajoLectoria) {
                this.mensajeError = 'Por favor, complete todos los campos requeridos.'
                this.showWarning = true;
                return;
            }
            if (!this.esUrlValida(this.datosVistaRevisionLectores.urlRevisionLectorDeTrabajoTitulacion)) {
                this.mensajeError = 'Por favor, ingrese un enlace válido.'
                this.showWarning = true;
                return;
            }
            if (this.datosVistaRevisionLectores.calificacionTrabajoLectoria < 16 || this.datosVistaRevisionLectores.calificacionTrabajoLectoria > 20) {
                this.mensajeError = 'La calificación debe estar entre 16 y 20 puntos.';
                this.datosVistaRevisionLectores.calificacionTrabajoLectoria = null;
                this.showWarning = true;
                return;
            }
            this.mensajeConfirmacion = '¿Está seguro que desea aprobar la lectoriacon la calificacion de ' + this.datosVistaRevisionLectores.calificacionTrabajoLectoria + ' y enviare informe de aprobación?';
            this.showConfirmarEnvio = true;
        },


        async guardarCalificacionLectoria(notaLectoria) {

            const datosPasoCalificacion = {
                calificacionPaso: notaLectoria,
                nombrePaso: pasoStore.paso.pasoNombre
            }
            try {
                await insertarCalificacionPasoEspecifico(pasoStore.getProcesoId(), datosPasoCalificacion);
            } catch (error) {
                console.log("Error al guardar la calificacion:", error);
            }
        },

        validarObservaciones() {

            if (!this.datosVistaRevisionLectores.urlRevisionLectorDeTrabajoTitulacion && !this.datosVistaRevisionLectores.observaciones) {
                this.mensajeError = 'Por favor, complete todos los campos requeridos.'
                this.showWarning = true;
                return;
            }
            if (!this.esUrlValida(this.datosVistaRevisionLectores.urlRevisionLectorDeTrabajoTitulacion)) {
                this.mensajeError = 'Por favor, ingrese un enlace válido.'
                this.showWarning = true;
                return;
            }
            if (this.datosVistaRevisionLectores.observaciones.trim() === '') {
                this.mostrarError('Por favor ingrese observaciones.');
                return
            }
            this.mensajeConfirmacion = '¿Está seguro que desea enviar estas observaciones?';
            this.showConfirmarEnvio = true;
        },
        mostrarError(mensaje) {
            this.mensajeError = mensaje;
            this.showWarning = true;
        },

        resetData() {
            Object.assign(this.$data, this.getDefaultData());
        },

        getDefaultData() {
            return {
                // Variables para control de vistas
                showWarning: false,
                showConfirmarEnvio: false,
                showSuccessEnvio: false,
                accionConfirmada: false, // Estado para bloquear cambios después de confirmar
                selectedReporteStatus: '',
                mensajeConfirmacion: '',
                mensajeError: null,
                mostrarFormularioEnvio: false,

                // Datos del paso
                datosVistaRevisionLectores: {
                    responsable: 'Lector',
                    fechaInicio: null,
                    estado: null,
                    calificacionTrabajoLectoria: null,
                    urlTrabajoTitulacion: '',
                    urlRevisionLectorDeTrabajoTitulacion: '',
                    observaciones: '',
                    idResponsablePaso: null,
                    nombreResponsable: null,
                    apellidoResponsable: null,
                    telefonoResponsable: null,
                    correoResponsable: null
                },


                pasoActualCompletado: {
                    fechaInicio: new Date(),
                    estado: 'FINALIZADO',
                    descripcionEstado: 'Completado',
                    observacion: '',
                },
                pasoActualRechazado: {
                    fechaInicio: new Date(),
                    estado: 'PENDIENTE',
                    descripcionEstado: 'Rechazado',
                    observacion: '',
                },
                pasoSiguienteAprobado: {
                    fechaInicio: new Date(),
                    estado: 'EN_CURSO',
                    descripcionEstado: 'En curso',

                },
                pasoSiguienteCorregir: {
                    fechaInicio: new Date(),
                    estado: 'EN_CURSO',
                    descripcionEstado: 'Corrigiendo',

                },
                pasoAnterior: {
                    fechaInicio: new Date(),
                    estado: 'EN_CURSO',
                    descripcionEstado: 'Corrigiendo',
                    observacion: '',

                },
                ROL_SECRETARIA: ROLES.SECRETARIA,
                ROL_ADMINISTRADOR: ROLES.ADMINISTRADOR,
                logsProceso: [],
            };
        },

        esUrlValida(url) {
            const regex = /^(https?:\/\/)[^\s$.?#].[^\s]*$/;
            return regex.test(url);
        },
        validarNumero(event) {
            let valor = event.target.value;
            // Expresión regular: Máximo 2 enteros y 2 decimales
            let regex = /^(?:[0-9]|1[6-9]|20)(?:\.\d{0,2})?$/;
            if (!regex.test(valor)) {
                valor = valor.slice(0, -1); // Elimina el último carácter si no cumple
            }
            // Asegurar que no supere 20.00
            if (parseFloat(valor) > 20) {
                valor = "20.00";
            }
            event.target.value = valor;
            this.datosVistaRevisionLectores.calificacionTrabajoLectoria = valor;
        },
        comprobarMostrarInput() {

            return pasoStore.getDescripcionEstado() === 'En curso' ? this.mostrarFormularioEnvio = true : this.mostrarFormularioEnvio = false;
        },
    },
};
</script>

<style>
/* Puedes agregar estilos personalizados aquí si es necesario */
</style>