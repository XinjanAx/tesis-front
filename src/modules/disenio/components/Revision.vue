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

    <div class="mb-8" v-if="aprobado === false">
      <label class="block mb-6 text-sm font-medium text-gray-900 dark:text-white">
        Escriba las observaciones correspondientes a los documentos (máximo 1000 caracteres)
      </label>
      <label for="observaciones" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
        Observaciones
      </label>
      <textarea
        v-model="observacionPag"
        id="observaciones"
        rows="3"
        class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
        placeholder="Ingrese las observaciones"
      ></textarea>
    </div>

    <div v-if="aprobado === false">
      <label for="formulario-url" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
        Ingrese el enlace de la corrección de la documentación. Asegúrese de que el contenido esté completo antes de enviarlo.
      </label>
      <input
        v-model="url"
        type="url"
        id="formulario-url"
        class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
        placeholder="https://drive.google.com/... o https://onedrive.live.com/..."
      />
      <p v-if="error" class="mt-1 text-red-500 text-sm">{{ error }}</p>
    </div>

    <!-- Mensaje de éxito + botón Volver -->
    <div v-if="exito" class="mt-6 p-4 bg-green-100 rounded-lg dark:bg-green-800">
      <p class="text-green-700 dark:text-green-200 mb-4">✔️ El enlace ha sido enviado correctamente.</p>
    </div>
    <div v-if="exito" class="mt-6 p-4">
      <button
        @click="volverADoc"
        class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800">
        Procesos
      </button>
    </div>
          

    <!-- Modal de confirmación -->
    <div
      v-if="mostrarConfirmacion"
      class="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center"
    >
      <div class="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-md w-full shadow-xl">
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Confirmación</h3>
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

    <button
      v-if="vistaBtn"
      :disabled="loading"
      @click="validarAprobacion(aprobado)"
      class="mt-4 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800"
    >
      {{ loading ? 'Enviando…' : 'Enviar' }}
    </button>
  </section>
</template>

<script>
import BarraProgreso from '@/modules/disenio/components/BarraProgreso.vue';
import InstruccionesGenerales from '@/modules/disenio/components/InstruccionesGenerales.vue';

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

const pasoStore = usePasoProcesoStore();
const procesoStore = useProcesoStore();
const disenio = await obtenerProcesoDisenio(pasoStore.getProcesoId());

export default {
  components: {
    BarraProgreso,
    InstruccionesGenerales
  },
  data() {
    return {
      url: '',
      editable: true,
      loading: false,
      exito: false,
      error: '',
      mostrarConfirmacion: false,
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

    let Doc = await obtenerUrlDocumentoPaso(pasoStore.getPasoId() - 1);
    if (!Doc) {
      Doc = await obtenerUrlDocumentoPaso(pasoStore.getPasoId() - 2);
    }
    this.carptaDocumentoURL = Doc?.url || '';
  },
  computed: {
    authStore() {
      return useAuthStore();
    },
    isRevisionPrograma() {
      return this.$route?.name === 'RevisionDocumentacion'; // Ajusta si cambiaste el name en el router
    }
  },
  methods: {
    validarAprobacion(aprb) {
      this.error = '';

      if (aprb === null) {
        this.error = 'Por favor, seleccione una opción para aprobar o rechazar la documentación.';
        return;
      }

      if (aprb === false) {
        if ((this.observacionPag || '').length > 1000) {
          this.error = 'La observación no puede superar los 1000 caracteres.';
          return;
        }
        if (!this.esUrlValida(this.url)) {
          this.error = 'Por favor, ingrese un enlace válido de Drive o OneDrive.';
          return;
        }
        this.enviarUrl();
      } else {
        this.mostrarConfirmacion = true;
      }
    },

    abrirUrl(link) {
      if (link) window.open(link, '_blank');
    },

    esUrlValida(link) {
      const regexDrive = /^(https?:\/\/)?(www\.)?(drive\.google\.com|docs\.google\.com)\/.+/;
      const regexOneDrive = /^(https?:\/\/)?(www\.)?(onedrive\.live|1drv\.ms|.*\.sharepoint\.com)\/.+/;
      return regexDrive.test(link) || regexOneDrive.test(link);
    },

    cancelarEnvio() {
      this.mostrarConfirmacion = false;
    },

    async enviarUrl() {
      this.mostrarConfirmacion = false;
      this.loading = true;
      this.vistaBtn = false;
      this.error = '';

      try {
        const documento = {
          pasoId: pasoStore.getPasoId(),
          procesoId: pasoStore.getProcesoId(),
          url: this.url,
          nombre: 'documentación',
          aprobado: this.aprobado,
          code: disenio.code
        };

        const existe = await exiteUrlDocumento(documento.pasoId, documento.nombre);

        if (this.aprobado) {
          // APROBADO
          documento.url = this.carptaDocumentoURL;
          if (existe) await actualizarUrlDocumentoPaso(documento);
          else await insertarCarpetaDocumento(documento);

          this.pasoActualApr.observacion = this.observacionPag || '';
          await actualizarPaso(documento.pasoId, this.pasoActualApr);

          // Salto condicional: 3 si es "Revisión del programa", 2 en el resto
          const offsetAprobado = this.isRevisionPrograma ? 3 : 2;
          await actualizarPaso(documento.pasoId + offsetAprobado, this.pasoSiguienteApr);
        } else {
          // RECHAZADO
          if (existe) await actualizarUrlDocumentoPaso(documento);
          else await insertarCarpetaDocumento(documento);

          this.pasoSiguienteRech.idResponsable = procesoStore.getRequirienteId();
          this.pasoActualRech.observacion = this.observacionPag || '';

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
