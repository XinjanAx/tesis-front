<template>
  <div class="min-h-scree dark:bg-gray-800 dark:border-gray-700">
    <div
      class="max-w-full mx-auto rounded-lg shadow-md text-gray-900 dark:text-white  p-10 dark:bg-gray-800 dark:border-gray-700">
      <h1 class="text-4xl font-bold text-center mb-4">Proceso de titulación</h1>
      <div class="overflow-hidden relative mb-8">
        <BarraProgreso :currentStep="7" class="w-full" />
      </div>

      <div class="mb-8">
        <h2 class="text-2xl font-medium mb-4">Paso 7. Designación de lectores
          <BotonRecargarDatos @click="recargarDatos" />
        </h2>
        <p class="text-gray-900 dark:text-white">Responsable: {{ datosVistaDesignacionLectores.responsable }}
          {{ datosVistaDesignacionLectores.nombreResponsable }} {{ datosVistaDesignacionLectores.apellidoResponsable }}
        </p>
        <p class="text-gray-900 dark:text-white">Fecha inicial etapa: {{
          formatFecha(datosVistaDesignacionLectores.fechaInicio) }}</p>
      </div>

      <div v-if="validarResponsablePaso(datosVistaDesignacionLectores.idResponsablePaso)">
        <!-- Link de la documentación para iniciar el proceso de lectoría -->
        <div class="mb-8">
          <label for="helper-text" class="block mb-6 text-sm font-medium text-gray-900 dark:text-white">
            1. Link de la documentación para iniciar el proceso de lectoría
          </label>
          <a :href="datosVistaDesignacionLectores.urlSolicitudLectores" target="_blank"
            class="text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300">
            {{ datosVistaDesignacionLectores.urlSolicitudLectores }}
          </a>

        </div>

        <div v-if="mostrarFormularioEnvio">
          <!-- Radio buttons -->
          <div class="mb-8">
            <label class="block mb-6 text-sm font-medium text-gray-900 dark:text-white">2. Marque una opción,
              dependiendo
              si
              cumple o no con los requisitos de la documentación</label>
            <div class="flex flex-wrap gap-4">
              <label class="flex items-center">
                <input type="radio" v-model="selectedReporteStatus" value="linkAprobado"
                  class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600">
                <span class="ml-2 text-base ">Aprobar documentación</span>
              </label>
              <label class="flex items-center">
                <input type="radio" v-model="selectedReporteStatus" value="linkRechazado"
                  class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600">
                <span class="ml-2 text-base">Rechazar documentación</span>
              </label>
            </div>
          </div>

          <!-- Sección de observaciones -->

          <div v-if="selectedReporteStatus === 'linkRechazado'" class="mt-4">
            <label class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              Observaciones de la documentación (máximo 250 caracteres)
            </label>
            <textarea v-model="datosVistaDesignacionLectores.observaciones" rows="4"
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              placeholder="Describa los inconvenientes encontrados...">
          </textarea>
            <button @click="validarObservaciones"
              class="mt-2 bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline">
              Enviar Observaciones
            </button>
          </div>


          <!-- Lista de docentes disponibles para ser lectores -->
          <div v-if="selectedReporteStatus === 'linkAprobado'">
            <div class="mb-8">
              <h2 class="mb-2 text-lg font-medium text-gray-900 dark:text-white">Docentes disponibles</h2>
              <div class="flex space-x-4">
                <!-- Selector para los lectores -->
                <div class="w-1/2" v-for="(lector, index) in 2" :key="index">
                  <label class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                    {{ index === 0 ? 'Primer lector' : 'Segundo lector' }}
                  </label>
                  <select v-model="datosVistaDesignacionLectores.lectoresSeleccionados[index]"
                    :disabled="lectoresAsignados"
                    class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                    @change="actualizarDisponibilidad(index)">
                    <option value="">Seleccione un docente</option>
                    <option v-for="docente in docentesDisponibles(index)" :key="docente.id" :value="docente.id"
                      :disabled="docenteSeleccionado(docente.id, index)">
                      {{ docente.nombre }} {{ docente.apellido }} ({{ docente.especialidad }})
                    </option>
                  </select>
                </div>
              </div>
            </div>

            <!-- Botón para asignar lectores -->
            <div class="mb-8">
              <button @click="validarLectores"
                :disabled="!datosVistaDesignacionLectores.lectoresSeleccionados[0] || !datosVistaDesignacionLectores.lectoresSeleccionados[1] || lectoresAsignados"
                class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline disabled:bg-gray-400 disabled:cursor-not-allowed">
                Designar lectores
              </button>
            </div>
          </div>
        </div>
        <div v-else class="mb-8 p-4 bg-green-100 rounded-lg dark:bg-green-800">
          <p class="text-green-700 dark:text-green-200">
            ✔️ Se ha procesado la petición correctamente.
          </p>
        </div>


        <!-- Modal de Advertencia -->
        <Modal :showWarning="showWarning" :tituloAdvertencia="'Advertencia'" :mensajeAdvertencia="warningMessage"
          @cerrar-modal="showWarning = false" />

        <!-- Modal confirmación asignación -->
        <Modal :showConfirmacion="showConfirmarEnvio" :mensajeConfirmacion="confirmacionMensaje"
          @cerrar-modal="showConfirmarEnvio = false" @confirmar-accion="confirmarEnvio" />

        <!-- Modal éxito asignación -->
        <Modal :showExito="showSuccessEnvio" :mensajeExito="'Los lectores han sido asignados correctamente.'"
          @cerrar-modal="showSuccessEnvio = false" />

      </div>
      <div v-else>
        <!-- componente infomacion -->
        <InformacionResponsable :nombre="datosVistaDesignacionLectores.nombreResponsable"
          :apellido="datosVistaDesignacionLectores.apellidoResponsable"
          :correo="datosVistaDesignacionLectores.correoResponsable"
          :telefono="datosVistaDesignacionLectores.telefonoResponsable"
          :responsable="datosVistaDesignacionLectores.responsable" />
      </div>

      <div v-if="validarRol('secretaria')">
        <TablaSeguimientoProcesoTitulacion :logsProcesoTitulacion="logsProcesados" />
      </div>

    </div>

  </div>

</template>

<script>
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
import { ROLES } from '@/constants/constants';

import { obtenerTutorTitulacion } from '../helpers/TitulacionCliente';
import { insertarCarpetaDocumento, actualizarUrlDocumentoPaso, obtenerUrlDocumentoPaso, exiteUrlDocumento } from '@/modules/procesos/helpers/carpetaDocumentoCliente';
import { asignarResponsablePaso, actualizarPaso } from '../../procesos/helpers/pasosProcesoCliente';
import { listarPersonasPorRol } from '@/modules/users/helpers/personaCliente';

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
      warningMessage: '',
      confirmacionMensaje: '',
      selectedReporteStatus: '',
      lectoresAsignados: false, // Estado para bloquear la selección después de confirmar
      mensajeError: null,
      mostrarFormularioEnvio: false,

      // Datos del paso
      datosVistaDesignacionLectores: {
        fechaInicio: null,
        responsable: 'Directora de Posgrado',
        estado: null,
        urlSolicitudLectores: '',
        lectoresSeleccionados: ['', ''],
        listadoDocentesLectores: [],
        observaciones: "",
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
      },
      pasoAnterior: {
        fechaInicio: new Date(),
        estado: 'EN_CURSO',
        descripcionEstado: 'Corrigiendo',
        observacion: '',
      },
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
      try {
        this.datosVistaDesignacionLectores.fechaInicio = pasoStore.getFechaInicio();
        this.datosVistaDesignacionLectores.estado = pasoStore.getEstado();
        this.datosVistaDesignacionLectores.descripcionEstado = pasoStore.getDescripcionEstado();
        //this.datosVistaDesignacionLectores.observaciones = pasoStore.getObservacion();
        this.datosVistaDesignacionLectores.apellidoResponsable = pasoStore.getApellidoResponsable();
        this.datosVistaDesignacionLectores.nombreResponsable = pasoStore.getNombreResponsable();
        this.datosVistaDesignacionLectores.telefonoResponsable = pasoStore.getTelefonoResponsable();
        this.datosVistaDesignacionLectores.correoResponsable = pasoStore.getCorreoResponsable();
        this.datosVistaDesignacionLectores.idResponsablePaso = pasoStore.getResponsableIdPaso();
        this.comprobarMostrarInput();

        this.datosVistaDesignacionLectores.urlSolicitudLectores = await this.obtenerUrlDocPaso(pasoStore.getPasoId());

        if (this.validarResponsablePaso(this.datosVistaDesignacionLectores.idResponsablePaso)) {
          this.cargarDocentesDisponibles(ROLES.DOCENTE);
        }
        if (this.validarRol('secretaria')) {
          this.logsProceso = await obtenerLogTitulacionFiltrado(pasoStore.getProcesoId());
        }

      } catch (error) {
        console.error("Error al inicializar los datos:", error);
      }

    },

    async obtenerUrlDocPaso(pasoId) {
      try {
        const { url } = await obtenerUrlDocumentoPaso(pasoId - 1);
        console.log("URL response:", url);
        //this.datosVistaDesignacionLectores.urlSolicitudLectores = url
        return url;  // Retorna directamente el atributo url
      }
      catch (error) {
        console.error("Error al obtener la URL del documento:", error);
      }


    },
    // Método para cargar los docentes disponibles desde la base de datos
    async cargarDocentesDisponibles(rol) {
      try {
        const response = await obtenerTutorTitulacion(pasoStore.getProcesoId());
        this.datosVistaDesignacionLectores.listadoDocentesLectores = await listarPersonasPorRol(rol, [response.id]);
      } catch (error) {
        console.error("Error al obtener la URL del documento:", error);
      }

    },


    // Método para confirmar la asignación de lectores
    async confirmarEnvio() {

      try {

        /**SE DEBE AGREGAR EL METODO QUE ANTES DE GUARDAR COMPROBAR QUE "NO SEA TUTOR" 
         * Y ACTUALICE EL ROL DE LOS DOCENTES SELECIONADOS A "LECTOR"
         */
        if (this.selectedReporteStatus === 'linkAprobado') {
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
      this.lectoresAsignados = true; // Bloquear la selección después de confirmar
      this.showSuccessEnvio = true;
      this.mostrarFormularioEnvio = false;
    },


    async guardarUrlDocumento() {

      const documento = {
        pasoId: pasoStore.getPasoId(),
        procesoId: pasoStore.getProcesoId(),
        url: this.datosVistaDesignacionLectores.urlReporteAntiPlagio,
      }
      try {
        if (await exiteUrlDocumento(documento.pasoId)) {
          await actualizarUrlDocumentoPaso(documento)
        } else {
          await insertarCarpetaDocumento(documento)
        }
      } catch (error) {
        console.error('Error al enviar la documentación:', error);
      }


    },


    async actualizarPasosAvanzar(pasoId) {

      try {
        const responsePasoActualizado = await actualizarPaso(pasoId, this.pasoActualAprobado);
        pasoStore.setDescripcionEstado(responsePasoActualizado.descripcionEstado);

        /*INICIA EL PASO PARA CADA LECTOR y EL ESTUDIANTE (3 PASOS SE PONEN EN_CURSO)
        *CADA REVISION DEL LECTOR DEBE ESTAR EN CURSO AL MISMO TIEMPO Y EL ESTUDIANTE
        *TAMBIEN DEBE TENER INICIADO SU PASO PARA PODER VER LAS OBSERVACIONES DE CADA LECTOR
        *E IR RESPONDIENDO CADA OBSERVACION QUE TENGA DE LOS LECTORES
        **/
        //const responsables = [...this.datosVistaDesignacionLectores.lectoresSeleccionados, procesoStore.getRequirienteId()];

        let pasoActualId = pasoId;
        for (const id of this.datosVistaDesignacionLectores.lectoresSeleccionados) {
          pasoActualId++; // Incrementar el pasoId antes de asignarlo
          await asignarResponsablePaso(pasoActualId, id);
          await actualizarPaso(pasoActualId, this.pasoSiguiente);
        }
        //await asignarResponsablePaso(pasoId + 1, this.ID_DIRECTOR);
        //await actualizarPaso(pasoId + 1, this.pasoSiguiente);
        console.log("Pasos hacia adelante actualizados correctamente.");
      } catch (error) {
        console.error("Error al actualizar los pasos siguientes:", error);
      }
    },

    async actualizarPasosRegresar(pasoId) {
      try {

        this.pasoActualRechazado.observacion = this.datosVistaDesignacionLectores.observaciones
        const responsePasoActualizado = await actualizarPaso(pasoId, this.pasoActualRechazado);
        pasoStore.setDescripcionEstado(responsePasoActualizado.descripcionEstado);

        await actualizarPaso(pasoId - 1, this.pasoAnterior);

        console.log("Pasos hacia a ATRAS actualizados correctamente.");
      } catch (error) {
        console.error("Error al actualizar los pasos anteriores:", error);
      }
    },


    // Método para validar la selección de lectores
    validarLectores() {

      const [lector1, lector2] = this.datosVistaDesignacionLectores.lectoresSeleccionados;

      if (!lector1 || !lector2) {
        this.warningMessage = 'Debe seleccionar dos lectores.';
        this.showWarning = true;
      } else if (lector1 === lector2) {
        this.warningMessage = 'Los lectores seleccionados deben ser diferentes.';
        this.showWarning = true;
      } else {
        this.confirmacionMensaje = '¿Está seguro que desea probar la documentación y asignar a los lectores seleccionados?'
        this.showConfirmarEnvio = true;
      }
    },

    docentesDisponibles(selectorIndex) {
      return this.datosVistaDesignacionLectores.listadoDocentesLectores.filter(docente => {
        // Solo mostrar docentes no seleccionados en otros índices
        return !this.datosVistaDesignacionLectores.lectoresSeleccionados
          .some((id, idx) => idx !== selectorIndex && id === docente.id);
      });
    },

    // Método para verificar si un docente ya está seleccionado
    docenteSeleccionado(docenteId, currentIndex) {
      return this.datosVistaDesignacionLectores.lectoresSeleccionados
        .some((id, index) => index !== currentIndex && id === docenteId);
    },

    // Método para actualizar la disponibilidad cuando cambia una selección
    actualizarDisponibilidad() {
      // Forzar actualización reactiva de los selectores
      this.$forceUpdate();
    },

    validarObservaciones() {

      if (this.datosVistaDesignacionLectores.observaciones.trim() === '') {
        this.mostrarError('Por favor ingrese observaciones.');
        return;
      }
      this.confirmacionMensaje = '¿Está seguro que desea enviar estas observaciones?';
      this.showConfirmarEnvio = true;
    },
    mostrarError(mensaje) {
      this.warningMessage = mensaje;
      this.showWarning = true;
    },

    resetData() {
      Object.assign(this.$data, this.getDefaultData());
    },

    getDefaultData() {
      return {
        showWarning: false,
        showConfirmarEnvio: false,
        showSuccessEnvio: false,
        warningMessage: '',
        confirmacionMensaje: '',
        selectedReporteStatus: '',
        lectoresAsignados: false, // Estado para bloquear la selección después de confirmar
        mensajeError: null,
        mostrarFormularioEnvio: false,

        // Datos del paso
        datosVistaDesignacionLectores: {
          fechaInicio: null,
          responsable: 'Directora de Posgrado',
          estado: null,
          urlSolicitudLectores: '',
          lectoresSeleccionados: ['', ''],
          listadoDocentesLectores: [],
          observaciones: "",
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
        },
        pasoAnterior: {
          fechaInicio: new Date(),
          estado: 'EN_CURSO',
          descripcionEstado: 'Corrigiendo',
          observacion: '',
        },
        logsProceso: [],
      };
    },

    esUrlValida(url) {
      const regex = /^(https?:\/\/)[^\s$.?#].[^\s]*$/;
      return regex.test(url);
    },
    comprobarMostrarInput() {

      return pasoStore.getDescripcionEstado() === 'En curso' ? this.mostrarFormularioEnvio = true : this.mostrarFormularioEnvio = false;
    },
  },

};
</script>
