<template>
  <section class="mb-10">
    <div class="mb-6">
      <h1 class="mb-2 text-gray-900 dark:text-white">
        Documentación del Proponente:
      </h1>
      <span
        class="mb-6 font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 text-sm cursor-pointer break-words"
        @click="abrirUrl(carptaDocumentoURL)"
      >
        • Carpeta de Documentos
      </span>
    </div>

    <h1 class="mb-2 text-gray-900 dark:text-white">
      Marque una opción, dependiendo si cumple o no con los requisitos de la documentación
    </h1>

    <div class="flex flex-col md:flex-row gap-10 mb-4">
      <label class="flex items-center relative group font-semibold">
        <input type="radio" v-model="aprobado" :value="true" class="mr-2" />
        <span>Aprobar documentación</span>
      </label>
      <label class="flex items-center relative group font-semibold">
        <input type="radio" v-model="aprobado" :value="false" class="mr-2" />
        <span>Rechazar documentación</span>
      </label>
    </div>

    <!-- Si RECHAZA, mostrar observaciones y (opcional) URL -->
    <div class="mb-8" v-if="aprobado === false">
      <label class="block mb-6 text-sm font-medium text-gray-900 dark:text-white">
        Escriba las observaciones correspondientes a los documentos (máximo 1000 caracteres)
      </label>
      <label for="observaciones" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
        Observaciones <span class="text-red-500">*</span>
      </label>
      <textarea
        v-model="observacionPag"
        id="observaciones"
        rows="3"
        maxlength="1000"
        class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
        placeholder="Ingrese las observaciones (obligatorio)"
      ></textarea>
    </div>

    <div v-if="aprobado === false">
      <label for="formulario-url" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
        Ingrese el enlace de la corrección de la documentación (opcional).  
        Si lo llena, asegúrese de que sea un enlace válido.
      </label>
      <input
        v-model="url"
        type="url"
        id="formulario-url"
        class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
        placeholder="https://ejemplo.com/... (opcional)"
      />
    </div>

    <!-- Mensaje de éxito + botón Volver -->
    <div v-if="exito" class="mt-6 p-4 bg-green-100 rounded-lg dark:bg-green-800">
      <p class="text-green-700 dark:text-green-200 mb-4">✔️ La información se ha enviado correctamente.</p>
    </div>
    <div v-if="exito" class="mt-6 p-4">
      <button
        @click="volverADoc"
        class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800">
        Ir a Procesos
      </button>
    </div>

    <!-- Modal de confirmación (Aprobación) -->
    <div
      v-if="mostrarConfirmacion"
      class="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center"
    >
      <div class="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-md w-full shadow-xl">
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Confirmación de aprobación</h3>
        <p class="text-sm text-gray-700 dark:text-gray-300 mb-4">
          Antes de continuar, confirme que ha revisado detalladamente la documentación enviada por el proponente y que esta es
          <strong>clara, correcta, completa</strong> y <strong>cumple con todos los requisitos establecidos</strong>.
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

    <!-- Modal de confirmación (Rechazo) -->
    <div
      v-if="mostrarConfirmacionRechazo"
      class="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center"
    >
      <div class="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-md w-full shadow-xl">
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Confirmación de rechazo</h3>
        <p class="text-sm text-gray-700 dark:text-gray-300 mb-4">
          Antes de continuar, confirme que ha revisado cuidadosamente la documentación enviada por el proponente 
          y que presenta observaciones o incumple los requisitos establecidos, por lo cual <strong>requiere correcciones</strong> 
          o ajustes antes de su aprobación.
        </p>
        <div class="flex justify-end space-x-2">
          <button
            @click="cancelarEnvioRechazo"
            class="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded dark:bg-gray-700 dark:text-white"
          >
            Cancelar
          </button>
          <button
            @click="confirmarRechazo"
            class="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
          >
            Confirmar Rechazo
          </button>
        </div>
      </div>
    </div>

    <!-- Botón principal -->
    <p v-if="error" class="mt-1 text-red-500 text-sm">{{ error }}</p>
    <button
      v-if="vistaBtn"
      :disabled="loading"
      @click="validarAprobacion(aprobado)"
      class="mt-4 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800"
    >
      {{ loading ? 'Enviando…' : 'Enviar' }}
    </button>

    <div class="mt-8" v-if="vistaBtn">
      <button
        @click="mostrarTabla = !mostrarTabla"
        class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded
               focus:outline-none focus:shadow-outline
               dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800"
      >
        {{ mostrarTabla ? 'Ocultar seguimiento' : 'Ver seguimiento' }}
      </button>
    </div>


    <div class="mb-4" v-if="mostrarTabla">
      <TablaSeguimientoProceso :logsProceso="logsProcesados" />
    </div>


  </section>
</template>
<script>
import { usePasoProcesoStore } from '@/stores/pasoStore';
import { useProcesoStore } from '@/stores/procesoStore';
import { useAuthStore } from '@/stores/authStore';
import { obtenerProcesoDisenio } from '@/modules/disenio/helpers/DisenioCliente';
import { actualizarPaso } from '@/modules/procesos/helpers/pasosProcesoCliente';
import {
  insertarCarpetaDocumento,
  actualizarUrlDocumentoPaso,
  exiteUrlDocumento,
  obtenerUrlDocumentoPaso
} from '@/modules/procesos/helpers/carpetaDocumentoCliente';
import TablaSeguimientoProceso from '@/modules/procesos/components/TablaSeguimientoLogs.vue'
import { obtenerLogFiltrado } from '@/modules/procesos/helpers/logsProcesoCliente'

const pasoStore = usePasoProcesoStore();
const procesoStore = useProcesoStore();
const disenio = obtenerProcesoDisenio(pasoStore.getProcesoId());

export default {
    components: {
        TablaSeguimientoProceso,
    },
  data() {
    return {
      logsProceso: [],
      mostrarTabla: false,
      url: '',
      editable: true,
      loading: false,
      exito: false,
      error: '',
      mostrarConfirmacion: false,
      mostrarConfirmacionRechazo: false,
      vistaBtn: true,
      observacionPag: '',
      idResponsable: null,
      carptaDocumentoURL: '',
      datosVista: {
        responsable: '',
        observacion: '',
        nombrePaso: 'Revisión de documentación',
        persona: '',
        descripcionEstado: '',
        fechaInicio: null,
        code: ''
      },
      aprobado: null,
      pasoActualApr: {
        estado: 'FINALIZADO',
        descripcionEstado: 'Completado',
        observacion: ''
      },
      pasoActualRech: {
        estado: 'FINALIZADO',
        descripcionEstado: 'Rechazado',
        observacion: ''
      },
      pasoSiguienteApr: {
        estado: 'EN_CURSO',
        descripcionEstado: 'En curso'
      },
      pasoSiguienteRech: {
        estado: 'EN_CURSO',
        descripcionEstado: 'En curso'
      }
    };
  },
      async created(){
        this.logsProceso = await obtenerLogFiltrado(pasoStore.getProcesoId());
    },

  async mounted() {
    this.datosVista.responsable = pasoStore.paso.rol.charAt(0).toUpperCase() + pasoStore.paso.rol.slice(1);
    this.datosVista.fechaInicio = pasoStore.paso.fechaInicio;
    this.datosVista.persona =
      pasoStore.getNombreResponsable().charAt(0).toUpperCase() +
      pasoStore.getNombreResponsable().slice(1) +
      ' ' +
      pasoStore.getApellidoResponsable().charAt(0).toUpperCase() +
      pasoStore.getApellidoResponsable().slice(1);
    this.datosVista.code = disenio.code;
    this.idResponsable = procesoStore.getRequirienteId();

    const estadoPaso = pasoStore.paso.descripcionEstado || pasoStore.paso.estado;
    if (estadoPaso === 'Completado' || estadoPaso === 'FINALIZADO') {
      this.$router.push({ name: 'Procesos' });
      return;
    }
    this.carptaDocumentoURL = await this.UrlPasoAnterior();
  },

  computed: {
    authStore() {
      return useAuthStore();
    },
    isRevisionPrograma() {
      return this.$route?.name === 'RevisionDocumentacion';
    },
      logsProcesados() {
        return this.logsProceso;
    }
  },

  methods: {
    async UrlPasoAnterior() {
      const pasoIdActual = pasoStore.getPasoId();
      let Doc = null;
    
      try {
        Doc = await obtenerUrlDocumentoPaso(pasoIdActual - 1);
      
        if (!Doc) {
          Doc = await obtenerUrlDocumentoPaso(pasoIdActual - 2);
        }
      
        return Doc?.url || '';
      } catch (e) {
        console.warn('Error obteniendo URL del paso anterior:', e);
        return '';
      }
    },


    validarAprobacion(aprb) {
      this.error = '';

      if (aprb === null) {
        this.error = 'Por favor, seleccione una opción para aprobar o rechazar la documentación.';
        return;
      }

      if (aprb === false) {
        if (!this.observacionPag.trim()) {
          this.error = 'Debe ingresar observaciones para rechazar la documentación.';
          return;
        }
        if (this.observacionPag.length > 1000) {
          this.error = 'La observación no puede superar los 1000 caracteres.';
          return;
        }
        if (this.url && !this.esUrlValida(this.url)) {
          this.error = 'Si ingresa un enlace, debe ser una URL válida.';
          return;
        }
        this.mostrarConfirmacionRechazo = true;
      } else {
        this.mostrarConfirmacion = true;
      }
    },

    cancelarEnvio() {
      this.mostrarConfirmacion = false;
    },
    cancelarEnvioRechazo() {
      this.mostrarConfirmacionRechazo = false;
    },

    confirmarRechazo() {
      this.mostrarConfirmacionRechazo = false;
      this.enviarUrl();
    },

    abrirUrl(link) {
      if (link) window.open(link, '_blank');
    },

    esUrlValida(link) {
      const regexUrlGeneral = /^(https?:\/\/)([\w-]+(\.[\w-]+)+)([\/?].*)?$/i;
      return regexUrlGeneral.test(link);
    },

    async enviarUrl() {
      this.mostrarTabla = false;
      this.mostrarConfirmacion = false;
      this.mostrarConfirmacionRechazo = false;
      this.loading = true;
      this.vistaBtn = false;
      this.error = '';

      try {
        const documento = {
          pasoId: pasoStore.getPasoId(),
          procesoId: pasoStore.getProcesoId(),
          nombre: 'documentación',
          aprobado: this.aprobado,
          code: disenio.code
        };

        if (this.aprobado) {
          documento.url = this.carptaDocumentoURL;
          const existe = await exiteUrlDocumento(documento.pasoId, documento.nombre);
          if (existe) await actualizarUrlDocumentoPaso(documento);
          else await insertarCarpetaDocumento(documento);
          this.pasoActualApr.observacion = this.observacionPag || '';

          await actualizarPaso(documento.pasoId, this.pasoActualApr);   
          if (this.$route?.name !== 'RevisionCES') await actualizarPaso(documento.pasoId + 2, this.pasoSiguienteApr);     
        
        } else {
          documento.url = this.url?.trim() || '';
          const existe = await exiteUrlDocumento(documento.pasoId, documento.nombre);
          if (existe) await actualizarUrlDocumentoPaso(documento);
          else await insertarCarpetaDocumento(documento);

          this.pasoSiguienteRech.idResponsable = procesoStore.getRequirienteId();
          this.pasoActualRech.observacion = this.observacionPag;

          await actualizarPaso(documento.pasoId, this.pasoActualRech);
          await actualizarPaso(documento.pasoId + 1, this.pasoSiguienteRech);
        }

        this.exito = true;
        this.editable = false;
      } catch (e) {
        console.error('Error al enviar a la API:', e);
        this.error = 'Error al enviar la información. Intente nuevamente.';
      } finally {
        this.loading = false;
      }
    },

    volverADoc() {
      this.$router.push({ name: 'Procesos' });
    }
  }
};
</script>
