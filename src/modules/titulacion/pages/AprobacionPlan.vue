<template>
  <div class="  dark:bg-gray-800 dark:border-gray-700 ">
    <div
      class="max-w-full mx-auto rounded-lg shadow-md text-gray-900 dark:text-white  p-10 dark:bg-gray-800 dark:border-gray-700">

      <h1 class="text-4xl font-bold text-center mb-4">Proceso de titulación</h1>
      <div class="overflow-hidden relative mb-6">
        <BarraProgreso :currentStep="4" class="w-full" />
      </div>

      <h2 class="text-2xl font-medium mb-4">Paso 4. Aprobación plan de titulación
        <BotonRecargarDatos @click="recargarDatos" />
      </h2>
      <div class="gap-12">
        <div class="mb-1">
          <p class="text-gray-900 dark:text-white"> <strong> Responsable: </strong> Director/a de posgrado
            {{ datosVistaAprobacionPlan.nombreResponsable }} {{ datosVistaAprobacionPlan.apellidoResponsable }} </p>
          <p class="text-gray-900 dark:text-white"> <strong> Fecha inicial etapa: </strong> {{
            formatFecha(datosVistaAprobacionPlan.fechaInicio) }}</p>
        </div>


      </div>

      <div v-if="validarResponsablePaso(datosVistaAprobacionPlan.idResponsablePaso)">
        <div class="flex grid-cols-2 my-8 xl:-mt-8  xl:grid ">
          <div>

          </div>
          <!-- Instrucciones para la secretaría -->
          <div>
            <h2 class="mb-2 text-lg font-medium text-gray-900 dark:text-white">Instrucciones</h2>
            <ul class="max-w-full space-y-1 text-gray-500 list-disc list-inside dark:text-gray-400">
              <li class="text-sm">Organice los documentos en una carpeta con un nombre claro y relacionado con su
                trámite.</li>
              <li class="text-sm">
                Confirmar que el informe TT002 haya sido aprobado correctamente.
              </li>
              <li class="text-sm">
                Enviar por correo la notificación al estudiante y al tutor.
              </li>
            </ul>
          </div>

        </div>

        <!-- Instruccion 1 -->
        <div class="mb-6">
          <label for="helper-text" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
            1. Link del reporte enviado por el docente revisor
          </label>
          <a target="_blank"
            class="text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300  ">
            {{ datosVistaAprobacionPlan.urlReporteRevisor === '' ? 'Sin link' :
              datosVistaAprobacionPlan.urlReporteRevisor
            }}
          </a>
        </div>
        <div v-if="mostrarFormularioEnvio">
          <!-- Radio buttons -->
          <div class="mb-6">
            <label class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">2. Estado del reporte:</label>
            <div class=" flex flex-wrap gap-4">
              <label class="">
                <input type="radio" v-model="selectedReporteStatus" value="aprobado" @click="obtenerListaDocentes"
                  class="p-2 mr-2 w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600">
                <span class="text-sm ">Aprobar reporte</span>
              </label>
              <label class="">
                <input type="radio" v-model="selectedReporteStatus" value="inconveniente"
                  class=" p-2 mr-2 w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600">
                <span class="text-sm">Rechazar reporte</span>
              </label>
            </div>
          </div>

          <!-- Sección de observaciones -->
          <div v-if="selectedReporteStatus === 'inconveniente'" class="mt-4">
            <label class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              Observaciones del reporte (máximo 250 caracteres)
            </label>
            <textarea v-model="datosVistaAprobacionPlan.observaciones" rows="4"
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              placeholder="Describa los inconvenientes encontrados...">
          </textarea>
            <button @click="validarObservaciones"
              class="mt-2 bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline">
              Enviar observaciones
            </button>
          </div>

          <div v-if="selectedReporteStatus === 'aprobado'">
            <!-- Campo para subir el link del informe de aprobación -->
            <div class="mb-6">
              <label for="link-informe-aprobacion" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                3. Link del informe de aprobación del plan de titulación
              </label>
              <input v-model="datosVistaAprobacionPlan.urlInformeAprobacion" type="url" id="link-informe-aprobacion"
                :disabled="accionConfirmada"
                class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                placeholder="https://onedrive.com/ejemplo/carpeta/informe-aprobacion" />
            </div>

            <!-- Selector para asignar docente tutor -->
            <div class="mb-8  grid grid-cols-1  md:grid-cols-2 ">
              <div> <!-- Reducir el ancho a la mitad -->
                <label class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                  4. Asignar docente tutor (Haga clic para desplegar la lista de docentes)
                </label>
                <form class="max-w-md flex">
                  <label for="underline_select" class="sr-only">Seleccione un docente</label>
                  <select id="underline_select" v-model="docenteTutorSeleccionado"
                    class="block py-2.5 px-6 w-full text-base font-bold text-gray-700 bg-transparent border-0 border-b-2 border-gray-200 appearance-none dark:text-gray-400 dark:border-gray-700 focus:outline-none focus:ring-0 focus:border-gray-200 peer">
                    <option value="" disabled>Seleccione un docente</option>
                    <option v-for="docente in datosVistaAprobacionPlan.listaDocentes" :key="docente" :value="docente">{{
                      docente.nombre }} {{ docente.apellido }}</option>
                  </select>
                </form>
              </div>
              <div class="mr-3 flex items-center my-8 md:my-0 md:items-end">
                <div v-if="docenteTutorSeleccionado">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 mr-2 -my-2 text-green-500"
                    fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414L9 14.414l-3.707-3.707a1 1 0 011.414-1.414L9 11.586l6.293-6.293a1 1 0 011.414 0z"
                      clip-rule="evenodd" />
                  </svg>
                </div>

                <div class="flex grid-cols-2 ">
                  <label class="mr-2">
                    Docente Tutor a asignar:
                  </label>
                  <label class="font-bold text-green-500 ">{{ docenteTutorSeleccionado.nombre }} {{
                    docenteTutorSeleccionado.apellido }}</label>
                </div>
              </div>



            </div>
            <!-- Botón para aprobar y notificar -->
            <div class="mb-6 flex justify-start">
              <button @click="validarAprobacion"
                :disabled="!datosVistaAprobacionPlan.urlInformeAprobacion || !docenteTutorSeleccionado || accionConfirmada"
                class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline disabled:bg-gray-400 disabled:cursor-not-allowed">
                Aprobar y notificar
              </button>
            </div>
          </div>
        </div>
        <div v-else class="mb-6 p-4 bg-green-100 rounded-lg dark:bg-green-800">
          <p class="text-green-700 dark:text-green-200">
            ✔️ Se ha procesado la petición correctamente.
          </p>
        </div>

      </div>
      <div v-else>
        <InformacionResponsable :nombre="datosVistaAprobacionPlan.nombreResponsable"
          :apellido="datosVistaAprobacionPlan.apellidoResponsable" :correo="datosVistaAprobacionPlan.correoResponsable"
          :telefono="datosVistaAprobacionPlan.telefonoResponsable"
          :responsable="datosVistaAprobacionPlan.responsable" />
      </div>

      <!-- Modal confirmación envío -->
      <Modal :showConfirmacion="showConfirmarEnvio" :mensajeConfirmacion="mensajeModelConfirmacion"
        @cerrar-modal="showConfirmarEnvio = false" @confirmar-accion=" confirmarEnvio()" />

      <!-- Modal éxito envío -->
      <Modal :showExito="showSuccessEnvio"
        :mensajeExito="'El plan de titulación ha sido aprobado y notificado correctamente.'"
        @cerrar-modal="showSuccessEnvio = false" />

      <!-- Modal de Advertencia -->
      <Modal :showWarning="mostrarModalAdvertencia" :tituloAdvertencia="'Advertencia'"
        :mensajeAdvertencia="mensajeError" @cerrar-modal="mostrarModalAdvertencia = false" />
      <div v-if="validarRol('secretaria')">
        <TablaSeguimientoProcesoTitulacion :logsProcesoTitulacion="logsProcesados" />
      </div>
    </div>
  </div>
</template>

<script>
import BarraProgreso from '../components/BarraProgreso.vue';
import Modal from '@/modules/titulacion/components/Modal.vue';
import BotonRecargarDatos from '@/modules/procesos/components/BotonRecargarDatos.vue';
import TablaSeguimientoProcesoTitulacion from '@/modules/procesos/components/TablaSeguimientoLogs'
import InformacionResponsable from '@/modules/procesos/components/InformacionResponsable.vue';

import { validarStoreNoNull } from '@/utils/dataValidationUtils';
import { obtenerLogTitulacionFiltrado } from '@/modules/procesos/helpers/logsProcesoCliente'
import { useAuthStore } from "@/stores/authStore";
import { usePasoProcesoStore } from '@/stores/pasoStore';
import { useProcesoStore } from '@/stores/procesoStore'
import { ROLES } from '@/constants/constants';
import { actualizarPasoStore, obtenerRutaPaso } from '@/utils/recargarDatosUtils';
import { formatFecha, formatNombreCompleto } from '@/utils/dateUtils.js';
import { insertarCarpetaDocumento, obtenerUrlDocumentoPaso } from '@/modules/procesos/helpers/carpetaDocumentoCliente';
import { asignarResponsablePaso, actualizarPaso } from '../../procesos/helpers/pasosProcesoCliente';
import { listarPersonasPorRol } from '@/modules/users/helpers/personaCliente';
import { insertarTutorTitulacion, obtenerDatosResponsablePaso } from '../helpers/TitulacionCliente';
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

      showConfirmarEnvio: false,
      showSuccessEnvio: false,
      accionConfirmada: false, // Estado para bloquear cambios después de confirmar
      selectedReporteStatus: '',
      docenteTutorSeleccionado: '',
      mensajeModelConfirmacion: '',
      mostrarModalAdvertencia: false,
      mensajeError: null,
      mostrarFormularioEnvio: false,

      // Datos del paso
      datosVistaAprobacionPlan: {
        responsable: 'Director de Posgrado',
        fechaInicio: null,
        estado: null,
        listaDocentes: [],
        urlReporteRevisor: '',
        urlInformeAprobacion: '',
        observaciones: '',
        revisor: '',

        idResponsablePaso: null,
        nombreResponsable: null,
        apellidoResponsable: null,
        telefonoResponsable: null,
        correoResponsable: null
      },


      pasoActualAprobado: {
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
      pasoAnterior: {
        fechaInicio: new Date(),
        estado: 'EN_CURSO',
        descripcionEstado: 'Corrigiendo',


      },

      logsProceso: [],




    };
  },
  created() {

  },

  mounted() {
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
    formatFecha,
    formatNombreCompleto,
    validarStoreNoNull,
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
      await actualizarPasoStore(pasoStore.getProcesoId())
      const rutaRedireccion = obtenerRutaPaso(pasoStore.getPasoNombre())

      if (this.$route.path === rutaRedireccion) {
        // Estamos en la misma ruta → recargar datos manualmente
        this.resetData();
        await this.inicializarDatos();
      } else {
        // Redirige a otra vista → el nuevo componente se montará y llamará su mounted()
        this.$router.push(rutaRedireccion);
      }
    },

    //funcion para inicializar los datos de la vista
    async inicializarDatos() {
      this.datosVistaAprobacionPlan = {};

      this.datosVistaAprobacionPlan.fechaInicio = pasoStore.getFechaInicio();
      this.datosVistaAprobacionPlan.urlReporteRevisor = await this.obtenerUrlDocPaso();
      this.datosVistaAprobacionPlan.descripcionEstado = pasoStore.getDescripcionEstado();
      //await this.obtenerDatosRevisor();
      if (this.validarRol('secretaria')) {
        this.logsProceso = await obtenerLogTitulacionFiltrado(pasoStore.getProcesoId());
      }
      this.datosVistaAprobacionPlan.idResponsablePaso = pasoStore.getResponsableIdPaso();
      this.datosVistaAprobacionPlan.apellidoResponsable = pasoStore.getApellidoResponsable();
      this.datosVistaAprobacionPlan.nombreResponsable = pasoStore.getNombreResponsable();
      this.datosVistaAprobacionPlan.telefonoResponsable = pasoStore.getTelefonoResponsable();
      this.datosVistaAprobacionPlan.correoResponsable = pasoStore.getCorreoResponsable();

      // if (this.validarRol('administrador')) { //CAMBIAR A ROL "director"
      //   this.obtnerListaDocentes()
      // }
      if (this.validarRol('secretaria')) {
        this.logsProceso = await obtenerLogTitulacionFiltrado(pasoStore.getProcesoId());
      }
      this.comprobarMostrarInput();
    },


    async obtenerListaDocentes() {
      const listaDocentes = await listarPersonasPorRol(ROLES.DOCENTE);
      this.datosVistaAprobacionPlan.revisor = await obtenerDatosResponsablePaso(pasoStore.getProcesoId(), 'revision_idoneidad');
      //console.log('revisorrrrrrrrrrrrrrr:', this.datosVistaAprobacionPlan.revisor);
      this.datosVistaAprobacionPlan.listaDocentes = listaDocentes.filter(docente => docente.id !== this.datosVistaAprobacionPlan.revisor.id);

    },

    async obtenerUrlDocPaso() {
      try {
        const { url } = await obtenerUrlDocumentoPaso(pasoStore.getPasoId() - 1); //obtiene el url del paso "revision_idoneidad_plan"
        return url;  // Retorna directamente el atributo url

      }
      catch (error) {
        console.error('Error al obtener la URL del documento:', error);
        //return '';  // Retornar un valor seguro en caso de error
      }

    },

    // Método para confirmar la aprobación
    async confirmarEnvio() {
      try {
        if (this.selectedReporteStatus === 'aprobado') { //solo debde guardar un url cuando se envia al siguiente paso
          this.guardarUrlDocumento();
          this.guardarTutorTitulacion();
          await this.actualizarPasosAvanzar(pasoStore.getPasoId());

        } else {
          await this.actualizarPasosRegresar(pasoStore.getPasoId());
        }
        //this.actualizarPasosProceso(pasoStore.getPasoId());

      }
      catch (error) {
        console.error('Error al en el envio del plan de tesis:', error);
      }
      this.showConfirmarEnvio = false;
      this.accionConfirmada = true; // Bloquear cambios después de confirmar
      this.showSuccessEnvio = true;
      this.mostrarFormularioEnvio = false
      // Aquí iría la lógica para guardar la aprobación y enviar la notificación
    },



    async guardarUrlDocumento() {

      //GREGAR EL METODO EXIST PARA SABER SI DE DEBE ACUTLIZAR O INSERTAR UN NEUVO
      const documento = {
        pasoId: pasoStore.getPasoId(),
        procesoId: pasoStore.getProcesoId(),
        url: this.datosVistaAprobacionPlan.urlInformeAprobacion,
      }
      await insertarCarpetaDocumento(documento)
    },

    async guardarTutorTitulacion() {

      const personaTutor = {
        procesoId: pasoStore.getProcesoId(),
        id: this.docenteTutorSeleccionado.id,
        nombre: this.docenteTutorSeleccionado.nombre,
        apellido: this.docenteTutorSeleccionado.apellido
      }
      await insertarTutorTitulacion(pasoStore.getProcesoId(), personaTutor)
    },


    async actualizarPasosAvanzar(pasoId) {
      try {

        const responsePasoActualizado = await actualizarPaso(pasoId, this.pasoActualAprobado);
        pasoStore.setDescripcionEstado(responsePasoActualizado.descripcionEstado);

        if (this.datosVistaAprobacionPlan.descripcionEstado === 'En curso') {
          await asignarResponsablePaso(pasoId + 1, procesoStore.getRequirienteId());
        }


        await actualizarPaso(pasoId + 1, this.pasoSiguiente);
        console.log("Pasos hacia adelante actualizados correctamente.");
      } catch (error) {
        console.error("Error al actualizar los pasos siguientes:", error);
      }
    },

    async actualizarPasosRegresar(pasoId) {
      try {
        this.pasoActualRechazado.observacion = this.datosVistaAprobacionPlan.observaciones

        const responsePasoActualizado = await actualizarPaso(pasoId, this.pasoActualRechazado);
        pasoStore.setDescripcionEstado(responsePasoActualizado.descripcionEstado);

        await actualizarPaso(pasoId - 1, this.pasoAnterior);
        console.log("Pasos hacia a ATRAS actualizados correctamente." + pasoId - 1);
      } catch (error) {
        console.error("Error al actualizar los pasos anteriores:", error);
      }
    },

    // Método para validar la aprobación
    validarAprobacion() {
      if (!this.datosVistaAprobacionPlan.urlInformeAprobacion || !this.docenteTutorSeleccionado) {
        this.mensajeError = "Por favor, complete todos los campos requeridos.";
        this.mostrarModalAdvertencia = true;
        return;
      }
      if (!this.validarUrl(this.datosVistaAprobacionPlan.urlInformeAprobacion)) {
        this.mensajeError = "Por favor, ingrese un enlace válido";
        this.mostrarModalAdvertencia = true;
        return;
      }
      this.showConfirmarEnvio = true;
      this.mensajeModelConfirmacion = '¿Está seguro de aprobar el plan de titulación y notificar al estudiante y tutor?'
    },

    validarUrl(url) {
      const regex = /^(https?:\/\/)[^\s$.?#].[^\s]*$/;
      return regex.test(url);
    },

    validarObservaciones() {

      if (!this.datosVistaAprobacionPlan.observaciones) {
        this.mensajeError = "Por favor ingrese las observaciones.";
        this.mostrarModalAdvertencia = true;
        return
      }
      this.mensajeModelConfirmacion = "¿Está seguro de enviar las observaciones?";
      this.showConfirmarEnvio = true;
    },

    resetData() {
      Object.assign(this.$data, this.getDefaultData());
    },

    getDefaultData() {
      return {
        showConfirmarEnvio: false,
        showSuccessEnvio: false,
        accionConfirmada: false, // Estado para bloquear cambios después de confirmar
        selectedReporteStatus: '',
        docenteTutorSeleccionado: '',
        mensajeModelConfirmacion: '',
        mostrarModalAdvertencia: false,
        mensajeError: null,
        mostrarFormularioEnvio: false,

        // Datos del paso
        datosVistaAprobacionPlan: {
          responsable: 'Director de Posgrado',
          fechaInicio: null,
          estado: null,
          listaDocentes: [],
          urlReporteRevisor: '',
          urlInformeAprobacion: '',
          observaciones: '',
          revisor: '',

          idResponsablePaso: null,
          nombreResponsable: null,
          apellidoResponsable: null,
          telefonoResponsable: null,
          correoResponsable: null
        },


        pasoActualAprobado: {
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
        pasoAnterior: {
          fechaInicio: new Date(),
          estado: 'EN_CURSO',
          descripcionEstado: 'Corrigiendo',


        },

        logsProceso: [],
      }

    },


    comprobarMostrarInput() {

      return pasoStore.getDescripcionEstado() === 'En curso' || pasoStore.getDescripcionEstado() === 'Corrigiendo' ? this.mostrarFormularioEnvio = true : this.mostrarFormularioEnvio = false;
    },
  },
};
</script>