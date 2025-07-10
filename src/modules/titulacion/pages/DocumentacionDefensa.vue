<template>
  <div class="min-h-screen  dark:bg-gray-800 dark:border-gray-700">
    <div
      class="max-w-full mx-auto rounded-lg shadow-md text-gray-900 dark:text-white  p-10 dark:bg-gray-800 dark:border-gray-700">
      <h1 class="text-4xl font-bold text-center mb-4">Proceso de titulación</h1>
      <div class="overflow-hidden relative mb-8">
        <BarraProgreso :currentStep="11" class="w-full" />
      </div>

      <div class="mb-8">
        <h2 class="text-2xl font-medium mb-4">Paso 11. Documentación de defensa
          <BotonRecargarDatos @click="recargarDatos" />
        </h2>
        <p class="text-gray-900 dark:text-white">Responsable: {{ datosVistaDocumentacionDefensa.responsable }}</p>
        <p class="text-gray-900 dark:text-white">Fecha inicial etapa: {{
          formatFecha(datosVistaDocumentacionDefensa.fechaInicio) }}</p>
      </div>

      <div v-if="validarResponsablePaso(datosVistaDocumentacionDefensa.idResponsablePaso)">
        <!-- Instrucciones para el estudiante -->
        <div class="grid grid-cols-2 gap-12 mb-8">
          <!-- Documentos requeridos -->
          <div>
            <div class="mb-8">
              <h2 class="mb-2 text-lg font-medium text-gray-900 dark:text-white">
                Detalle documentos a enviar:
              </h2>
              <ul class="max-w-full space-y-1 text-gray-500 list-disc list-inside dark:text-gray-400">
                <li class="text-sm"></li>
                <li class="text-sm"></li>
                <li class="text-sm"></li>
              </ul>
            </div>
          </div>

          <!-- Instrucciones -->
          <div>
            <div class="mb-8">
              <h2 class="mb-2 text-lg font-medium text-gray-900 dark:text-white">
                Instrucciones
              </h2>
              <ul class="max-w-full space-y-1 text-gray-500 list-disc list-inside dark:text-gray-400">
                <li class="text-sm">
                  Organice los documentos en una carpeta con un nombre claro y
                  relacionado con su trámite.
                </li>
                <li class="text-sm">
                  Asegúrese de que los documentos sean legibles y estén completos.
                </li>
                <li class="text-sm">
                  No modifique ni elimine la carpeta o los archivos después de
                  subirlos.
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div v-if="mostrarFormularioEnvio">

          <!-- Campo de observaciones Desde Direccion de posgrado -->
          <div v-if="datosVistaDocumentacionDefensa.descripcionEstado === 'Corrigiendo'">
            <div class="flex items-center mb-2">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 mr-1 text-yellow-500 dark:text-yellow-300 "
                fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round"
                stroke-linejoin="round">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6m0 4h.01" />
              </svg>
              <label class="block text-sm font-bold text-yellow-500 dark:text-yellow-300 ">
                Observaciones desde la secretaria de posgrado
              </label>
            </div>
            <div class="space-y-2 mb-4">
              <label class="block text-base text-gray-500 border border-yellow-300 bg-yellow-50  p-2 rounded-lg">
                {{ datosVistaDocumentacionDefensa.observacion }}
              </label>
            </div>
          </div>
          <!-- Campo para subir el link de la documentación -->
          <div class="mb-8">
            <label for="link-documentacion" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              Inserte el link de la documentación para la defensa final
            </label>
            <input v-model="datosVistaDocumentacionDefensa.urlDocumentacion" type="url" id="link-documentacion"
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              placeholder="https://onedrive.com/ejemplo/carpeta/documentacion-defensa">
          </div>

          <!-- Botón para enviar la documentación -->
          <div class="mb-8">
            <button @click="enviarDocumentacion"
              class="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline">
              Enviar documentación
            </button>
          </div>
        </div>
        <div v-else class="mb-8 p-4 bg-green-100 rounded-lg dark:bg-green-800">
          <p class="text-green-700 dark:text-green-200">
            ✔️ Se ha procesado la petición correctamente.
          </p>
        </div>


        <!-- Modal de Advertencia -->
        <Modal :showWarning="showWarningEmptyUrl" :tituloAdvertencia="'URL requerido'"
          :mensajeAdvertencia="warningMessage" @cerrar-modal="showWarningEmptyUrl = false" />

        <!-- Modal confirmación envío de documentación -->
        <Modal :showConfirmacion="showConfirmDocumentacion"
          :mensajeConfirmacion="'¿Está seguro de enviar la documentación para la defensa final?'"
          @cerrar-modal="showConfirmDocumentacion = false" @confirmar-accion="confirmarEnviarDocumentacion" />

        <!-- Modal éxito envío de documentación -->
        <Modal :showExito="showSuccessDocumentacion"
          :mensajeExito="'La documentación para la defensa final ha sido enviada correctamente.'"
          @cerrar-modal="showSuccessDocumentacion = false" />
      </div>
      <div v-else>
        <!-- Estado del proceso -->

        <!--<TablaProceso :nombre-paso="estadoPropuesta.paso" :datos="estadoPropuesta" /> -->
        <InformacionResponsable :nombre="datosVistaDocumentacionDefensa.nombreResponsable"
          :apellido="datosVistaDocumentacionDefensa.apellidoResponsable"
          :correo="datosVistaDocumentacionDefensa.correoResponsable"
          :telefono="datosVistaDocumentacionDefensa.telefonoResponsable"
          :responsable="datosVistaDocumentacionDefensa.responsable" />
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
import { obtenerLogTitulacionFiltrado } from '@/modules/procesos/helpers/logsProcesoCliente'
import BotonRecargarDatos from '@/modules/procesos/components/BotonRecargarDatos.vue';
import { actualizarPasoStore, obtenerRutaPaso } from '@/utils/recargarDatosUtils';
import { formatFecha } from '@/utils/dateUtils.js';
import { validarStoreNoNull } from '@/utils/dataValidationUtils';
import { useAuthStore } from "@/stores/authStore";
import { usePasoProcesoStore } from '@/stores/pasoStore';
import { useProcesoStore } from '@/stores/procesoStore'

import { listarPersonasPorRol } from '@/modules/users/helpers/personaCliente';
import { insertarCarpetaDocumento, actualizarUrlDocumentoPaso, obtenerUrlDocumentoPaso, exiteUrlDocumento } from '@/modules/procesos/helpers/carpetaDocumentoCliente';
import { asignarResponsablePaso, actualizarPaso, buscarPaso } from '../../procesos/helpers/pasosProcesoCliente';
import TablaProceso from '../components/TablaProceso.vue';

const pasoStore = usePasoProcesoStore();
const procesoStore = useProcesoStore();

export default {
  components: {
    BarraProgreso,
    Modal,
    TablaProceso,
    InformacionResponsable,
    TablaSeguimientoProcesoTitulacion,
    BotonRecargarDatos
  },

  data() {
    return {
      // Variables para control de vistas
      showConfirmDocumentacion: false,
      showWarningEmptyUrl: false,
      showSuccessDocumentacion: false,
      warningMessage: '',
      mostrarFormularioEnvio: false,

      // Datos del paso / proceso
      linkDocumentacion: '', // Link de la documentación para la defensa final

      datosVistaDocumentacionDefensa: {
        responsable: 'Estudiante',
        fechaInicio: null,
        estado: null,
        urlDocumentacion: '',
        observacion: '',
        descripcionEstado: '',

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
      },
      pasoSiguiente: {
        fechaInicio: new Date(),
        estado: 'EN_CURSO',
        descripcionEstado: 'En curso',

      },
      ID_SECRETARIA: 1,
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
    formatFecha,
    validarStoreNoNull,
    // Acceso al store de autenticación para validar roles
    validarRol(rol) {
      return this.authStore.tieneRol(rol);
    },
    validarResponsablePaso(idResponsable) {
      return this.authStore.esResponsablePaso(idResponsable);
    },
    // Método para validar el URL
    async recargarDatos() {
      try {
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
      } catch (error) {
        console.error('Error al recargar los datos:', error);
      }

    },
    async inicializarDatos() {
      try {

        this.datosVistaDocumentacionDefensa.idResponsablePaso = pasoStore.getResponsableIdPaso();
        this.datosVistaDocumentacionDefensa.fechaInicio = pasoStore.getFechaInicio();
        this.datosVistaDocumentacionDefensa.apellidoResponsable = pasoStore.getApellidoResponsable();
        this.datosVistaDocumentacionDefensa.nombreResponsable = pasoStore.getNombreResponsable();
        this.datosVistaDocumentacionDefensa.telefonoResponsable = pasoStore.getTelefonoResponsable();
        this.datosVistaDocumentacionDefensa.correoResponsable = pasoStore.getCorreoResponsable();

        this.datosVistaDocumentacionDefensa.descripcionEstado = pasoStore.getDescripcionEstado();
        if (this.datosVistaDocumentacionDefensa.descripcionEstado === 'Corrigiendo') {
          const { observacion } = await buscarPaso(pasoStore.getPasoId() + 1)
          this.datosVistaDocumentacionDefensa.observacion = observacion;
        }
        if (this.validarRol('secretaria')) {
          this.logsProceso = await obtenerLogTitulacionFiltrado(pasoStore.getProcesoId());
        }
        this.comprobarMostrarInput();
      } catch (error) {
        console.error('Error al recargar los datos:', error);
      }

    },

    // Método para enviar la documentación
    enviarDocumentacion() {
      if (!this.esUrlValida(this.datosVistaDocumentacionDefensa.urlDocumentacion)) {
        this.warningMessage = 'Por favor, ingrese una URL válida';
        this.showWarningEmptyUrl = true;
        return;
      }
      this.showConfirmDocumentacion = true;
    },

    // Método para confirmar el envío de la documentación
    async confirmarEnviarDocumentacion() {

      try {
        await this.guardarUrlDocumento();
        const responsePasoActualizado = await actualizarPaso(pasoStore.getPasoId(), this.pasoActualCompletado);
        pasoStore.setDescripcionEstado(responsePasoActualizado.descripcionEstado);

        if (this.datosVistaDocumentacionDefensa.descripcionEstado === 'En curso') {
          await asignarResponsablePaso(pasoStore.getPasoId() + 1, this.ID_SECRETARIA);
        }

        await actualizarPaso(pasoStore.getPasoId() + 1, this.pasoSiguiente);


      } catch (error) {
        console.error('Error al enviar la documentación:', error);
      }
      this.showConfirmDocumentacion = false;
      this.mostrarFormularioEnvio = false;
      this.showSuccessDocumentacion = true;
    },

    async guardarUrlDocumento() {
      const documento = {
        pasoId: pasoStore.getPasoId(),
        procesoId: pasoStore.getProcesoId(),
        url: this.datosVistaDocumentacionDefensa.urlDocumentacion,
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

    resetData() {
      Object.assign(this.$data, this.getDefaultData());
    },

    getDefaultData() {
      return {
        showConfirmDocumentacion: false,
        showWarningEmptyUrl: false,
        showSuccessDocumentacion: false,
        warningMessage: '',
        mostrarFormularioEnvio: false,

        // Datos del paso / proceso
        linkDocumentacion: '', // Link de la documentación para la defensa final

        datosVistaDocumentacionDefensa: {
          responsable: 'Estudiante',
          fechaInicio: null,
          estado: null,
          urlDocumentacion: '',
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
        },
        pasoSiguiente: {
          fechaInicio: new Date(),
          estado: 'EN_CURSO',
          descripcionEstado: 'En curso',

        },
        ID_SECRETARIA: 1,
        logsProceso: [],
      };
    },


    esUrlValida(url) {
      const regex = /^(https?:\/\/)[^\s$.?#].[^\s]*$/;
      return regex.test(url);
    },
    comprobarMostrarInput() {

      return pasoStore.getDescripcionEstado() === 'Corrigiendo' || pasoStore.getDescripcionEstado() === 'En curso' ? this.mostrarFormularioEnvio = true : this.mostrarFormularioEnvio = false;
    }
  },
};
</script>