<template>
  <div class="mt-10 min-h-full dark:bg-gray-800 dark:border-gray-700">
    <div class="max-w-4xl mx-auto dark:text-white dark:bg-gray-800">
      <h1 class="text-4xl font-bold mb-6 text-gray-900 dark:text-white">Diseño de una nueva Maestría</h1>

      <div class="rounded-lg shadow-md p-6 dark:shadow-gray-900">
        <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-6">Iniciar una nueva propuesta</h2>

        <!-- Tabla Proponente -->
        <div class="mb-8 p-4 rounded-lg dark:bg-gray-800">
          <h3 class="text-lg font-semibold mb-2 dark:text-white">Proponente:</h3>
          <table class="min-w-full divide-y divide-gray-200 border rounded-lg overflow-hidden">
            <thead class="bg-gray-100 dark:bg-gray-700 dark:text-gray-100">
              <tr>
                <th class="px-4 py-3 text-left text-sm font-bold uppercase">Nombres y Apellidos</th>
                <th class="px-4 py-3 text-left text-sm font-bold uppercase">Cédula</th>
                <th class="px-4 py-3 text-left text-sm font-bold uppercase">Teléfono</th>
                <th class="px-4 py-3 text-left text-sm font-bold uppercase">Correo</th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr>
                <td class="px-4 py-3 text-sm text-gray-700 font-medium">
                  {{ usuarioLogeado.nombre }} {{ usuarioLogeado.apellido }}
                </td>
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
            <svg
              class="w-16 h-16 mx-auto text-yellow-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>

            <div class="text-justify">
              <h3 class="mt-5 mb-6 text-lg dark:text-gray-400">
                Antes de continuar, verifique los datos personales.
                <br />
                (Si encuentra algún error en los datos "NO INICIE EL PROCESO" y contacte a Secretaría de Posgrado)
              </h3>

              <label class="mb-4 flex items-center text-left">
                <input
                  type="checkbox"
                  v-model="radioButtonConfirmation"
                  class="w-4 h-4 text-blue-600 bg-gray-250 border-gray-300"
                />
                <span class="ml-2 text-base dark:text-gray-400">He revisado los datos y deseo continuar</span>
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

        <!-- Botón principal -->
        <button
          v-if="propuestaInscrita && !procesando"
          @click="showConfirmationModal = true"
          class="w-full sm:w-auto px-8 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700"
        >
          Iniciar
        </button>

        <!-- Botón procesando durante los 3 segundos -->
        <button
          v-if="procesando"
          disabled
          class="w-full sm:w-auto px-8 py-3 bg-gray-500 text-white font-medium rounded-lg cursor-not-allowed"
        >
          Procesando...
        </button>
      </div>
    </div>

    <!-- TOASTS -->
    <fwb-toast
      v-if="showSuccessToast"
      type="success"
      class="fixed top-32 right-4 z-50 animate-slide-in-right bg-green-200"
    >
      {{ messageToast }}
    </fwb-toast>

    <fwb-toast
      v-if="showWarningToast"
      type="warning"
      class="fixed top-32 right-4 z-50 animate-slide-in-right bg-red-300"
    >
      {{ messageToast }}
    </fwb-toast>
  </div>
</template>

<script>
import { FwbButton, FwbModal, FwbToast } from 'flowbite-vue'
import { obtenerPersona } from '@/modules/users/helpers/personaCliente'
import { inscripcionDisenio } from '../helpers/DisenioCliente'
import { useAuthStore } from '@/stores/authStore'

const authStore = useAuthStore()

export default {
  name: 'Inscripcion',
  components: { FwbModal, FwbButton, FwbToast },

  data: () => ({
    showConfirmationModal: false,
    radioButtonConfirmation: false,
    usuarioLogeado: {},
    propuestaInscrita: true,
    procesando: false,           // ← NUEVO
    showSuccessToast: false,
    showWarningToast: false,
    messageToast: "",
  }),

  methods: {
    async confirmInscription() {
      try {
        this.showConfirmationModal = false;

        const data = {
          requirienteId: this.usuarioLogeado.id,
          tipoProceso: "DISENIO_MAESTRIA",
          fechaInicio: new Date().toISOString().slice(0, 19),
          finalizado: false,
        };

        const exito = await inscripcionDisenio(data);

        if (!exito) {
          this.showSuccess("Proceso iniciado correctamente");
          this.propuestaInscrita = false;

          // ACTIVAR ESTADO "PROCESANDO" POR 3 SEGUNDOS
          this.procesando = true;

          setTimeout(() => {
            this.$router.push({ name: "Procesos" });
          }, 3000);

        } else {
          this.showWarning("Error al realizar la propuesta");
        }
      } catch (error) {
        console.error('Error en la propuesta:', error);
        this.showWarning(error.response?.data + ' Comuníquese con secretaría.');
      }
    },

    showSuccess(msg) {
      this.toast("showSuccessToast", msg);
    },
    showWarning(msg) {
      this.toast("showWarningToast", msg);
    },
    toast(type, msg) {
      this.messageToast = msg;
      this[type] = true;
      setTimeout(() => (this[type] = false), 5000);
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
::-webkit-scrollbar { width: 8px; }
::-webkit-scrollbar-track { background: #f1f1f1; border-radius: 4px; }
::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 4px; }
::-webkit-scrollbar-thumb:hover { background: #94a3b8; }
</style>
