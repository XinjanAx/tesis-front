<template>
  <div class="mt-10 min-h-full dark:bg-gray-800 dark:border-gray-700">
    <div class="max-w-4xl mx-auto dark:text-white dark:bg-gray-800">
      <h1 class="text-4xl font-bold mb-6 text-gray-900 dark:text-white">Diseño de una nueva Maestría</h1>

      <div class="rounded-lg shadow-md p-6 dark:shadow-gray-900">
        <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-6">Inscripción</h2>

        <div class="flex items-center p-4 mb-4 text-sm text-yellow-800 border border-yellow-300 rounded-lg bg-yellow-50 dark:bg-gray-800 dark:text-yellow-100 dark:border-yellow-800" role="alert">
          <div>
            <svg class="shrink-0 inline w-4 h-4 me-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z" />
            </svg>
            <span class="font-medium"> ¡Importante! </span>
            <h6>Revise cuidadosamente los datos personales antes de inscribirse al proceso. En caso de encontrar algún error, NO realice la inscripción y contacte a la Secretaría de Posgrado.</h6>
          </div>
        </div>

        <!-- Tabla de participante -->
        <div class="mb-8 p-4 rounded-lg dark:bg-gray-800">
          <h3 class="text-lg font-semibold mb-2 dark:text-white">Proponente:</h3>
          <table class="min-w-full divide-y divide-gray-200 border rounded-lg overflow-hidden">
            <thead class="bg-gray-100 dark:bg-gray-700 dark:text-gray-100">
              <tr>
                <th class="px-4 py-3 text-left text-sm font-bold text-gray-900 dark:text-white uppercase">Nombres y Apellidos</th>
                <th class="px-4 py-3 text-left text-sm font-bold text-gray-900 dark:text-white uppercase">Cédula</th>
                <th class="px-4 py-3 text-left text-sm font-bold text-gray-900 dark:text-white uppercase">Teléfono</th>
                <th class="px-4 py-3 text-left text-sm font-bold text-gray-900 dark:text-white uppercase">Correo</th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr>
                <td class="px-4 py-3 text-sm text-gray-700 font-medium">{{ usuarioLogeado.nombre }} {{ usuarioLogeado.apellido }}</td>
                <td class="px-4 py-3 text-sm text-gray-700">{{ usuarioLogeado.cedula }}</td>
                <td class="px-4 py-3 text-sm text-gray-700">{{ usuarioLogeado.telefono }}</td>
                <td class="px-4 py-3 text-sm text-gray-700">{{ usuarioLogeado.correo }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Modal de confirmación -->
        <fwb-modal v-if="showConfirmationModal" size="lg" @close="showConfirmationModal = false">
          <template #header>
            <h3 class="text-xl font-semibold dark:text-white">Advertencia</h3>
          </template>
          <template #body>
            <svg class="w-16 h-16 mx-auto text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <div class="text-justify">
              <h3 class="mt-5 mb-6 text-lg dark:text-gray-400">
                Antes de continuar, verifique los datos personales.
                <br>
                (Si encuentra algún error en los datos "NO INICIE EL PROCESO" y contacte a Secretaría de Posgrado e informe el problema)
              </h3>
              <label class="mb-4 flex items-center text-left">
                <input type="checkbox" v-model="radioButtonConfirmation" value="true" class="w-4 h-4 text-blue-600 bg-gray-250 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600">
                <span class="ml-2 text-base dark:text-gray-400">He revisado los datos y estoy seguro que deseo continuar</span>
              </label>
              <div class="flex justify-center gap-4">
                <fwb-button @click="confirmInscription" color="blue" size="lg" :disabled="!radioButtonConfirmation">
                  Iniciar Proceso
                </fwb-button>
                <fwb-button @click="showConfirmationModal = false" color="light" size="lg">
                  Cancelar
                </fwb-button>
              </div>
            </div>
          </template>
        </fwb-modal>

        <Modal v-if="mostrarModalAdvertencia" :showWarning="mostrarModalAdvertencia" :disAdvertencia="'Advertencia'" :mensajeAdvertencia="mensajeError" @cerrar-modal="mostrarModalAdvertencia = false" />

        <!-- Botón de acción principal -->
        <button @click="inscribirProcesoDisenio" class="w-full sm:w-auto px-8 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors">
          Inscribirse
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { FwbButton, FwbModal } from 'flowbite-vue'
import Modal from '@/modules/titulacion/components/Modal.vue';
import { obtenerPersona } from '@/modules/users/helpers/personaCliente'
import { inscripcionDisenio } from '../helpers/DisenioCliente'
import { obtenerMisProcesos } from '@/modules/users/helpers/personaCliente';
import { useAuthStore } from '@/stores/authStore'

const authStore = useAuthStore()

export default {
  name: 'Inscripcion',
  components: {
    FwbModal, FwbButton, Modal
  },
  data: () => ({
    showConfirmationModal: false,
    validationMessage: '',
    mostrarModalAdvertencia: false,
    radioButtonConfirmation: false,
    usuarioLogeado: {},
    mensajeError: ''
  }),
  methods: {
    async inscribirProcesoDisenio() {
      if (this.usuarioLogeado.activo === false) {
        this.showError('No puede iniciar el proceso porque no ha cumplido con los requisitos previos. Por favor, contacte a la Secretaría de Posgrados.');
        return;
      }

      const procesos = await obtenerMisProcesos(this.usuarioLogeado.id);

      // ✅ Verifica si existe algún proceso de diseño de maestría no finalizado
      const tieneProcesoEnCurso = procesos.some(
        proceso =>
          proceso.requirienteId === this.usuarioLogeado.id &&
          proceso.tipoProceso === 'DISENIO_MAESTRIA' &&
          !proceso.finalizado
      );

      if (tieneProcesoEnCurso) {
        this.mostrarModalAdvertencia = true;
        this.mensajeError = 'Ya tienes un diseño de maestría en curso';
        return;
      }

      this.showConfirmationModal = true;
    },

    async confirmInscription() {
      try {
        this.showConfirmationModal = false;
        const datasProcesoDisenio = this.prepareDataDisenio();
        const exito = await inscripcionDisenio(datasProcesoDisenio);

        if (!exito) {
          this.$router.push({ name: 'Procesos' });
        } else {
          this.showError('Error al realizar la inscripción');
        }
      } catch (error) {
        console.error('Error en la inscripción:', error);
        this.showError('Error al realizar la inscripción front');
      }
    },

    prepareDataDisenio() {
      return {
        requirienteId: this.usuarioLogeado.id,
        tipoProceso: "DISENIO_MAESTRIA",
        fechaInicio: new Date().toISOString().slice(0, 19),
        finalizado: false,
      }
    },

    showError(message) {
      this.validationMessage = message;
      this.showConfirmationModal = true;
    }
  },

  async mounted() {
    try {
      this.usuarioLogeado = await obtenerPersona(authStore.user.idKeycloak);
    } catch (error) {
      console.error("Error obteniendo datos personales:", error);
    }
  }
}
</script>


<style>
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}
</style>
