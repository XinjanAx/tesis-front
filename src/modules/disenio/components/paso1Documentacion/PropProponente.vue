<template>
  <section class="mb-10">
    
     
      <div class="mb-8">
        <DescargarFormularios/>
      </div>

      <!-- Formulario editable para el responsable -->
      <div v-if="editable">
        <div class="flex flex-col md:flex-row gap-12 md:gap-20">
          <div class="mb-6 w-full md:w-1/2">
            <h3 class="mb-2 font-semibold text-sm text-gray-900 dark:text-white">Verifique que los siguientes archivos estén en la carpeta compartida:</h3>
            <ul class="space-y-2">
              <li v-for="(item, index) in requisitos" :key="index">
                <label class="flex items-center space-x-2 text-sm text-gray-700 dark:text-gray-300">
                  <input type="checkbox" v-model="item.checked" class="accent-blue-500">
                  <span>{{ item.nombre }}</span>
                </label>
              </li>
            </ul>
          </div>

          <div class="mb-4 w-full md:w-1/2">
            <span>NOTA:</span>
            <p>Por favor, adjunte todos los documentos que considere relevantes.</p>
          </div>
        </div>



      <div class="mb-8">
        <InstruccionesGenerales />
      </div>



        <label for="formulario-url" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
          Ingrese el enlace de la documentacion completado en su totalidad y de forma precisa. Asegúrese de que el contenido sea correcto antes de enviarlo.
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

      <!-- Vista de solo lectura para secretaria o director -->
      <div v-else-if="tieneRolSecretariaODirector">
        <div class="mb-8 p-4 bg-blue-100 rounded-lg dark:bg-blue-900">
          <h3 class="text-lg font-semibold text-blue-800 dark:text-white mb-2">Documentación enviada por el responsable</h3>
          <p class="text-sm text-gray-700 dark:text-gray-300">
            Esta sección muestra un resumen del estado actual de la documentación ingresada por el proponente. Puede revisar la información pero no realizar modificaciones.
          </p>
          <p class="mt-4 text-sm dark:text-white">
            <strong>Enlace registrado:</strong><br>
            <a :href="url" target="_blank" class="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300">
              {{ url }}
            </a>
          </p>
        </div>
      </div>

      <!-- Mensaje de éxito + botón Volver -->
      <div v-if="exito" class="mt-6 p-4 bg-green-100 rounded-lg dark:bg-green-800">
        <p class="text-green-700 dark:text-green-200 mb-4">✔️ El enlace ha sido enviado correctamente.</p>
        <button
          @click="volverADoc"
          class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800"
        >
          Volver
        </button>
      </div>

      <!-- Modal de confirmación -->
      <div v-if="mostrarConfirmacion" class="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center">
        <div class="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-md w-full shadow-xl">
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Confirmación de permisos</h3>
          <p class="text-sm text-gray-700 dark:text-gray-300 mb-4">
            Antes de continuar, asegúrese de que el documento compartido en <strong>Google Drive</strong> o <strong>OneDrive</strong> tenga permisos de visualización otorgados al correo
            <strong>fing.consejo.posgrado@uce.edu.ec</strong>.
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





  </section>
</template>

<script>
import BarraProgreso from '@/modules/disenio/components/BarraProgreso.vue';
import { usePasoProcesoStore } from '@/stores/pasoStore';
import InstruccionesGenerales from '@/modules/disenio/components/InstruccionesGenerales.vue';
import DescargarFormularios from '@/modules/disenio/components/DescargarForm.vue';
import { insertarCarpetaDocumento, actualizarUrlDocumentoPaso, exiteUrlDocumento } from '@/modules/procesos/helpers/carpetaDocumentoCliente';
import { obtenerProcesoDisenio } from '@/modules/disenio/helpers/DisenioCliente';
import { useAuthStore } from "@/stores/authStore";
import { actualizarPaso } from '@/modules/procesos/helpers/pasosProcesoCliente';

const pasoStore = usePasoProcesoStore();
const disenio = await obtenerProcesoDisenio(pasoStore.getProcesoId());

export default {
  components: {
    BarraProgreso,
    InstruccionesGenerales,
    DescargarFormularios,
  },
  data() {
    return {
      n: 1,
      url: '',
      editable: true,
      loading: false,
      exito: false,
      error: '',
      mostrarConfirmacion: false,
      datosVistaPropuesta: {
        responsable: '',
        observacion: '',
        nombrePaso: 'Registro de documentación',
        persona: '',
        descripcionEstado: '',
        fechaInicio: null,
        code:'',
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
      requisitos: [
        { nombre: 'Propuesta de una maestría', checked: false },
        { nombre: 'Anexo 2.5 Convenios', checked: false },
        { nombre: 'Anexo 4.1 Análisis de pertinencia', checked: false },
        { nombre: 'Anexo 4.1 Encuesta Estudio de demanda y empleabilidad', checked: false },
        { nombre: 'Anexo 5.3 Malla curricular', checked: false },
        { nombre: 'Anexo 6.1 Laboratorios y/o talleres', checked: false },
        { nombre: 'Anexo 6.2 Fondo bibliográfico', checked: false },
        { nombre: 'Anexo 7.2 Información financiera/justificación', checked: false },
        { nombre: 'Anexo 7.2 Estudio técnico para la fijación de aranceles', checked: false },
        { nombre: 'Anexo 8.1 Justificación de los perfiles propuestos', checked: false },
        { nombre: 'Anexo 9 Peritaje académico', checked: false },
      ],
    };
  },
  mounted() {
    this.datosVistaPropuesta.responsable = pasoStore.paso.rol.charAt(0).toUpperCase() + pasoStore.paso.rol.slice(1);
    this.datosVistaPropuesta.fechaInicio = pasoStore.paso.fechaInicio;
    this.datosVistaPropuesta.persona =
      pasoStore.getNombreResponsable().charAt(0).toUpperCase() + pasoStore.getNombreResponsable().slice(1) + ' ' +
      pasoStore.getApellidoResponsable().charAt(0).toUpperCase() + pasoStore.getApellidoResponsable().slice(1);  
    this.datosVistaPropuesta.code = disenio.code;
  },
  computed: {
    authStore() {
      return useAuthStore();
    },
  },
  methods: {

    esUrlValida(url) {
      const regexDrive = /^(https?:\/\/)?(www\.)?(drive\.google\.com|docs\.google\.com)\/.+/;
      const regexOneDrive = /^(https?:\/\/)?(www\.)?(onedrive\.live|1drv\.ms|.*\.sharepoint\.com)\/.+/;
      return regexDrive.test(url) || regexOneDrive.test(url);
    },
    confirmarPermisos() {
      this.error = '';
      const faltantes = this.requisitos.filter(r => !r.checked);
      if (faltantes.length > 0) {
        this.error = 'Debe marcar todos los documentos como verificados antes de enviar.';
        return;
      }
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

        const documento = {
          pasoId: pasoStore.getPasoId(),
          procesoId: pasoStore.getProcesoId(),
          url: this.url,
          nombre: 'Registro de documentación',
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
        await actualizarPaso(documento.pasoId, this.pasoActual);
        await actualizarPaso(documento.pasoId + 1, this.pasoSiguiente);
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
    }
  }
};
</script>