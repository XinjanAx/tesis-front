<template>
  <section class="mb-10">
     <!-- Encabezado -->
      <h1 class="text-4xl font-bold text-center mb-4">Proceso de Disenio</h1>

      <div class="overflow-hidden relative mb-8">
        <BarraProgreso :currentStep="1" class="w-full" />
      </div>

            <!-- Sección de información principal -->
      <div class="mb-8">
        <h2 class="text-2xl font-medium mb-4">Paso 1. {{ datosVistaPropuesta.nombrePaso }}
          <!-- <BotonRecargarDatos @click="recargarDatos" /> -->
        </h2>

        <p class="text-gray-900 dark:text-white">Responsable: {{ datosVistaPropuesta.responsable }}</p>
        <p class="text-gray-900 dark:text-white">Fecha inicial etapa: {{ new
          Date(datosVistaPropuesta.fechaInicio).toLocaleDateString() }}</p>
      </div>

    <!-- Enlace fomulario -->
    <div class="mb-6">
      <label class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Formulario:</label>
      <span
        class="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 text-sm cursor-pointer underline break-words"
        @click="abrirUrl"
      >
        • FormularioCES.doc
      </span>
    </div>
    <div class="mb-6">
      <label class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Formulario:</label>
      <span
        class="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 text-sm cursor-pointer underline break-words"
        @click="abrirUrl"
      >
        • AnexoPeritaje.doc
      </span>
    </div>
    <div class="mb-6">
      <label class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Formulario:</label>
      <span
        class="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 text-sm cursor-pointer underline break-words"
        @click="abrirUrl"
      >
        • AnexoConvenios.doc
      </span>
    </div>
    <div class="mb-6">
      <label class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Formulario:</label>
      <span
        class="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 text-sm cursor-pointer underline break-words"
        @click="abrirUrl"
      >
        • AnexoFondoBiblio.doc
      </span>
    </div>

    
    <div class="mb-8">
      <InstruccionesGenerales />
    </div>

    <!-- Formulario de edición -->
    <div v-if="editable">
      <label for="formulario-url" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
        Ingrese el enlace del formulario completado en su totalidad y de forma precisa. Asegúrese de que el contenido sea correcto antes de enviarlo.
      </label>
      <input
        v-model="url"
        type="url"
        id="formulario-url"
        class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
        placeholder="https://drive.google.com/... o https://onedrive.live.com/..."
      />

      <p v-if="error" class="mt-1 text-red-500 text-sm">{{ error }}</p>

      <button
        :disabled="loading"
        @click="confirmarPermisos"
        class="mt-4 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800"
      >
        {{ loading ? 'Enviando…' : 'Enviar' }}
      </button>
    </div>

    <!-- Mensaje de éxito + botón Volver -->
    <div v-if="exito" class="mt-6 p-4 bg-green-100 rounded-lg dark:bg-green-800">
      <p class="text-green-700 dark:text-green-200 mb-4">
        ✔️ El enlace ha sido enviado correctamente.
      </p>
      <button
        @click="volverADoc"
        class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800"
      >
        Volver
      </button>
    </div>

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



  </section>
</template>

<script>
import BarraProgreso from '@/modules/disenio/components/BarraProgreso.vue';
import { usePasoProcesoStore } from '@/stores/pasoStore';
import InstruccionesGenerales from '@/modules/disenio/components/InstruccionesGenerales.vue';
import {insertarCarpetaDocumento,actualizarUrlDocumentoPaso,exiteUrlDocumento} from '@/modules/procesos/helpers/carpetaDocumentoCliente';
import { obtenerProcesoDisenio } from '@/modules/disenio/helpers/DisenioCliente';
import BotonRecargarDatos from '@/modules/procesos/components/BotonRecargarDatos.vue';
import { useAuthStore } from "@/stores/authStore";
import { validarStoreNoNull } from '@/utils/dataValidationUtils';

export default {
  components:{
    BarraProgreso,
    BotonRecargarDatos,
    InstruccionesGenerales,
  },
    data() {
    return {
      url: '',
      editable: true,
      loading: false,
      exito: false,
      name: '',
      error: '',
      mostrarConfirmacion: false,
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
      showEsResponsablePaso: false,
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
    };
    
  },

  mounted() {
    const pasoStore = usePasoProcesoStore();
    console.log('sdcsdcsdc----------------paso estore'+pasoStore.getFechaInicio());
    
    this.esResponsablePaso(pasoStore.getResponsableIdPaso());

    if (this.validarStoreNoNull(pasoStore.getResponsableIdPaso(), pasoStore.getPasoId())) {
         console.log('es null? = '+this.validarStoreNoNull(pasoStore.getResponsableIdPaso(), pasoStore.getPasoId()));
         
      //this.inicializarDatosTabla();

    }
    this.pasoActual.fechaInicio = pasoStore.getFechaInicio();
    this.datosVistaPropuesta.fechaInicio = this.pasoActual.fechaInicio;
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
    abrirUrl() {
      window.open(
        'https://docs.google.com/document/d/1VoIrYrs_s8MJAHct0ZUaBLCYu7_dAYQt/edit?usp=drive_link&ouid=115236515196568821773&rtpof=true&sd=true',
        '_blank'
      );
    },
    esUrlValida(url) {
      const regexDrive = /^(https?:\/\/)?(www\.)?(drive\.google\.com|docs\.google\.com)\/.+/;
      const regexOneDrive = /^(https?:\/\/)?(www\.)?(onedrive\.live|1drv\.ms|.*\.sharepoint\.com)\/.+/;
      return regexDrive.test(url) || regexOneDrive.test(url);
    },

    confirmarPermisos() {
      this.error = '';
      if (!this.url || !this.esUrlValida(this.url)) {
        this.error = 'Ingrese un enlace válido de Google Drive o OneDrive.';
        return;
      }
      this.mostrarConfirmacion = true;
    },
    cancelarEnvio() {
      this.mostrarConfirmacion = false;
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
    volverADoc() {
      this.$router.push({ name: 'documentacion' });
    }
  }
};
</script>
