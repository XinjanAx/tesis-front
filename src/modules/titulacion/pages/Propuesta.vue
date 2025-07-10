<template>
  <div class="min-h-screen  dark:bg-gray-800 dark:border-gray-700">
    <div
      class="max-w-full mx-auto rounded-lg shadow-md text-gray-900 dark:text-white  p-10 dark:bg-gray-800 dark:border-gray-700">
      <!-- Encabezado -->
      <h1 class="text-4xl font-bold text-center mb-4">Proceso de titulación</h1>

      <!-- Barra de progreso -->
      <div class="overflow-hidden relative mb-8">
        <BarraProgreso :currentStep="1" class="w-full" />
      </div>

      <!-- Sección de información principal -->
      <div class="mb-8">
        <h2 class="text-2xl font-medium mb-4">Paso 1. {{ datosVistaPropuesta.nombrePaso }}
          <BotonRecargarDatos @click="recargarDatos" />
        </h2>

        <p class="text-gray-900 dark:text-white">Responsable: {{ datosVistaPropuesta.responsable }}</p>
        <p class="text-gray-900 dark:text-white">Fecha inicial etapa: {{ new
          Date(datosVistaPropuesta.fechaInicio).toLocaleDateString() }}</p>
      </div>

      <div v-if="showEsResponsablePaso">
        <!-- Grid de documentos e instrucciones -->
        <div class="grid grid-cols-2 gap-12 mb-8">
          <!-- Documentos requeridos -->

          <div class="mb-8">
            <h2 class="mb-2 text-lg font-medium text-gray-900 dark:text-white">Detalle documentos a enviar:</h2>
            <ul class="max-w-full space-y-1 text-gray-500 list-disc list-inside dark:text-gray-400">
              <li class="text-sm">Plan de titulación (TT005 Trabajo de titulación ó TT007 Artículo)</li>
              <li class="text-sm">Carta de aceptación del Tutor (TT003)</li>
              <li class="text-sm">Oficio de aprobación del plan (TT004)</li>
              <li class="text-sm">Pago de derecho</li>
            </ul>
          </div>


          <!-- Instrucciones -->

          <div class="mb-8">
            <InstruccionesGenerales />
          </div>

        </div>

        <!-- Formulario de envío -->
        <div v-if="mostrarFormularioEnvio">
          <div class="mb-8">
            <div
              v-if="datosVistaPropuesta.descripcionEstado == 'Corrigiendo' && datosVistaPropuesta.urlCorrecionPropuesta"
              class="mb-8">
              <label for="helper-text" class="block mb-4 text-sm font-medium text-gray-900 dark:text-white">
                Enlace de las correcciones del plan de titulación
              </label>
              <a :href="datosVistaPropuesta.urlCorrecionPropuesta" target="_blank"
                class="text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300">
                {{ datosVistaPropuesta.urlCorrecionPropuesta ?
                  datosVistaPropuesta.urlCorrecionPropuesta : 'No hay correcciones' }}
              </a>
            </div>

            <label v-if="datosVistaPropuesta.descripcionEstado == 'En curso'" for="helper-text"
              class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              Inserte el enlace de la carpeta de OneDrive con los documentos en el siguiente campo y presione "Enviar"
            </label>
            <label v-else for="helper-text" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              Inserte el enlace de la carpeta de OneDrive con los documentos corregidos en el siguiente campo y
              presione
              "Enviar Corrección"
            </label>
            <input v-model="datosVistaPropuesta.urlPropuesta" type="url" id="helper-text"
              aria-describedby="helper-text-explanation"
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              placeholder="https://onedrive.com/ejemplo/carpeta/documentos" :disabled="!mostrarFormularioEnvio">
          </div>

          <button @click="validarEnvio"
            class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800"
            :disabled="!mostrarFormularioEnvio">
            {{ datosVistaPropuesta.descripcionEstado == 'En curso' ? 'Enviar' : 'Enviar Corrección' }}
          </button>
        </div>

        <!-- Mensaje de confirmación -->
        <div v-else class="mb-8 p-4 bg-green-100 rounded-lg dark:bg-green-800">
          <p class="text-green-700 dark:text-green-200">
            ✔️ Sus documentos han sido enviados y serán revisados por Secretaría de Posgrado.
          </p>
        </div>

        <!--Tabla de estado del proceso-->
        <TablaSeguimiento :nombre-paso="datosVistaPropuesta.nombrePaso" :datos="datosVistaPropuesta" />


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
      <div v-else>
        <InformacionResponsable :nombre="datosVistaPropuesta.nombreResponsable"
          :apellido="datosVistaPropuesta.apellidoResponsable" :correo="datosVistaPropuesta.correoResponsable"
          :telefono="datosVistaPropuesta.telefonoResponsable" :responsable="datosVistaPropuesta.responsable" />
      </div>
      <div v-if="validarRol('secretaria')">
        <TablaSeguimientoProcesoTitulacion :logsProcesoTitulacion="logsProcesados" />
      </div>


    </div>
  </div>
</template>

<script>
import BarraProgreso from '../components/BarraProgreso.vue';
import { usePasoProcesoStore } from '@/stores/pasoStore';
import { useAuthStore } from "@/stores/authStore";
import { validarStoreNoNull } from '@/utils/dataValidationUtils';
import InstruccionesGenerales from '../components/InstruccionesGenerales.vue';
import InformacionResponsable from '@/modules/procesos/components/InformacionResponsable.vue';
import TablaSeguimientoProcesoTitulacion from '@/modules/procesos/components/TablaSeguimientoLogs.vue';
import BotonRecargarDatos from '@/modules/procesos/components/BotonRecargarDatos.vue';
import { actualizarPasoStore, obtenerRutaPaso } from '@/utils/recargarDatosUtils';
import { obtenerLogTitulacionFiltrado } from '@/modules/procesos/helpers/logsProcesoCliente'
import { insertarCarpetaDocumento, actualizarUrlDocumentoPaso, obtenerUrlDocumentoPaso, exiteUrlDocumento } from '@/modules/procesos/helpers/carpetaDocumentoCliente';
import { obtenerDatosResponsablePaso } from '../helpers/TitulacionCliente';
import { buscarPaso } from '../../procesos/helpers/pasosProcesoCliente'
import Modal from '@/modules/titulacion/components/Modal.vue';
import TablaSeguimiento from '../components/TablaSeguimiento.vue';
import { asignarResponsablePaso, actualizarPaso } from '../../procesos/helpers/pasosProcesoCliente';

const pasoStore = usePasoProcesoStore();

export default {
  components: {
    BarraProgreso,
    Modal,
    TablaSeguimiento,
    InformacionResponsable,
    TablaSeguimientoProcesoTitulacion,
    InstruccionesGenerales,
    BotonRecargarDatos
  },

  data() {
    return {
      showEsResponsablePaso: false,

      mostrarExito: false,
      mostrarConfirmacion: false,
      mostrarModalAdvertencia: false,
      mostrarFormularioEnvio: false,
      mensajeError: '',

      datosVistaPropuesta: {
        responsable: 'Estudiante', // Rol responsable
        observacion: '',
        nombrePaso: 'Registrar propuesta',
        descripcionEstado: '',
        estado: null,
        revisor: null,
        nota: null,
        fechaInicio: null,
        urlCorrecionPropuesta: '',
        urlPropuesta: '',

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
        observacion: '',
      },
      pasoSiguiente: {
        fechaInicio: new Date(),
        estado: 'EN_CURSO',
        descripcionEstado: 'En curso',

      },
      documentoCorreccion: {
        url: '',
        pasoId: null,
        descripcionEstado: 'Completado'
      },
      PASO_REVISOR: "revision_idoneidad",
      logsProceso: [],
    };
  },

  created() {

  },

  mounted() {
    this.esResponsablePaso(pasoStore.getResponsableIdPaso());

    if (this.validarStoreNoNull(pasoStore.getResponsableIdPaso(), pasoStore.getPasoId())) {

      this.inicializarDatosTabla();

    }



    //this.pasoActual.estado = pasoStore.getEstado();
    this.pasoActual.fechaInicio = pasoStore.getFechaInicio();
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
    validarStoreNoNull,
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


      await actualizarPasoStore(pasoStore.getProcesoId())
      const rutaRedireccion = obtenerRutaPaso(pasoStore.getPasoNombre())

      if (this.$route.path === rutaRedireccion) {
        // Estamos en la misma ruta → recargar datos manualmente
        this.resetData();
        this.esResponsablePaso(pasoStore.getResponsableIdPaso());
        await this.inicializarDatosTabla();
      } else {
        // Redirige a otra vista → el nuevo componente se montará y llamará su mounted()
        this.$router.push(rutaRedireccion);
      }
    },


    async inicializarDatosTabla() {

      if (this.validarRol('secretaria')) {
        this.logsProceso = await obtenerLogTitulacionFiltrado(pasoStore.getProcesoId());
      }

      const { observacion, descripcionEstado } = await buscarPaso(pasoStore.getPasoId() + 1)
      if (descripcionEstado === 'Completado' || observacion === 'Notificación enviada al estudiante' || observacion === 'Documentación enviada al revisor') {
        await this.obtenerDatosRevisor();
      } else {
        this.datosVistaPropuesta.observacion = observacion;
      }

      //this.datosVistaPropuesta.observacion = pasoStore.getObservacion();
      this.datosVistaPropuesta.descripcionEstado = pasoStore.getDescripcionEstado();
      this.datosVistaPropuesta.fechaInicio = pasoStore.getFechaInicio();
      this.datosVistaPropuesta.idProceso = pasoStore.getProcesoId();
      this.datosVistaPropuesta.urlCorrecionPropuesta = await this.obtenerUrlDocumentoPaso(pasoStore.getPasoId());

      this.datosVistaPropuesta.idResponsablePaso = pasoStore.getResponsableIdPaso();
      this.datosVistaPropuesta.apellidoResponsable = pasoStore.getApellidoResponsable();
      this.datosVistaPropuesta.nombreResponsable = pasoStore.getNombreResponsable();
      this.datosVistaPropuesta.telefonoResponsable = pasoStore.getTelefonoResponsable();
      this.datosVistaPropuesta.correoResponsable = pasoStore.getCorreoResponsable();
      this.comprobarMostrarInput();


    },

    async obtenerUrlDocumentoPaso(pasoId) {
      try {
        if (await exiteUrlDocumento(pasoId + 2)) {
          const { url } = await obtenerUrlDocumentoPaso(pasoId + 2);
          return url;
        } else if (await exiteUrlDocumento(pasoId + 1)) {
          const { url } = await obtenerUrlDocumentoPaso(pasoId + 1);
          return url;
        } else {
          return null;
        }

      } catch (error) {
        console.error('Error al obtener la URL del documento:', error);
      }

    },

    async obtenerDatosRevisor() {
      try {

        const response = await obtenerDatosResponsablePaso(pasoStore.getProcesoId(), "revision_idoneidad");
        //console.log("aaaaaaaaaaaaaaaaaaaaaaaaaa" + response.nombre);
        this.datosVistaPropuesta.revisor = response.responsableCalificacion;
        this.datosVistaPropuesta.observacion = response.observacion;

      } catch (error) {
        this.mostrarError('Error al obtener datos del revisor');
      }
    },

    async confirmarEnvio() {

      try {
        this.mostrarConfirmacion = false;

        const documento = {
          pasoId: pasoStore.getPasoId(),
          procesoId: pasoStore.getProcesoId(),
          url: this.datosVistaPropuesta.urlPropuesta,
        };


        //Actualizar paso Actual
        this.pasoActual.observacion = '';
        const responsePasoActualizado = await actualizarPaso(documento.pasoId, this.pasoActual);


        if (this.datosVistaPropuesta.descripcionEstado == 'En curso') {
          // inserto un URL nuevo en la tabla CarpetaDocumento
          await insertarCarpetaDocumento(documento);

        } else {
          //Actualiza el URL en la tabla CarpetaDocumento
          await actualizarUrlDocumentoPaso(documento);

        }

        //actualizar el paso Siguiente()
        await actualizarPaso(documento.pasoId + 1, this.pasoSiguiente);


        pasoStore.setDescripcionEstado(responsePasoActualizado.descripcionEstado);
        this.datosVistaPropuesta.descripcionEstado = pasoStore.getDescripcionEstado();
        this.mostrarFormularioEnvio = false;
        this.mostrarExito = true;

      } catch (error) {
        this.mostrarError('Error al enviar documentos');
      }
    },

    esUrlValida(url) {
      const regex = /^(https?:\/\/)[^\s$.?#].[^\s]*$/;
      return regex.test(url);
    },


    resetData() {
      Object.assign(this.$data, this.getDefaultData());
    },

    getDefaultData() {
      return {
        showEsResponsablePaso: false,

        mostrarExito: false,
        mostrarConfirmacion: false,
        mostrarModalAdvertencia: false,
        mostrarFormularioEnvio: false,
        mensajeError: '',

        datosVistaPropuesta: {
          responsable: 'Estudiante', // Rol responsable
          observacion: '',
          nombrePaso: 'Registrar propuesta',
          descripcionEstado: '',
          estado: null,
          revisor: null,
          nota: null,
          fechaInicio: null,
          urlCorrecionPropuesta: '',
          urlPropuesta: '',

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
          observacion: '',
        },
        pasoSiguiente: {
          fechaInicio: new Date(),
          estado: 'EN_CURSO',
          descripcionEstado: 'En curso',

        },
        documentoCorreccion: {
          url: '',
          pasoId: null,
          descripcionEstado: 'Completado'
        },
        PASO_REVISOR: "revision_idoneidad",
        logsProceso: [],
      }
    },

    validarEnvio() {
      if (!this.datosVistaPropuesta.urlPropuesta) {
        this.mostrarError('Por favor ingrese un enlace válido');
        return;
      }

      if (!this.esUrlValida(this.datosVistaPropuesta.urlPropuesta)) {
        this.mostrarError('Por favor ingrese un enlace válido');
        return;
      }

      this.mostrarConfirmacion = true;
    },
    mostrarError(mensaje) {
      this.mensajeError = mensaje;
      this.mostrarModalAdvertencia = true;
    },
    comprobarMostrarInput() {
      console.log('comprobarMostrarInput' + pasoStore.getDescripcionEstado());

      return pasoStore.getDescripcionEstado() === 'En curso' || pasoStore.getDescripcionEstado() === 'Corrigiendo' ? this.mostrarFormularioEnvio = true : this.mostrarFormularioEnvio = false;
    },

  }
};
</script>