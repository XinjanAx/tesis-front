<template>
  <section class="mb-10">
    <h2 class="text-2xl font-semibold mb-6">Anexos</h2>

    <!-- Instrucciones -->
    <div class="mb-8">
      <InstruccionesAnexos />
    </div>

    <!-- Lista de anexos -->
    <div v-for="anexo in anexos" :key="anexo.id" class="mb-8">
      <h3 class="text-lg font-medium mb-2">{{ anexo.title }}</h3>

      <!-- Campo y botón Enviar por anexo -->
      <div v-if="anexo.status === 'idle' || anexo.status === 'error'">
        <label :for="'url-' + anexo.id" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
          Ingresa el enlace completo y preciso. Comprueba permisos antes de enviar.
        </label>
        <input
          v-model="anexo.url"
          type="url"
          :id="'url-' + anexo.id"
          class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg
                 focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5
                 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
          placeholder="https://drive.google.com/... o https://onedrive.live.com/... o https://<subdominio>.sharepoint.com/..."
        />
        <p v-if="anexo.status === 'error'" class="mt-1 text-red-500 text-sm">
          {{ anexo.error }}
        </p>
        <button
          :disabled="anexo.status === 'pending'"
          @click="confirmarPermisos(anexo)"
          class="mt-4 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded
                 focus:outline-none focus:shadow-outline dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800"
        >
          {{ anexo.status === 'pending' ? 'Enviando…' : 'Enviar' }}
        </button>
      </div>

      <!-- Mensaje éxito -->
      <div v-else-if="anexo.status === 'success'" class="mt-2 p-3 bg-green-100 rounded-lg dark:bg-green-800 dark:text-green-200">
        ✔️ Enlace enviado correctamente.
      </div>
    </div>

    <!-- Botón Volver con advertencia -->
    <div class="mt-6">
      <button
        @click="confirmarSalida"
        class="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded
               focus:outline-none focus:shadow-outline dark:bg-gray-600 dark:hover:bg-gray-800"
      >
        Volver
      </button>
    </div>

    <!-- Modal confirmación envío -->
    <div v-if="mostrarConfirmacion" class="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center">
      <div class="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-md w-full shadow-xl">
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Confirmación de permisos</h3>
        <p class="text-sm text-gray-700 dark:text-gray-300 mb-4">
          Asegúrate de que el documento tenga permisos de visualización otorgados a
          <strong>fing.consejo.posgrado@uce.edu.ec</strong>. De lo contrario no podrá revisarse.
        </p>
        <div class="flex justify-end space-x-2">
          <button @click="cancelarEnvio" class="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded dark:bg-gray-700 dark:text-white">
            Cancelar
          </button>
          <button @click="enviarUrl" class="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
            Confirmar y Enviar
          </button>
        </div>
      </div>
    </div>

    <!-- Modal de advertencia al salir -->
    <div v-if="mostrarAdvertenciaSalida" class="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center">
      <div class="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-lg w-full shadow-xl">
        <h3 class="text-lg font-semibold text-black dark:text-red-400 mb-4">
          ¿Está seguro de salir?
        </h3>
        <p class="text-sm text-gray-700 dark:text-gray-300 mb-4">
          Si sale de esta página:
          <ul class="list-disc list-inside mt-2">
            <li>Los archivos ya subidos <strong>no se mostrarán</strong> nuevamente.</li>
            <li>Si vuelve a subir el mismo anexo, <strong>se actualizará</strong> el anterior.</li>
            <li>Use esta opción solo si está seguro de continuar.</li>
          </ul>
        </p>
        <div class="flex justify-end space-x-2">
          <button @click="cancelarSalida" class="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded dark:bg-gray-700 dark:text-white">
            Cancelar
          </button>
          <button @click="salirSinGuardar" class="bg-blue-500 hover:bg-red-900 text-white font-bold py-2 px-4 rounded">
            Sí, salir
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
import InstruccionesAnexos from '@/modules/disenio/components/InstruccionesAnexos.vue';

export default {
  name: 'DocCES',
  components: { InstruccionesAnexos },
  data() {
    return {
      anexos: [
        { id: '4-1-pertinencia', title: 'Anexo 4.1 Análisis de pertinencia', url: '', status: 'idle', error: '' },
        { id: '4-1-encuesta', title: 'Anexo 4.1 Encuesta Estudio de demanda y empleabilidad', url: '', status: 'idle', error: '' },
        { id: '5-3-malla', title: 'Anexo 5.3 Malla curricular', url: '', status: 'idle', error: '' },
        { id: '7-2-info', title: 'Anexo 7.2 Información financiera', url: '', status: 'idle', error: '' },
        { id: '7-2-tecnico', title: 'Anexo 7.2 Estudio técnico de aranceles', url: '', status: 'idle', error: '' },
        { id: '8-1-perfiles', title: 'Anexo 8.1 Justificación de los perfiles propuestos', url: '', status: 'idle', error: '' },
      ],
      currentAnexo: null,
      mostrarConfirmacion: false,
      mostrarAdvertenciaSalida: false,
    };
  },
  methods: {
    esUrlValida(url) {
      const regexDrive = /^(https?:\/\/)?(www\.)?(drive\.google\.com|docs\.google\.com)\/.+/;
      const regexOneDrive = /^(https?:\/\/)?(www\.)?(onedrive\.live|1drv\.ms|.*\.sharepoint\.com)\/.+/;
      return regexDrive.test(url) || regexOneDrive.test(url);

      //   https://uceedu.sharepoint.com/:b:/r/sites/E.P.WebP5/Student%20Work/
      //   https://1drv.ms/b/c/c1067074d53a3895/EcDiBkV-Q01CvroBSy1Nr1cBYnh2Td-rQHvDeUAxBt0_hg?e=jUSEEB
      //   https://drive.google.com/file/d/1zQ3jMZn1yGLsDIx7y1_GePJPmstVrxn3
      //   https://docs.google.com/forms/d/e/1FAIpQLSeLsSoRQ5s25htkLf8MoAA
    },

    confirmarPermisos(anexo) {
      anexo.error = '';
      if (!anexo.url || !this.esUrlValida(anexo.url)) {
        anexo.status = 'error';
        anexo.error = 'Ingrese un enlace válido de Google Drive, OneDrive o SharePoint.';
        return;
      }
      this.currentAnexo = anexo;
      this.mostrarConfirmacion = true;
    },

    cancelarEnvio() {
      this.mostrarConfirmacion = false;
      if (this.currentAnexo?.status === 'pending') {
        this.currentAnexo.status = 'idle';
      }
      this.currentAnexo = null;
    },

    async enviarUrl() {
      this.mostrarConfirmacion = false;
      const a = this.currentAnexo;
      a.status = 'pending';
      a.error = '';

      try {
        const pasoStore = usePasoProcesoStore();
        const disenio = await obtenerProcesoDisenio(pasoStore.getProcesoId());
        const documento = {
          pasoId: pasoStore.getPasoId(),
          procesoId: pasoStore.getProcesoId(),
          url: a.url,
          nombre: a.title,
          aprobado: true,
          observacion: '',
          code: disenio.code,
        };
        const existe = await exiteUrlDocumento(documento.pasoId, documento.nombre);
        existe ? await actualizarUrlDocumentoPaso(documento) : await insertarCarpetaDocumento(documento);
        a.status = 'success';
      } catch (e) {
        console.error(e);
        a.status = 'error';
        a.error = 'Error al enviar la URL. Intente nuevamente.';
      } finally {
        this.currentAnexo = null;
      }
    },

    // Nueva lógica de salida con advertencia
    confirmarSalida() {
      this.mostrarAdvertenciaSalida = true;
    },
    cancelarSalida() {
      this.mostrarAdvertenciaSalida = false;
    },
    salirSinGuardar() {
      this.mostrarAdvertenciaSalida = false;
      this.$router.push({ name: 'documentacion' });
    }
  },
};
</script>
