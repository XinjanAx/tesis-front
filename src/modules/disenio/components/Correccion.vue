<template>
  <section class="mb-10 text-gray-900 dark:text-white">
    <div class="mb-4">
      <span class="block mb-2 text-red-600 font-semibold dark:text-red-400">
        La propuesta ha sido rechazada en esta etapa del proceso. Revise las observaciones a continuación.
      </span>

      <p class="mb-2">Observaciones:</p>
      <div
        class="mb-6 bg-gray-50 border border-gray-300 text-sm rounded-lg block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600"
      >
        <p>{{ datosVista.observacion }}</p>
      </div>

      <!-- Mostrar solo si hay una URL válida -->
      <div v-if="carptaDocumentoURL && esUrlValida(carptaDocumentoURL)">
        <p class="block font-light">Carpeta de la documentación revisada:</p>
        <span
          class="mb-6 font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 text-sm cursor-pointer break-words"
          @click="abrirUrl(carptaDocumentoURL)"
        >
          • Documentos revisados
        </span>
      </div>
    </div>

    <descargar-guias :n="1" />

    <!-- Sección editable -->
    <div v-if="editable">
      <div class="mb-6">
        <InstruccionesGenerales />
      </div>

      <label
        for="formulario-url"
        class="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
      >
        Ingrese el enlace de la documentación completado en su totalidad y de forma precisa.  
        Asegúrese de que el contenido sea correcto antes de enviarlo.
      </label>

      <input
        v-model="url"
        type="url"
        id="formulario-url"
        class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
        placeholder="https://ejemplo.com/...."
      />

      <p v-if="error" class="mt-1 text-red-500 text-sm">{{ error }}</p>

      <button
        :disabled="loading"
        @click="abrirConfirmacion"
        class="mt-4 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800"
      >
        {{ loading ? 'Enviando…' : 'Enviar' }}
      </button>
    </div>

    <!-- Vista solo lectura -->
    <div v-else-if="tieneRolSecretariaODirector">
      <div class="mb-8 p-4 bg-blue-100 rounded-lg dark:bg-blue-900">
        <h3 class="text-lg font-semibold text-blue-800 dark:text-white mb-2">
          Documentación enviada por el responsable
        </h3>
        <p class="text-sm text-gray-700 dark:text-gray-300">
          Esta sección muestra un resumen del estado actual de la documentación ingresada por el proponente.  
          Puede revisar la información pero no realizar modificaciones.
        </p>
        <p class="mt-4 text-sm dark:text-white">
          <strong>Enlace registrado:</strong><br />
          <a
            :href="url"
            target="_blank"
            class="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
          >
            {{ url }}
          </a>
        </p>
      </div>
    </div>

    <!-- Modal de confirmación -->
    <div
      v-if="mostrarConfirmacion"
      class="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center"
    >
      <div class="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-md w-full shadow-xl">
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Confirmación de envío de corrección
        </h3>
        <p class="text-sm text-gray-700 dark:text-gray-300 mb-4">
          Antes de enviar la corrección, confirme que ha revisado detalladamente la documentación y que esta es
          <strong>completa, correcta y precisa</strong> y <strong>cumple con todas las observaciones indicadas</strong>.
        </p>

        <div class="flex justify-end space-x-2">
          <button
            @click="cancelarEnvio"
            class="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded dark:bg-gray-700 dark:text-white"
          >
            Cancelar
          </button>
          <button
            @click="confirmarEnvio"
            class="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          >
            Confirmar y Enviar
          </button>
        </div>
      </div>
    </div>

    <!-- Mensaje de éxito -->
    <div v-if="exito" class="mt-6 p-4 bg-green-100 rounded-lg dark:bg-green-800">
      <p class="text-green-700 dark:text-green-200 mb-4">
        ✔️ El enlace ha sido enviado correctamente.
      </p>

    </div>
    <div v-if="exito" class="mt-6 p-4">
      <button
        @click="volverADoc"
        class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800">
        Ir a Procesos
      </button>
    </div>
  </section>
</template>

<script>
import BarraProgreso from '@/modules/disenio/components/BarraProgreso.vue';
import { usePasoProcesoStore } from '@/stores/pasoStore';
import InstruccionesGenerales from '@/modules/disenio/components/InstruccionesGenerales.vue';
import DescargarFormularios from '@/modules/disenio/components/DescargarForm.vue';
import {
  insertarCarpetaDocumento,
  actualizarUrlDocumentoPaso,
  obtenerUrlDocumentoPaso,
  exiteUrlDocumento
} from '@/modules/procesos/helpers/carpetaDocumentoCliente';
import { obtenerProcesoDisenio } from '@/modules/disenio/helpers/DisenioCliente';
import { useAuthStore } from '@/stores/authStore';
import { actualizarPaso, buscarPaso } from '@/modules/procesos/helpers/pasosProcesoCliente';
import DescargarGuias from './DescargarGuias.vue';

const pasoStore = usePasoProcesoStore();
const ProsesoStore = await obtenerProcesoDisenio(pasoStore.getProcesoId());
const DocStore = await obtenerUrlDocumentoPaso(pasoStore.getPasoId() - 1);
const pasoAnteriorStore = await buscarPaso(pasoStore.getPasoId() - 1);
const pasoInicialStore = await buscarPaso(pasoStore.getPasoId() - 2);

export default {
  components: {
    BarraProgreso,
    InstruccionesGenerales,
    DescargarFormularios,
    DescargarGuias,
  },
  data() {
    return {
      n: 2,
      url: '',
      editable: true,
      loading: false,
      exito: false,
      error: '',
      mostrarConfirmacion: false,
      carptaDocumentoURL: '',
      datosVista: {
        responsable: '',
        observacion: '',
        nombrePaso: 'Corrección de la documentación',
        persona: '',
        descripcionEstado: '',
        fechaInicio: null,
        code: '',
      },
      pasoActual: {
        estado: 'FINALIZADO',
        descripcionEstado: 'Completado',
        observacion: '',
      },
      pasoSiguiente: {
        estado: 'EN_CURSO',
        descripcionEstado: 'En curso',
      },
    };
  },
  mounted() {
    this.datosVista.responsable =
      pasoStore.paso.rol.charAt(0).toUpperCase() + pasoStore.paso.rol.slice(1);
    this.datosVista.fechaInicio = pasoStore.paso.fechaInicio;
    this.datosVista.persona =
      pasoStore.getNombreResponsable().charAt(0).toUpperCase() +
      pasoStore.getNombreResponsable().slice(1) +
      ' ' +
      pasoStore.getApellidoResponsable().charAt(0).toUpperCase() +
      pasoStore.getApellidoResponsable().slice(1);
    const estadoPaso = pasoStore.paso.descripcionEstado || pasoStore.paso.estado;
    if (estadoPaso === 'Completado' || estadoPaso === 'FINALIZADO') {
      this.$router.push({ name: 'Procesos' });
      return;
    }
    this.datosVista.code = ProsesoStore.code;
    this.carptaDocumentoURL = DocStore?.url || '';
    this.datosVista.observacion = pasoAnteriorStore?.observacion || '';
  },
  computed: {
    authStore() {
      return useAuthStore();
    },
  },
  methods: {
    abrirUrl(link) {
      if (link && this.esUrlValida(link)) {
        window.open(link, '_blank');
      }
    },
    esUrlValida(link) {
      const regexUrlGeneral =
        /^(https?:\/\/)([\w-]+(\.[\w-]+)+)([\/?].*)?$/i;
      return regexUrlGeneral.test(link);
    },
    abrirConfirmacion() {
      this.error = '';
      if (!this.url || !this.esUrlValida(this.url)) {
        this.error = 'Ingrese un enlace válido.';
        return;
      }
      this.mostrarConfirmacion = true;
    },
    cancelarEnvio() {
      this.mostrarConfirmacion = false;
    },
    confirmarEnvio() {
      this.mostrarConfirmacion = false;
      this.enviarUrl();
    },
    async enviarUrl() {
      this.loading = true;
      this.error = '';
      try {
        const documento = {
          pasoId: pasoInicialStore.id,
          procesoId: pasoStore.getProcesoId(),
          url: this.url,
          nombre: 'documentación',
          aprobado: true,
          observacion: '',
          code: ProsesoStore.code,
        };
        const existe = await exiteUrlDocumento(documento.pasoId, documento.nombre);
        if (existe) {
          await actualizarUrlDocumentoPaso(documento);
        } else {
          await insertarCarpetaDocumento(documento);
        }
        await actualizarPaso(pasoStore.getPasoId(), this.pasoActual);
        await actualizarPaso(pasoStore.getPasoId() - 1, this.pasoSiguiente);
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
      this.$router.push({ name: 'Procesos' });
    },
  },
};
</script>
