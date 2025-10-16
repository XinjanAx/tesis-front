<template>
  <section class="mb-10">
    <!-- Carpeta de documentos -->
    <div class="mb-6">
      <h1 class="mb-2 text-gray-900 dark:text-white">Documentación del Proponente:</h1>
      <span
        class="font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 text-sm cursor-pointer break-words"
        @click="abrirUrl(carptaDocumentoURL)">
        • Carpeta de Documentos
      </span>
    </div>

    <!-- Observaciones -->
    <div class="mb-8">
      <label for="observaciones" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
        Ingrese las observaciones pertinentes respecto al desarrollo de la asesoría (máximo 1000 caracteres).
      </label>
      <textarea
        v-model="observacionPag"
        id="observaciones"
        rows="3"
        maxlength="1000"
        class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
        placeholder="Escriba aquí sus observaciones...">
      </textarea>
      <!-- Mensaje de error -->
      <p v-if="error" class="text-red-600 dark:text-red-400 mt-2">{{ error }}</p>
    </div>

    <!-- Mensaje de éxito -->
    <div v-if="exito" class="mt-6 p-4 bg-green-100 rounded-lg dark:bg-green-800">
      <p class="text-green-700 dark:text-green-200 mb-4">✔️ El procedimiento continúa correctamente.</p>
      <button
        @click="volverADoc"
        class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded dark:bg-primary-600 dark:hover:bg-primary-700">
        Volver
      </button>
    </div>

    <!-- Botón de envío -->
    <button
      v-if="vistaBtn"
      :disabled="loading"
      @click="enviarUrl"
      class="mt-4 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded dark:bg-primary-600 dark:hover:bg-primary-700">
      {{ loading ? 'Enviando…' : 'Continuar' }}
    </button>
  </section>
</template>

<script>
import { usePasoProcesoStore } from '@/stores/pasoStore';
import { obtenerUrlDocumentoPaso } from '@/modules/procesos/helpers/carpetaDocumentoCliente';
import { actualizarPaso } from '@/modules/procesos/helpers/pasosProcesoCliente';
import BarraProgreso from '@/modules/disenio/components/BarraProgreso.vue';

const pasoStore = usePasoProcesoStore();

export default {
  components: {
    BarraProgreso,
  },
  data() {
    return {
      observacionPag: '',
      carptaDocumentoURL: '',
      exito: false,
      vistaBtn: true,
      loading: false,
      error: '',
    };
  },
  async mounted() {
    let doc = await obtenerUrlDocumentoPaso(pasoStore.getPasoId() - 1);
    if (!doc) {
      doc = await obtenerUrlDocumentoPaso(pasoStore.getPasoId() - 2);
    }
    this.carptaDocumentoURL = doc?.url || '';
  },
  methods: {
    abrirUrl(link) {
      if (link) {
        window.open(link, '_blank');
      }
    },
    async enviarUrl() {
      this.loading = true;
      this.vistaBtn = false;
      this.error = ''; // Limpiar errores anteriores

      try {
        if (!this.observacionPag.trim()) {
          this.error = 'Debe ingresar una observación antes de continuar.';
          this.loading = false;
          this.vistaBtn = true;
          return;
        }

        if (this.observacionPag.length > 1000) {
          this.error = 'La observación no puede superar los 1000 caracteres.';
          this.loading = false;
          this.vistaBtn = true;
          return;
        }

        const pasoActual = {
          estado: 'FINALIZADO',
          descripcionEstado: 'Completado',
          observacion: this.observacionPag,
        };
        const pasoSiguiente = {
          estado: 'EN_CURSO',
          descripcionEstado: 'En curso',
        };

        await actualizarPaso(pasoStore.getPasoId(), pasoActual);
        await actualizarPaso(pasoStore.getPasoId() + 1, pasoSiguiente);

        this.exito = true;
      } catch (e) {
        console.error('Error al enviar la información:', e);
        this.error = 'Ocurrió un error al guardar la observación. Intente nuevamente.';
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
