<template>
  <section class="mb-10">

    <DescargarFormularios />

    <div v-if="editable">
      <div class="flex flex-col md:flex-row gap-12 md:gap-20">
        <div class="mb-6 w-full md:w-1/2">
          <h3 class="mb-2 font-semibold text-sm text-gray-900 dark:text-white">
            Verifique que los siguientes archivos estén en la carpeta compartida:
          </h3>
          <ul class="space-y-2">
            <li v-for="(item, index) in requisitos" :key="index">
              <label class="flex items-center space-x-2 text-sm text-gray-700 dark:text-gray-300">
                <input type="checkbox" v-model="item.checked" class="accent-blue-500" />
                <span>{{ item.nombre }}</span>
              </label>
            </li>
          </ul>
        </div>

      </div>
        <p class="mb-8 text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
          <strong>Nota:</strong> El proponente puede anexar o integrar varios anexos dentro de un mismo documento cuando sea necesario. 
          La lista presentada es únicamente una guía de referencia. 
          La documentación debe estar completa y acorde con los reglamentos institucionales y la guía establecida por el CES.
        </p>

      <div class="mb-8">
        <InstruccionesGenerales />
      </div>

      <label for="formulario-url" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
        Ingrese el enlace de la documentación completada en su totalidad.
      </label>
      <input
        v-model="url"
        type="url"
        id="formulario-url"
        class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
        placeholder="https://ejemplo.com/..."
      />
      <p v-if="error" class="mt-1 text-red-500 text-sm">{{ error }}</p>

      <button
        :disabled="loading"
        @click="abrirConfirmacionCompleta"
        class="mt-4 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800"
      >
        {{ loading ? 'Enviando…' : 'Enviar' }}
      </button>
    </div>

    <!-- Mensaje de éxito -->
    <div v-if="exito" class="mt-6 p-4 bg-green-100 rounded-lg dark:bg-green-800">
      <p class="text-green-700 dark:text-green-200 mb-4">✔️ El enlace ha sido enviado correctamente.</p>
    </div>
    <div v-if="exito" class="mt-6 p-4">
      <button
        @click="volverADoc"
        class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800">
        Ir a Procesos
      </button>
    </div>

    <!-- MODAL 1: Confirmación de propuesta completa -->
    <div v-if="mostrarConfirmacionCompleta" class="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center">
      <div class="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-md w-full shadow-xl">
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Confirmación</h3>
        <p class="text-sm text-gray-700 dark:text-gray-300 mb-4">
          ¿Confirma que su propuesta está completa y contiene todos los documentos necesarios según corresponda?
        </p>
        <div class="flex justify-end space-x-2">
          <button @click="mostrarConfirmacionCompleta = false"
            class="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded dark:bg-gray-700 dark:text-white">
            Cancelar
          </button>
          <button @click="continuarConPermisos"
            class="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
            Sí, continuar
          </button>
        </div>
      </div>
    </div>

    <!-- MODAL 2: Confirmación permisos (ya existente) -->
    <div v-if="mostrarConfirmacion" class="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center">
      <div class="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-md w-full shadow-xl">
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Aviso</h3>
        <p class="text-sm text-gray-700 dark:text-gray-300 mb-4">
          Antes de continuar, asegúrese de que el documento compartido tenga permisos de visualización y descarga otorgados al correo:
          <strong>fing.consejo.posgrado@uce.edu.ec</strong>.
        </p>
        <div class="flex justify-end space-x-2">
          <button @click="cancelarEnvio"
            class="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded dark:bg-gray-700 dark:text-white">
            Cancelar
          </button>
          <button @click="enviarUrl"
            class="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
            Confirmar y Enviar
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import InstruccionesGenerales from '@/modules/disenio/components/InstruccionesGenerales.vue';
import DescargarFormularios from '@/modules/disenio/components/DescargarForm.vue';
import { insertarCarpetaDocumento, actualizarUrlDocumentoPaso, exiteUrlDocumento } from '@/modules/procesos/helpers/carpetaDocumentoCliente';
import { obtenerProcesoDisenio } from '@/modules/disenio/helpers/DisenioCliente';
import { usePasoProcesoStore } from '@/stores/pasoStore';
import { actualizarPaso } from '@/modules/procesos/helpers/pasosProcesoCliente';

const pasoStore = usePasoProcesoStore();
const disenio = obtenerProcesoDisenio(pasoStore.getProcesoId());

export default {
  components: { InstruccionesGenerales, DescargarFormularios },
  data() {
    return {
      url: '',
      editable: true,
      loading: false,
      exito: false,
      error: '',
      mostrarConfirmacion: false,
      mostrarConfirmacionCompleta: false,
      pasoActual: { estado: 'FINALIZADO', descripcionEstado: 'Completado', observacion: '' },
      pasoSiguiente: { estado: 'EN_CURSO', descripcionEstado: 'En curso' },
      requisitos: [
        { nombre: 'Propuesta de una maestría', checked: false },
        { nombre: 'Anexo 2.5 Convenios', checked: false },
        { nombre: 'Anexo 4.1 Análisis de pertinencia', checked: false },
        { nombre: 'Anexo 4.1 Encuesta Estudio de demanda y empleabilidad', checked: false },
        { nombre: 'Anexo 5.3 Malla curricular', checked: false },
        { nombre: 'Anexo 6.1 Laboratorios y/o talleres', checked: false },
        { nombre: 'Anexo 6.2 Fondo bibliográfico', checked: false },
        { nombre: 'Anexo 7.2 Información financiera', checked: false },
        { nombre: 'Anexo 7.2 Estudio técnico para la fijación de aranceles', checked: false },
        { nombre: 'Anexo 8.1 Justificación de los perfiles propuestos', checked: false },
        { nombre: 'Anexo 9 Peritaje académico', checked: false },
      ],
    };
  },
  methods: {
    esUrlValida(link) {
      const regexUrlGeneral = /^(https?:\/\/)([\w-]+(\.[\w-]+)+)([\/?].*)?$/i;
      return regexUrlGeneral.test(link);
    },
    abrirConfirmacionCompleta() {
      this.error = '';
    
      // Validar URL
      if (!this.url || !this.esUrlValida(this.url)) {
        this.error = 'Ingrese un enlace válido.';
        return;
      }
    
      // Verificar si todos los checks están completos
      const incompletos = this.requisitos.some(r => !r.checked);
    
      if (incompletos) {
        // Si FALTAN checks → mostrar modal de completitud
        this.mostrarConfirmacionCompleta = true;
      } else {
        // Si TODO está completo → NO mostrar modal de completitud, saltar al de permisos
        this.mostrarConfirmacion = true;
      }
    },
    continuarConPermisos() {
      this.mostrarConfirmacionCompleta = false;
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
          nombre: 'documentación',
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
    },
  },
};
</script>
