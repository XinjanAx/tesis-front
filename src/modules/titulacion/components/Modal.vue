<template>
  <!-- Modal de Advertencia -->
  <fwb-modal v-if="showWarning" @close="cerrarModal">
    <template #header>
      <h3 class="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
        {{ tituloAdvertencia }}
      </h3>
    </template>
    <template #body>
      <div class="mx-auto mb-4 h-16 w-16 text-green-500">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-16 w-16 text-red-500" viewBox="0 0 24 24" fill="currentColor">
          <path fill-rule="evenodd"
            d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-.01-13a1 1 0 00-.99 1v5a1 1 0 002 0v-5a1 1 0 00-1.01-1zm.01 10a1.25 1.25 0 100-2.5 1.25 1.25 0 000 2.5z"
            clip-rule="evenodd" />
        </svg>
      </div>
      <p class="text-gray-600 dark:text-gray-300 text-center">
        {{ mensajeAdvertencia }}
      </p>
    </template>
    <template #footer>
      <div class="flex justify-end">
        <fwb-button @click="cerrarModal" color="blue">
          Aceptar
        </fwb-button>
      </div>
    </template>
  </fwb-modal>

  <!-- Modal de Confirmación -->
  <fwb-modal v-if="showConfirmacion" @close="cerrarModal">
    <template #header>
      <h3 class="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
        Confirmar acción
      </h3>
    </template>
    <template #body>
      <p class="text-gray-600 dark:text-gray-300">
        {{ mensajeConfirmacion }}
      </p>
    </template>
    <template #footer>
      <div class="flex justify-end gap-3">
        <fwb-button @click="cerrarModal" color="alternative">
          Cancelar
        </fwb-button>
        <fwb-button @click="confirmarAccion" color="blue">
          Confirmar
        </fwb-button>
      </div>
    </template>
  </fwb-modal>

  <!-- Modal de Éxito -->
  <fwb-modal v-if="showExito" @close="cerrarModal">
    <template #body>
      <div class="text-center">
        <div class="mx-auto mb-4 h-16 w-16 text-green-500">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
            stroke="currentColor" class="w-full h-full">
            <path stroke-linecap="round" stroke-linejoin="round"
              d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
          </svg>
        </div>
        <h3 class="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
          ¡Acción completada!
        </h3>
        <p class="text-gray-600 dark:text-gray-300">
          {{ mensajeExito }}
        </p>
      </div>
    </template>
    <template #footer>
      <div class="flex justify-center">
        <fwb-button @click="cerrarModal" color="green">
          Cerrar
        </fwb-button>
      </div>
    </template>
  </fwb-modal>
</template>

<script>
import { FwbModal, FwbButton } from 'flowbite-vue';

export default {
  components: {
    FwbModal,
    FwbButton
  },
  emits: ['cerrar-modal', 'confirmar-accion'],
  props: {
    showWarning: {
      type: Boolean,
      default: false
    },
    showConfirmacion: {
      type: Boolean,
      default: false
    },
    showExito: {
      type: Boolean,
      default: false
    },
    tituloAdvertencia: {
      type: String,
      default: 'Advertencia'
    },
    mensajeAdvertencia: {
      type: String,
      default: ''
    },
    mensajeConfirmacion: {
      type: String,
      default: '¿Está seguro de realizar esta acción?'
    },
    mensajeExito: {
      type: String,
      default: 'La acción se ha completado correctamente.'
    }
  },
  methods: {
    cerrarModal() {
      this.$emit('cerrar-modal');
    },
    confirmarAccion() {
      this.$emit('confirmar-accion');
    }
  }
};
</script>

<style>
/* Puedes agregar estilos personalizados aquí si es necesario */
</style>