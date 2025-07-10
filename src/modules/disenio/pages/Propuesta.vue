<template>
  <div class="min-h-screen  dark:bg-gray-800 dark:border-gray-700">
    <div
      class="max-w-full mx-auto rounded-lg shadow-md text-gray-900 dark:text-white  p-10 dark:bg-gray-800 dark:border-gray-700">
      <!-- Encabezado -->
      <h1 class="text-4xl font-bold text-center mb-4">Proceso de Disenio</h1>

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
            <h2 class="mb-2 text-lg font-medium text-gray-900 dark:text-white">Detalle de documentos a enviar:</h2>
            <ul class="max-w-full space-y-1 text-gray-500 list-disc list-inside dark:text-gray-400">
              <li 
                v-for="item in formItems" 
                :key="item.id"
                class="cursor-pointer hover:text-gray-700 dark:hover:text-gray-300 transition-colors duration-200"
                @click="pushformCES(item.id)"
              >
                {{ item.label }}
              </li>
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
                Enlace de las correcciones de la Documentación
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
          <button @click="esUrlValida"
            class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800">
            {{ datosVistaPropuesta.descripcionEstado == 'En curso' ? 'Enviar' : 'Enviar Corrección' }}
          </button>
        </div>
        <!-- Mensaje de confirmación -->
        <div v-else class="mb-8 p-4 bg-green-100 rounded-lg dark:bg-green-800">
          <p class="text-green-700 dark:text-green-200">
            ✔️ Sus documentos han sido enviados y serán revisados por Secretaría de Posgrado.
          </p>
        </div>





        <!--Tabla de estado del proceso
        <TablaSeguimiento :nombre-paso="datosVistaPropuesta.nombrePaso" :datos="datosVistaPropuesta" />
-->

        <!-- MODALES -->

        <!-- Modal de confirmación -->
        <div
          v-if="mostrarConfirmacion"
          class="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center">
          <div class="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-md w-full shadow-xl">
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Confirmación de permisos</h3>
            <p class="text-sm text-gray-700 dark:text-gray-300 mb-4">
              Antes de continuar, asegúrese de que el documento compartido en
              <strong>Google Drive</strong> o <strong>OneDrive</strong> tenga permisos de visualización otorgados al correo
              <strong>fing.consejo.posgrado@uce.edu.ec</strong>. Si no concede acceso, el documento no podrá ser revisado
              por el Consejo de Posgrado.
            </p>
            <div class="flex justify-end space-x-2">
              <button
                @click="cancelarEnvio"
                class="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded dark:bg-gray-700 dark:text-white"
              >
                Cancelar
              </button>
              <button
                @click="enviarUrl"
                class="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
              >
                Confirmar y Enviar
              </button>
            </div>
          </div>
        </div>


        <!-- Modal de Confirmación -->
        <Modal :showConfirmacion="mostrarConfirmacion"
          :mensajeConfirmacion="'¿Está seguro que desea enviar los documentos al Consejo de Posgrado?'"
          @cerrar-modal="mostrarConfirmacion = false" @confirmar-accion="confirmarEnvio" />

        <!-- Modal de Éxito -->
        <Modal :showExito="mostrarExito"
          :mensajeExito="'Sus documentos han sido recibidos correctamente para su revisión.'"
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
      <div v-if="validarRoles(['secretaria','administrador'])">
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
import { buscarPaso } from '../../procesos/helpers/pasosProcesoCliente'
import Modal from '@/modules/titulacion/components/Modal.vue';
import TablaSeguimiento from '../components/TablaSeguimiento.vue';
import { MAP_DOCUMENTO_RUTAS } from '@/constants/constants';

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
        responsable: 'Proponente', // Rol responsable
        observacion: '',
        nombrePaso: 'Registro de documentación',
        descripcionEstado: '',
        fechaInicio: null,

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
      formItems: [
        { id: 'formulario_ces', label: 'Documento CES' }, //cambiar nombre
        { id: 'anexo_peritaje', label: 'Anexos del Peritaje' },
        { id: 'anexo_convenios', label: 'Anexo de Convenios' },
        { id: 'anexo_bibliografico', label: 'Anexos de Fondos bibliografico' },
        { id: 'anexos', label: 'Anexos' }
      ]
    };
  },

  created() {

  },

  mounted() {
    this.esResponsablePaso(pasoStore.getResponsableIdPaso());

    if (this.validarStoreNoNull(pasoStore.getResponsableIdPaso(), pasoStore.getPasoId())) {

      this.inicializarDatosTabla();

    }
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

        this.resetData();
        this.esResponsablePaso(pasoStore.getResponsableIdPaso());
        await this.inicializarDatosTabla();
      } else {

        this.$router.push(rutaRedireccion);
      }
    },


    async inicializarDatosTabla() {

      if (this.validarRoles(['secretaria','administrador'])) {
        this.logsProceso = await obtenerLogTitulacionFiltrado(pasoStore.getProcesoId());
      }

      const { observacion, descripcionEstado } = await buscarPaso(pasoStore.getPasoId() + 1)
      if (descripcionEstado === 'Completado' || observacion === 'Notificación enviada al Proponente' || observacion === 'Documentación enviada al responsable') {
        //await this.obtenerDatosRevisor();
      } else {
        this.datosVistaPropuesta.observacion = observacion;
      }
      this.datosVistaPropuesta.descripcionEstado = pasoStore.getDescripcionEstado();
      this.datosVistaPropuesta.fechaInicio = pasoStore.getFechaInicio();
      this.datosVistaPropuesta.idProceso = pasoStore.getProcesoId();
      //this.datosVistaPropuesta.urlCorrecionPropuesta = await this.obtenerUrlDocumentoPaso(pasoStore.getPasoId());

      this.datosVistaPropuesta.idResponsablePaso = pasoStore.getResponsableIdPaso();
      this.datosVistaPropuesta.apellidoResponsable = pasoStore.getApellidoResponsable();
      this.datosVistaPropuesta.nombreResponsable = pasoStore.getNombreResponsable();
      this.datosVistaPropuesta.telefonoResponsable = pasoStore.getTelefonoResponsable();
      this.datosVistaPropuesta.correoResponsable = pasoStore.getCorreoResponsable();
      this.comprobarMostrarInput();
    },



    async obtenerUrlDocumentoPasott(pasoId) {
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

    confirmarPermisos() {
      this.error = '';
      if (!this.url || !this.esUrlValida(this.url)) {
        this.error = 'Ingrese un enlace válido de Google Drive o OneDrive.';
        return;
      }
      this.mostrarConfirmacion = true;
    },

    esUrlValida(url) {
      const regexDrive = /^(https?:\/\/)?(www\.)?(drive\.google\.com|docs\.google\.com)\/.+/;
      const regexOneDrive = /^(https?:\/\/)?(www\.)?(onedrive\.live|1drv\.ms|.*\.sharepoint\.com)\/.+/;
      return regexDrive.test(url) || regexOneDrive.test(url);
    },

    async enviarUrl() {
      this.mostrarConfirmacion = false;
      this.loading = true;
      this.error = '';

      try {
        const disenio = await obtenerProcesoDisenio(pasoStore.getProcesoId());

        const documento = {
          pasoId: pasoStore.getPasoId(),
          procesoId: pasoStore.getProcesoId(),
          url: this.url,
          nombre: 'Documento CES',
          aprobado: true,
          observacion: '',
          code: disenio.code,
        };

        const existe = await exiteUrlDocumento(documento.pasoId);

        if (existe) {
          await actualizarUrlDocumentoPaso(documento);
        } else {                   
          await insertarCarpetaDocumento(documento);
        }

        this.exito = true;
        this.editable = false;
      } catch (e) {
        console.error('Error al enviar a la API:', e);
        this.error = 'Error al enviar la URL. Intente nuevamente.';
      } finally {
        this.loading = false;
      }
    },

    async confirmarEnvio() {

           // ──────────── indicadores UI ────────────
      this.mostrarConfirmacion = false;
      this.loading  = true;
      this.error    = '';

      try {
        const disenio   = await obtenerProcesoDisenio(pasoStore.getProcesoId());
      
        const documento = {
          pasoId     : pasoStore.getPasoId(),
          procesoId  : pasoStore.getProcesoId(),
          url        : this.url,
          nombre     : 'Documento CES',
          aprobado   : true,
          observacion: '',
          code       : disenio.code,
        };
      
        /* ───── 2. Insertar o actualizar URL ───── */
        const existe = await exiteUrlDocumento(documento.pasoId);
      
        if (existe) {
          await actualizarUrlDocumentoPaso(documento);
        } else {
          await insertarCarpetaDocumento(documento);
        }
      
        /* ─────────────────────────────────────────
         * NUEVO: Avanzar al siguiente paso
         * ───────────────────────────────────────── */
      
        // 2.1  Limpiar observación y actualizar paso actual
        this.pasoActual.observacion = '';
        const pasoActualizado = await actualizarPaso(
          documento.pasoId,
          this.pasoActual
        );
      
        // 2.2  Habilitar / actualizar el paso siguiente
        await actualizarPaso(documento.pasoId + 1, this.pasoSiguiente);
      
        // 2.3  Sincronizar estado en el store y en la vista
        pasoStore.setDescripcionEstado(pasoActualizado.descripcionEstado);
        this.datosVistaPropuesta.descripcionEstado = pasoStore.getDescripcionEstado();
      
        /* ───── 3. Feedback visual al usuario ───── */
        this.exito                  = true;
        this.editable               = false;
        this.mostrarFormularioEnvio = false;
        this.mostrarExito           = true;
      
      } catch (e) {
        console.error('Error al enviar a la API:', e);
        this.error = 'Error al enviar la URL o avanzar de paso. Intente nuevamente.';
        if (typeof this.mostrarError === 'function') {
          this.mostrarError(this.error);
        }
      } finally {
        this.loading = false;
      }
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
          responsable: 'Proponente', // Rol responsable
          observacion: '',
          nombrePaso: 'Registro de documentación',
          descripcionEstado: '',
          fechaInicio: null,
          urlCorrecionPropuesta: '',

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

  async validarEnvio() {
    console.log("pasoooo....." + pasoStore.getPasoId());
    
    try {
      const resultado = await obtenerUrlDocumentoPaso(pasoStore.getPasoId());
      
      // Si no hay documento (null o undefined)
      if (!resultado) {
        this.mostrarError('No se ha subido ningún documento para este paso.');
        return;
      }
    
      // Si el documento existe pero no ha sido aprobado
      if (!resultado.aprobado) {
        this.mostrarError('El documento aún no ha sido aprobado por el revisor.');
        return;
      }
    
      // Si pasa las validaciones
      this.mostrarConfirmacion = true;
    
    } catch (error) {
      console.error('Error durante la validación:', error);
      this.mostrarError('Ocurrió un error al validar el documento.');
    }
  },
    mostrarError(mensaje) {
      this.mensajeError = mensaje;
      this.mostrarModalAdvertencia = true;
    },
    comprobarMostrarInput() {
      console.log('comprobarMostrarInput' + pasoStore.getDescripcionEstado());

      return pasoStore.getDescripcionEstado() === 'En curso' || pasoStore.getDescripcionEstado() === 'Corrigiendo' ? this.mostrarFormularioEnvio = true : this.mostrarFormularioEnvio = false;
    },

    pushformCES(nombreDelPaso){
      const rutaPaso = MAP_DOCUMENTO_RUTAS[nombreDelPaso];
      this.$router.push({ name: rutaPaso })
    },

  }
};
</script>