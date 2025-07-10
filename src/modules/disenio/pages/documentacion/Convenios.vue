<template>
  <section class="mb-10">
    <h2 class="text-2xl font-semibold mb-6">Convenios</h2>

    <!-- Enlace actual -->
    <div class="mb-6">
      <label class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Formulario:</label>
      <span
        class="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 text-sm cursor-pointer underline break-words"
        @click="abrirUrl"
      >
        • FormularioConvenios.doc
      </span>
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
    <!-- Mensaje de error + botón Volver -->
<div v-if="mostrarError" class="mt-6 p-4 bg-red-100 rounded-lg dark:bg-red-800">
  <p class="text-red-700 dark:text-red-200 mb-4">
    ❌ Ocurrió un error al enviar el enlace. Por favor, verifique los datos e intente nuevamente.
  </p>
  <button
    @click="cancelarEnvio"
    class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800"
  >
    Volver
  </button>
</div>


    <!-- Modal de confirmación -->
    <div
      v-if="mostrarConfirmacion"
      class="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center"
    >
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
import { usePasoProcesoStore } from '@/stores/pasoStore';
import {
  insertarCarpetaDocumento,
  actualizarUrlDocumentoPaso,
  exiteUrlDocumento
} from '@/modules/procesos/helpers/carpetaDocumentoCliente';
import { obtenerProcesoDisenio } from '@/modules/disenio/helpers/DisenioCliente';

export default {
  name: 'DocCES',
  data() {
    return {
      url: '',
      editable: true,
      loading: false,
      exito: false,
      error: '',
      mostrarConfirmacion: false,
      mostrarError: false,
    };
  },
  methods: {
    abrirUrl() {
      window.open(
        'https://docs.google.com/document/d/1S41jCsqlOpi6Wt9696fMJehHJMFpYsv7/edit?usp=drive_link&ouid=115236515196568821773&rtpof=true&sd=true',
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
        const pasoStore = usePasoProcesoStore();
        const disenio = await obtenerProcesoDisenio(pasoStore.getProcesoId());

        const documento = {
          pasoId: pasoStore.getPasoId(),
          procesoId: pasoStore.getProcesoId(),
          url: this.url,
          nombre: 'Anexo 2.5 Convenios',
          aprobado: true,
          observacion: '',
          code: disenio.code,
        };
        const existe = await exiteUrlDocumento(documento.pasoId,documento.nombre);

        if (existe) {
          await actualizarUrlDocumentoPaso(documento);
        } else {
          await insertarCarpetaDocumento(documento);
          console.log(documento.codigo_id);
          
        }

        this.exito = true;
        this.editable = false;
      } catch (e) {
        console.error('Error al enviar a la API:', e);
        this.error = 'Error al enviar la URL. Intente nuevamente.';

        console.error('Error al enviar a la API:', e);
        this.mostrarError = true;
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