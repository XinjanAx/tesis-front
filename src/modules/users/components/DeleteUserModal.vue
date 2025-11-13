<template>
  <fwb-modal v-if="show" size="md" @close="$emit('close')">
    <template #body>
      <svg class="w-16 h-16 mx-auto text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
          d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
      </svg>
      <div class="text-center">
        <h3 class="mt-5 mb-6 text-lg text-gray-500 dark:text-gray-400">
          ¿Estás seguro de que quieres eliminar este usuario?
        </h3>
        <FwbButton class="mr-2" @click="$emit('confirm')" color="red" size="lg">
          Sí, estoy seguro
        </FwbButton>
        <FwbButton @click="$emit('close')" color="light" size="lg">
          No, cancelar
        </FwbButton>
      </div>
    </template>
  </fwb-modal>
</template>

<script>
import { FwbModal, FwbButton } from "flowbite-vue";
export default {
  name: "DeleteUserModal",
  components: { FwbModal, FwbButton },
  props: { show: Boolean },
  emits: ["close", "confirm"]
};
</script>
