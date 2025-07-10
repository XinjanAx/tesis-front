<template>
  <div class="mt-10 min-h-full dark:bg-gray-800 dark:border-gray-700">
    <div
      class="max-w-full mx-auto rounded-lg shadow-md text-gray-900 dark:text-white  p-10 dark:bg-gray-800 dark:border-gray-700">
      <!-- Encabezado -->
      <h1 class="text-4xl font-bold text-center mb-4">Proceso de titulación</h1>
      <div class="overflow-hidden relative mb-8">
        <BarraProgreso :currentStep="2" class="w-full" />
      </div>

      <h2 class="text-2xl font-medium mb-4">Paso 2. Revisión de documentación
        <BotonRecargarDatos @click="recargarDatos" />
      </h2>

      <div class="grid grid-cols-2 gap-12">
        <div class="mb-8">

          <p class="text-gray-900 dark:text-white">Responsable: {{ datosVistaRevDocumentacion.responsable }}
            {{ datosVistaRevDocumentacion.nombreResponsable }} {{ datosVistaRevDocumentacion.apellidoResponsable }} </p>
          <p class="text-gray-900 dark:text-white">Fecha inicial etapa: {{
            formatFecha(datosVistaRevDocumentacion.fechaInicio) }}</p>
        </div>

      </div>


      <div v-if="showEsResponsablePaso">
        <!-- link de la documentación del estudiante para secretaría -->
        <div v-if="mostrarFormularioEnvio">
          <!-- Formulario de envio de documentación/Asignacion de Revisor -->

          <div v-if="mostrarFormularioInicialAsignacion">

            <div class="grid grid-cols-2 gap-12">
              <div class="mb-8">
                <label for="helper-text" class="block mb-4 text-sm font-medium text-gray-900 dark:text-white">
                  1. Link de la documentación enviada por el estudiante para revisión
                </label>
                <a :href="datosVistaRevDocumentacion.urlDocEstudiante" target="_blank"
                  class="text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300">
                  {{ datosVistaRevDocumentacion.urlDocEstudiante }}
                </a>
              </div>
              <div v-if="showEsResponsablePaso" class="mb-2">
                <InstruccionesGenerales />
              </div>
            </div>

            
            <div class="mb-10 ">
              <label for="helper-text" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                2. Revise la disponibilidad del tutor solicitado por el estudiante
              </label>

              <div class="flex flex-col lg:flex-row gap-x-10 gap-y-4 mb-10  min-w-fit max-w-md">
                <div class="flex flex-col justify-end min-h-[3.5rem]">
                  <form class="  h-fit">
                    <label for="underline_select" class="sr-only">Seleccione un docente</label>
                    <select id="underline_select" v-model="docenteTutorSeleccionado"
                      class="block py-2.5 px-6 w-full text-sm text-gray-500 bg-transparent border-0 border-b-2 border-gray-200 appearance-none dark:text-gray-600 dark:border-gray-700 focus:outline-none focus:ring-0 focus:border-gray-200 peer">
                      <option value="" disabled> Seleccione un docente</option>
                      <option class="text-gray-900 dark:text-white"
                        v-for="docente in datosVistaRevDocumentacion.listaDocentesTutores" :key="docente"
                        :value="docente">

                        {{
                          docente.nombre }} {{ docente.apellido }}</option>
                    </select>
                  </form>
                </div>

                <div class="flex flex-col justify-end min-h-[3.5rem]">
                  <button @click="comprobarDisponibilidadTutor(docenteTutorSeleccionado)"
                    :disabled="!docenteTutorSeleccionado" :class="{ 'cursor-not-allowed': !docenteTutorSeleccionado }"
                    type="button"
                    class="w-fit h-fit text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center inline-flex items-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
                    Comprobar
                    <svg class="rtl:rotate-180 w-3.5 h-3.5 ms-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"
                      fill="none" viewBox="0 0 14 10">
                      <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M1 5h12m0 0L9 1m4 4L9 9" />
                    </svg>
                  </button>
                </div>



                <div class="flex flex-col justify-end min-h-[3.5rem]">
                  <p v-if="mensajeDisponibilidadTutor"
                    class="text-base font-bold w-full max-w-sm whitespace-normal break-words leading-snug"
                    :class="auxDisponibilidadTutor == 1 ? 'text-green-600 dark:text-green-400' : auxDisponibilidadTutor == 2 ? 'text-yellow-600 dark:text-yellow-400' : 'text-red-600 dark:text-red-400'">
                    {{ mensajeDisponibilidadTutor }}
                  </p>
                </div>

              </div>
              <!-- Autorización por parte del Vicedecanato -->
              <div v-if="auxDisponibilidadTutor == 2" class="flex w-fit flex-col items-start ">
                <label for="helper-text" class="block mb-6 text-sm font-medium  text-gray-900 dark:text-white">
                  2.1. Una vez que haya obtenido la autoriación del vicedecanato, marque la casilla para continuar
                </label>
                <label
                  class=" flex relative group font-semibold animate-bounce items-center align-middle justify-center">
                  <input type="checkbox" v-model="autorizacionVicedecanato" class="mr-2" :value="true">
                  <span>Se ha autorizado al tutor por parte del Vicedecanato</span>
                </label>
              </div>

            </div>


            <div v-if="mostrarFormularioEnvio">
              <!-- Input de tipo radio para verificar requisitos -->

              <div class="mb-8">
                <label class="block mb-6 text-sm font-medium text-gray-900 dark:text-white">
                  3. Marque una opción, dependiendo si cumple o no con los requisitos de la documentación
                </label>
                <div class="flex flex-col md:flex-row gap-10">
                  <!-- aprobar documentación -->
                  <label class="flex items-center relative group font-semibold"
                    :class="{ 'opacity-50': !autorizacionVicedecanato, 'opacity-100': autorizacionVicedecanato }">
                    <input type="radio" v-model="cumpleRequisitos" :value="true"
                      :disabled="!tutorDisponible && !autorizacionVicedecanato" class="mr-2"
                      :class="{ 'cursor-not-allowed': !tutorDisponible && cumpleRequisitos == null }">
                    <span>Aprobar documentación</span>

                    <!-- Tooltip -->
                    <div v-if="!tutorDisponible && cumpleRequisitos == null && !autorizacionVicedecanato"
                      class="absolute -bottom-8 left-0 text-xs text-white bg-red-500 px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">
                      Se debe validar el tutor
                    </div>
                  </label>

                  <!-- Rechazar documentación -->
                  <label class="flex items-center relative group font-semibold"
                    :class="{ 'opacity-50': !autorizacionVicedecanato, 'opacity-100': autorizacionVicedecanato }">
                    <input type="radio" v-model="cumpleRequisitos" :value="false"
                      :disabled="!tutorDisponible && !autorizacionVicedecanato" class="mr-2"
                      :class="{ 'cursor-not-allowed': !tutorDisponible && cumpleRequisitos == null }">
                    <span>Rechazar documentación</span>

                    <!-- Tooltip -->
                    <div v-if="!tutorDisponible && cumpleRequisitos == null && !autorizacionVicedecanato"
                      class="absolute -bottom-8 left-0 text-xs text-white bg-red-500 px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">
                      Se debe validar el tutor
                    </div>
                  </label>

                </div>




                <!-- Selector de docente revisor (solo si cumple requisitos) -->
                <div v-if="cumpleRequisitos === true && autorizacionVicedecanato == true" class="mt-6">

                  <div class="mb-8">
                    <label for="helper-text" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                      4. Adjunte a la documentacion enviada por el estudiante, <strong>la rúbrica y la carta de
                        calificación</strong>
                    </label>
                    <input v-model="datosVistaRevDocumentacion.urlDocumentacionAprobada" type="url" id="helper-text"
                      aria-describedby="helper-text-explanation"
                      class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                      placeholder="https://onedrive.com/ejemplo/carpeta/documentos" :disabled="!mostrarFormularioEnvio">
                  </div>

                  <label class="block mb-6 text-sm font-medium text-gray-900 dark:text-white">
                    5. Asignar docente revisor (Haga clic para desplegar la lista de docentes)
                  </label>
                  <div class="flex flex-col lg:flex-row gap-x-10 gap-y-4 mb-6 min-w-fit max-w-md">
                    <!-- Reducir el ancho a la mitad -->

                    <form class="h-fit">
                      <label for="underline_select" class="sr-only">Seleccione un docente</label>
                      <select id="underline_select" v-model="docenteRevisorSeleccionado"
                        class="block py-2.5 px-6 w-full text-sm text-gray-500 bg-transparent border-0 border-b-2 border-gray-200 appearance-none dark:text-gray-400 dark:border-gray-700 focus:outline-none focus:ring-0 focus:border-gray-200 peer">
                        <option value="" disabled>Seleccione un docente</option>
                        <option v-for="docente in datosVistaRevDocumentacion.listaDocentesRevisores" :key="docente"
                          :value="docente">
                          {{
                            docente.nombre }} {{ docente.apellido }}</option>
                      </select>
                    </form>
                  </div>
                </div>
              </div>

              <!-- Campo de observaciones (solo si no cumple) -->
              <div v-if="cumpleRequisitos === false" class="mb-8">
                <label class="block mb-6 text-sm font-medium text-gray-900 dark:text-white">
                  4. Escriba las observaciones correspondientes a los documentos (maximo 250 caracteres)
                </label>
                <label for="observaciones" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                  Observaciones
                </label>
                <textarea v-model="datosVistaRevDocumentacion.observaciones" id="observaciones" rows="3"
                  class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                  placeholder="Ingrese las observaciones"></textarea>
              </div>

              <!-- Botón para enviar la documentación (solo si se ha asignado un revisor) -->
              <div v-if="docenteRevisorSeleccionado" class="flex mb-6 mt-6">
                <button @click="validarEnvio"
                  class="bg-blue-700 hover:bg-blue-800  text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline">
                  Enviar documentación
                </button>
              </div>

              <!-- Botón mandar a corregir -->
              <div v-else-if="cumpleRequisitos === false" class="flex mb-6 mt-6">
                <button @click="showCorregirModal = true"
                  class="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline">
                  Corregir
                </button>
              </div>
            </div>
          </div>


          <!-- Formulario de estudiante para revisor -->
          <div v-if="mostrarFormularioCorreccionesEstudiante">
            <div class="mb-8">
              <label for="helper-text" class="block mb-6 text-sm font-medium text-gray-900 dark:text-white">
                1. Link del informe corregido por el estudiante para enviar al docente revisor
              </label>
              <a :href="datosVistaRevDocumentacion.urlDocEstudiante" target="_blank"
                class="text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300">
                {{ datosVistaRevDocumentacion.urlDocEstudiante }}
              </a>
            </div>

            <div>
              <button @click="showEnviarModalNotificacionRevisor = true"
                class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline">
                Notificar revisor
              </button>
            </div>
          </div>
          <!-- Formulacio de revisor para estudiante -->
          <div v-if="mostrarFormularioInformeRevisor">
            <div class="mb-8">
              <label for="helper-text" class="block mb-6 text-sm font-medium text-gray-900 dark:text-white">
                1. Link de la documentación enviada por el docente revisor para corrección
              </label>
              <a :href="datosVistaRevDocumentacion.urlDocEstudiante" target="_blank"
                class="text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300">
                {{ datosVistaRevDocumentacion.urlDocEstudiante }}
              </a>
            </div>
            <button @click="showEnviarModalNotificacionEstudiante = true"
              class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline">
              Notificar estudiante
            </button>
          </div>


        </div>
        <div v-else class="mb-8 p-4 bg-green-100 rounded-lg dark:bg-green-800">
          <p class="text-green-700 dark:text-green-200">
            ✔️ Se ha procesado la petición correctamente.
          </p>
        </div>
      </div>
      <div v-else>
        <!-- componente infomacion -->
        <InformacionResponsable :nombre="datosVistaRevDocumentacion.nombreResponsable"
          :apellido="datosVistaRevDocumentacion.apellidoResponsable"
          :correo="datosVistaRevDocumentacion.correoResponsable"
          :telefono="datosVistaRevDocumentacion.telefonoResponsable"
          :responsable="datosVistaRevDocumentacion.responsable" />
      </div>

      <div v-if="validarRol('secretaria')">
        <TablaSeguimientoProcesoTitulacion :logsProcesoTitulacion="logsProcesados" />
      </div>


      <!-- Modal confirmación envío -->
      <Modal :showConfirmacion="showEnviarModal"
        :mensajeConfirmacion="'¿Está seguro de enviar la documentación al revisor seleccionado?'"
        @cerrar-modal="showEnviarModal = false" @confirmar-accion="confirmarEnviarDocumentacion" />

      <!-- Modal de Advertencia -->
      <Modal :showWarning="showWarning" :tituloAdvertencia="'Advertencia'" :mensajeAdvertencia="warningMessage"
        @cerrar-modal="showWarning = false" />

      <!-- Modal confirmación notificación estudiante -->
      <Modal :showConfirmacion="showEnviarModalNotificacionEstudiante"
        :mensajeConfirmacion="'Presione confirmar para enviar la notificación al estudiante'"
        @cerrar-modal="showEnviarModalNotificacionEstudiante = false"
        @confirmar-accion="confirmarEnviarNotificacionEstudiante" />

      <!-- Modal confirmación notificación revisor -->
      <Modal :showConfirmacion="showEnviarModalNotificacionRevisor"
        :mensajeConfirmacion="'Presione confirmar para enviar la notificación al revisor'"
        @cerrar-modal="showEnviarModalNotificacionRevisor = false"
        @confirmar-accion="confirmarEnviarNotificacionRevisor" />

      <!-- Modal confirmación corrección -->
      <Modal :showConfirmacion="showCorregirModal" :tituloAdvertencia="'Confirmar acción'"
        :mensajeConfirmacion="'¿Está seguro de enviar las correcciones?'" @cerrar-modal="showCorregirModal = false"
        @confirmar-accion="ConfirmarEnviarACorregir" />


      <!-- Modal éxito envio-->
      <Modal :showExito="showSuccessEnvio" :mensajeExito="'La documentación ha sido enviada al revisor correctamente.'"
        @cerrar-modal="showSuccessEnvio = false" />

      <!-- Modal éxito corrección -->
      <Modal :showExito="showSuccessCorreccion"
        :mensajeExito="'Las observaciones han sido enviadas para corrección exitosamente.'"
        @cerrar-modal="showSuccessCorreccion = false" />


    </div>
  </div>
</template>

<script>
import BarraProgreso from '../components/BarraProgreso.vue';
import Modal from '@/modules/titulacion/components/Modal.vue';
import InformacionResponsable from '@/modules/procesos/components/InformacionResponsable.vue';
import TablaSeguimientoPaso from '../components/TablaSeguimiento.vue';
import TablaSeguimientoProcesoTitulacion from '@/modules/procesos/components/TablaSeguimientoLogs.vue'
import InstruccionesGenerales from '../components/InstruccionesGenerales.vue';
import BotonRecargarDatos from '@/modules/procesos/components/BotonRecargarDatos.vue';
import { actualizarPasoStore, obtenerRutaPaso } from '@/utils/recargarDatosUtils';

import { formatFecha } from '@/utils/dateUtils.js';
import { useAuthStore } from "@/stores/authStore";
import { usePasoProcesoStore } from '@/stores/pasoStore';
import { useProcesoStore } from '@/stores/procesoStore'
import { validarStoreNoNull } from '@/utils/dataValidationUtils';
import { ROLES } from '@/constants/constants';

import { obtenerLogTitulacionFiltrado } from '@/modules/procesos/helpers/logsProcesoCliente'
import { listarPersonasPorRol } from '@/modules/users/helpers/personaCliente';
import { insertarCarpetaDocumento, obtenerUrlDocumentoPaso, exiteUrlDocumento } from '@/modules/procesos/helpers/carpetaDocumentoCliente';
import { asignarResponsablePaso, actualizarPaso } from '../../procesos/helpers/pasosProcesoCliente';
import { buscarPaso } from '../../procesos/helpers/pasosProcesoCliente'
import { obtenerCantidadProcesosTitulacion } from '@/modules/titulacion/helpers/TitulacionCliente'


const pasoStore = usePasoProcesoStore();
const procesoStore = useProcesoStore();

export default {
  components: {
    BarraProgreso,
    Modal,
    InformacionResponsable,
    TablaSeguimientoProcesoTitulacion,
    TablaSeguimientoPaso,
    InstruccionesGenerales,
    BotonRecargarDatos

  },

  data() {
    return {
      showEsResponsablePaso: false,
      // Variables de control de vistas
      docenteRevisorSeleccionado: '', // Docente revisor asignado
      docenteTutorSeleccionado: '', // Docente revisor asignado
      mensajeDisponibilidadTutor: '',
      warningMessage: '',
      auxDisponibilidadTutor: null,
      tutorDisponible: false,
      autorizacionVicedecanato: false,
      showEnviarModal: false,
      showCorregirModal: false,
      showEnviarModalNotificacionEstudiante: false,
      showEnviarModalNotificacionRevisor: false,
      showSuccessEnvio: false,
      showWarning: false,
      showSuccessCorreccion: false,
      mostrarFormularioEnvio: false,
      mostrarFormularioResponsable: false,

      cumpleRequisitos: null, // Estado de verificación de requisitos (null, true, false)
      mostrarSeleccionDocente: true,

      mostrarFormularioInicialAsignacion: false,
      mostrarFormularioInformeRevisor: false,
      mostrarFormularioCorreccionesEstudiante: false,

      // Datos del paso / proceso

      datosVistaRevDocumentacion: {

        responsable: 'Secretaría de Posgrado',
        fechaInicio: null,
        estado: null,
        listaDocentesRevisores: [],
        listaDocentesTutores: [],
        urlDocEstudiante: '',
        urlInformeDocente: '',
        urlDocumentacionAprobada: '',
        observaciones: '',

        idResponsablePaso: null,
        nombreResponsable: null,
        apellidoResponsable: null,
        telefonoResponsable: null,
        correoResponsable: null
      },

      pasoAprobado: {
        fechaInicio: new Date(),
        estado: 'FINALIZADO',
        descripcionEstado: 'Completado',
        observacion: '',
      },
      pasoSiguiente: {
        fechaInicio: new Date(),
        estado: 'EN_CURSO',
        descripcionEstado: 'En curso',

      },

      pasoActualRechazado: {
        estado: 'PENDIENTE',
        descripcionEstado: 'Rechazado',
        observacion: '',

      },
      pasoAnteriorCorregir: {
        fechaInicio: new Date(),
        estado: 'EN_CURSO',
        descripcionEstado: 'Corrigiendo',
      },

      logsProceso: [],

    };
  },

  created() {
    this.esResponsablePaso(pasoStore.getResponsableIdPaso())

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
    }

  },

  methods: {
    formatFecha,
    validarStoreNoNull,    // Acceso al store de autenticación para validar roles
    validarRol(rol) {
      return this.authStore.tieneRol(rol);
    },
    validarRoles(roles) {
      return this.authStore.tieneAlgunRol(roles);
    },
    async esResponsablePaso(idResponsable) {
      this.showEsResponsablePaso = await this.authStore.validarResponsablePaso(idResponsable);
    },

    async recargarDatos() {

      try {
        await actualizarPasoStore(pasoStore.getProcesoId())
        const rutaRedireccion = obtenerRutaPaso(pasoStore.getPasoNombre())

        if (this.$route.path === rutaRedireccion) {
          // Estamos en la misma ruta → recargar datos manualmente
          this.resetData();
          this.esResponsablePaso(pasoStore.getResponsableIdPaso());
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
        this.datosVistaRevDocumentacion.fechaInicio = pasoStore.getFechaInicio();
        this.datosVistaRevDocumentacion.idResponsablePaso = pasoStore.getResponsableIdPaso();
        this.datosVistaRevDocumentacion.estado = pasoStore.getEstado();

        if (this.validarRol('secretaria')) {

          this.listaDocentes()
          this.logsProceso = await obtenerLogTitulacionFiltrado(pasoStore.getProcesoId());
          this.datosVistaRevDocumentacion.urlDocEstudiante = await this.obtenerUrlDocumentoPaso(pasoStore.getPasoId());

        } else {


          this.datosVistaRevDocumentacion.apellidoResponsable = pasoStore.getApellidoResponsable();
          this.datosVistaRevDocumentacion.nombreResponsable = pasoStore.getNombreResponsable();
          this.datosVistaRevDocumentacion.telefonoResponsable = pasoStore.getTelefonoResponsable();
          this.datosVistaRevDocumentacion.correoResponsable = pasoStore.getCorreoResponsable();
        }

        this.comprobarMostrarFormulario();
      }
      catch (error) {
        console.error('Error al inicializar los datos:', error);
      }

    },

    // obtiene una lista de docentes solo disponible para el rol de SECRETARIA
    async listaDocentes() {
      try {
        this.datosVistaRevDocumentacion.listaDocentesTutores = await listarPersonasPorRol(ROLES.DOCENTE);
        this.datosVistaRevDocumentacion.listaDocentesRevisores = this.datosVistaRevDocumentacion.listaDocentesTutores.filter(
          docente => docente.id !== this.docenteTutorSeleccionado?.id
        );
      }
      catch (error) {
        console.error('Error al obtener la lista de docentes:', error);
      }

    },
    //obteine el url del paso anterior
    async obtenerUrlDocumentoPaso(pasoId) {
      try {
        let urlPaso;
        if (pasoStore.getDescripcionEstado() === 'En curso') {
          if (await exiteUrlDocumento(pasoId - 1)) {
            const { url } = await obtenerUrlDocumentoPaso(pasoId - 1);
            urlPaso = url;
          }
        } else if (pasoStore.getDescripcionEstado() === 'Corrigiendo') {
          if (await exiteUrlDocumento(pasoId + 1)) {
            const { url } = await obtenerUrlDocumentoPaso(pasoId + 1);
            urlPaso = url;
          }
        }

        return urlPaso;  // Retorna directamente el atributo url
      }
      catch (error) {
        console.error('Error al obtener la URL del documento:', error);
      }

    },


    // Enviar a corregir al estudiante
    async ConfirmarEnviarACorregir() {
      try {

        // Actualiza el paso actual (Rechazado - Pendiente) 
        this.pasoActualRechazado.observacion = this.datosVistaRevDocumentacion.observaciones;
        const responsePasoActualizado = await actualizarPaso(pasoStore.getPasoId(), this.pasoActualRechazado);
        pasoStore.setDescripcionEstado(responsePasoActualizado.descripcionEstado);

        //Actualiza los datos del paso siguiente
        //this.pasoAnteriorCorregir.observacion = this.datosVistaRevDocumentacion.observaciones
        await actualizarPaso(pasoStore.getPasoId() - 1, this.pasoAnteriorCorregir);
        this.logsProceso = await obtenerLogTitulacionFiltrado(pasoStore.getProcesoId());
      } catch (error) {
        console.error('Error al enviar enviar a corregir:', error);
      }

      this.showSuccessCorreccion = true
      this.showCorregirModal = false
      this.mostrarFormularioEnvio = false
      //this.mostrarMensajeEnvioCorrecto = true

    },


    // Envía la documentación al docente revisor
    async confirmarEnviarDocumentacion() {

      try {
        // Actualiza el paso actual
        this.pasoAprobado.observacion = this.datosVistaRevDocumentacion.observaciones
        const responsePasoActualizado = await actualizarPaso(pasoStore.getPasoId(), this.pasoAprobado);
        pasoStore.setDescripcionEstado(responsePasoActualizado.descripcionEstado);
        //designa el responsable de los pasos siguientes (REVISOR) 
        if (this.mostrarFormularioInicialAsignacion === true) {
          await asignarResponsablePaso(pasoStore.getPasoId() + 1, this.docenteRevisorSeleccionado.id);
        }
        this.guardarUrlDocumento();
        await actualizarPaso(pasoStore.getPasoId() + 1, this.pasoSiguiente);
        this.logsProceso = await obtenerLogTitulacionFiltrado(pasoStore.getProcesoId());
      }
      catch (error) {
        console.error('Error al enviar la documentación:', error);
      }
      this.showSuccessEnvio = true;
      this.showEnviarModal = false;
      this.mostrarFormularioEnvio = false
    },

    async guardarUrlDocumento() {
      const documento = {
        pasoId: pasoStore.getPasoId(),
        procesoId: pasoStore.getProcesoId(),
        url: this.datosVistaRevDocumentacion.urlDocumentacionAprobada
      }
      //if (await exiteUrlDocumento(documento.pasoId)) {
      try {
        await insertarCarpetaDocumento(documento)
      }
      catch (error) {
        console.error('Error al enviar la documentación:', error);
      }

    },

    // Envía la notificacion al estudiante
    async confirmarEnviarNotificacionEstudiante() {

      try {
        // Actualiza el paso actual
        this.pasoAprobado.observacion = 'Notificación enviada al estudiante';
        const responsePasoActualizado = await actualizarPaso(pasoStore.getPasoId(), this.pasoAprobado);
        pasoStore.setDescripcionEstado(responsePasoActualizado.descripcionEstado);

        await actualizarPaso(pasoStore.getPasoId() - 1, this.pasoAnteriorCorregir);
        this.logsProceso = await obtenerLogTitulacionFiltrado(pasoStore.getProcesoId());
      }
      catch (error) {
        console.error('Error al enviar la documentación:', error);
      }
      this.showSuccessEnvio = true;
      this.showEnviarModalNotificacionEstudiante = false;
      this.mostrarFormularioEnvio = false

    },


    //  Envía la notificicacion al revisor
    async confirmarEnviarNotificacionRevisor() {

      try {
        // Actualiza el paso actual
        this.pasoAprobado.observacion = 'Documentación enviada al revisor';
        const responsePasoActualizado = await actualizarPaso(pasoStore.getPasoId(), this.pasoAprobado);
        pasoStore.setDescripcionEstado(responsePasoActualizado.descripcionEstado);

        await actualizarPaso(pasoStore.getPasoId() + 1, this.pasoSiguiente);
        this.logsProceso = await obtenerLogTitulacionFiltrado(pasoStore.getProcesoId());
      }
      catch (error) {
        console.error('Error al enviar la documentación:', error);
      }
      this.showSuccessEnvio = true;
      this.showEnviarModalNotificacionRevisor = false;
      this.mostrarFormularioEnvio = false

    },

    async comprobarDisponibilidadTutor(tutorSelecionado) {
      try {
        if (tutorSelecionado == null) return
        console.log("tutor: ", tutorSelecionado);
        const cantidadProcesosTutor = await obtenerCantidadProcesosTitulacion(tutorSelecionado.id);

        if (cantidadProcesosTutor < 3) {
          // 0-2 procesos ⇒ disponible
          this.auxDisponibilidadTutor = 1;
          this.mensajeDisponibilidadTutor = 'El tutor seleccionado está disponible';
          this.tutorDisponible = true;

          this.autorizacionVicedecanato = true;

        } else if (cantidadProcesosTutor >= 3 && cantidadProcesosTutor < 5) {
          // 3-4 procesos ⇒ necesita autorización
          this.auxDisponibilidadTutor = 2;
          this.mensajeDisponibilidadTutor =
            `El tutor seleccionado tiene ${cantidadProcesosTutor} trabajos en curso; requiere autorización del Vicedecanato`;
          this.tutorDisponible = false;
          this.cumpleRequisitos = false;
          this.autorizacionVicedecanato = false;

        } else { // 6 o más
          this.auxDisponibilidadTutor = 3;
          this.mensajeDisponibilidadTutor =
            `El tutor seleccionado tiene ${cantidadProcesosTutor} trabajos en curso; no puede ser asignado`;
          this.tutorDisponible = false;
          this.cumpleRequisitos = false;
          this.autorizacionVicedecanato = null;
        }
      } catch (error) {
        console.error('Error al comprobar la disponibilidad del tutor:', error);
      }
    },

    validarEnvio() {
      if (!this.validarUrl(this.datosVistaRevDocumentacion.urlDocumentacionAprobada)) {
        this.warningMessage = 'Por favor, ingrese un enlace válido'
        this.showWarning = true
        return;
      }

      this.showEnviarModal = true
    },



    validarUrl(url) {
      const regex = /^(https?:\/\/)[^\s$.?#].[^\s]*$/;
      return regex.test(url);
    },
    async comprobarMostrarFormulario() {

      //pasoStore.getDescripcionEstado() === 'En curso' || pasoStore.getDescripcionEstado() === 'Corrigiendo' ? this.mostrarFormularioEnvio = true : this.mostrarFormularioEnvio = false;
      if (pasoStore.getDescripcionEstado() === 'En curso' || pasoStore.getDescripcionEstado() === 'Corrigiendo') {
        this.mostrarFormularioEnvio = true
        const pasoIdoneidadPlan = await buscarPaso(pasoStore.getPasoId() + 1);
        if (pasoStore.getDescripcionEstado() === 'En curso' && pasoIdoneidadPlan.descripcionEstado === "Pendiente") {
          this.mostrarFormularioInicialAsignacion = true
        } else if (pasoStore.getDescripcionEstado() === 'En curso' && pasoIdoneidadPlan.descripcionEstado === "Rechazado") {
          this.mostrarFormularioCorreccionesEstudiante = true
        } else if (pasoStore.getDescripcionEstado() === 'Corrigiendo' && pasoIdoneidadPlan.descripcionEstado === "Rechazado") {
          this.mostrarFormularioInformeRevisor = true
        }
      } else {
        this.mostrarFormularioEnvio = false
      }


    },
    resetData() {
      Object.assign(this.$data, this.getDefaultData());
    },

    getDefaultData() {
      return {
        showEsResponsablePaso: false,
        // Variables de control de vistas
        docenteRevisorSeleccionado: '', // Docente revisor asignado
        docenteTutorSeleccionado: '', // Docente revisor asignado
        mensajeDisponibilidadTutor: '',
        warningMessage: '',
        auxDisponibilidadTutor: null,
        tutorDisponible: false,
        autorizacionVicedecanato: false,
        showEnviarModal: false,
        showCorregirModal: false,
        showEnviarModalNotificacionEstudiante: false,
        showEnviarModalNotificacionRevisor: false,
        showSuccessEnvio: false,
        showWarning: false,
        showSuccessCorreccion: false,
        mostrarFormularioEnvio: false,
        mostrarFormularioResponsable: false,

        cumpleRequisitos: null, // Estado de verificación de requisitos (null, true, false)
        mostrarSeleccionDocente: true,

        mostrarFormularioInicialAsignacion: false,
        mostrarFormularioInformeRevisor: false,
        mostrarFormularioCorreccionesEstudiante: false,

        // Datos del paso / proceso

        datosVistaRevDocumentacion: {

          responsable: 'Secretaría de Posgrado',
          fechaInicio: null,
          estado: null,
          listaDocentesRevisores: [],
          listaDocentesTutores: [],
          urlDocEstudiante: '',
          urlInformeDocente: '',
          urlDocumentacionAprobada: '',
          observaciones: '',

          idResponsablePaso: null,
          nombreResponsable: null,
          apellidoResponsable: null,
          telefonoResponsable: null,
          correoResponsable: null
        },

        pasoAprobado: {
          fechaInicio: new Date(),
          estado: 'FINALIZADO',
          descripcionEstado: 'Completado',
          observacion: '',
        },
        pasoSiguiente: {
          fechaInicio: new Date(),
          estado: 'EN_CURSO',
          descripcionEstado: 'En curso',

        },

        pasoActualRechazado: {
          estado: 'PENDIENTE',
          descripcionEstado: 'Rechazado',
          observacion: '',

        },
        pasoAnteriorCorregir: {
          fechaInicio: new Date(),
          estado: 'EN_CURSO',
          descripcionEstado: 'Corrigiendo',
        },

        logsProceso: [],


      };
    },
  },




  watch: {
    // Watcher para eliminar el revisor asignado si se selecciona "No cumple"
    cumpleRequisitos(newValue) {
      if (newValue === false) {
        console.log("docente selcionado: ", this.docenteRevisorSeleccionado);

        this.docenteRevisorSeleccionado = ''; // Elimina el revisor asignado
      } else if (newValue === true) {
        this.datosVistaRevDocumentacion.observaciones = ''; // Borra las observaciones si se selecciona "Sí cumple"
      }
    },

    docenteTutorSeleccionado(newVal) {
      if (newVal) {
        this.listaDocentes();

      }
    }
  },
};
</script>
