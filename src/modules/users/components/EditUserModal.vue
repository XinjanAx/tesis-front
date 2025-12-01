<template>
  <fwb-modal v-if="show" size="lg" @close="$emit('close')">
    <!-- Header -->
    <template #header>
      <h3 class="text-xl font-semibold dark:text-white">Modificar usuario</h3>
    </template>

    <!-- Body -->
    <template #body>
      <form @submit.prevent="submit">
        <div class="grid grid-cols-6 gap-6">
          <!-- Nombre -->
          <div class="col-span-6 sm:col-span-3">
            <label class="block mb-2 text-sm font-medium">Nombre</label>
            <input
              v-model="localUser.nombre"
              required
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg
                     focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 
                     dark:bg-gray-600 dark:border-gray-600 dark:text-white"
            />
          </div>

          <!-- Apellido -->
          <div class="col-span-6 sm:col-span-3">
            <label class="block mb-2 text-sm font-medium">Apellido</label>
            <input
              v-model="localUser.apellido"
              required
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg
                     focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 
                     dark:bg-gray-600 dark:border-gray-600 dark:text-white"
            />
          </div>

          <!-- Correo -->
          <div class="col-span-6">
            <label class="block mb-2 text-sm font-medium">Correo</label>
            <input
              v-model="localUser.correo"
              type="email"
              required
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg
                     focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 
                     dark:bg-gray-600 dark:border-gray-600 dark:text-white"
            />
          </div>

          <!-- Roles -->
          <div class="col-span-6 sm:col-span-3">
            <fieldset>
              <label class="block mb-2 text-sm font-medium">Rol</label>

              <!-- Roles normales -->
              <div
                v-for="(role, i) in roles"
                :key="'role_' + i"
                class="flex items-center mb-3"
              >
                <input
                  type="radio"
                  v-model="rolSeleccionado"
                  :value="role"
                  name="rolEdit"
                  class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500"
                />
                <label class="ml-2">{{ role }}</label>
              </div>

              <!-- Roles de autoridades solo si es admin -->
              <div v-if="esAdministrador">
                <div
                  v-for="(role, i) in rolesAutoridades"
                  :key="'admin_role_' + i"
                  class="flex items-center mb-3"
                >
                  <input
                    type="radio"
                    v-model="rolSeleccionado"
                    :value="role"
                    name="rolEdit"
                    class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500"
                  />
                  <label class="ml-2">{{ role }}</label>
                </div>
              </div>
            </fieldset>
          </div>

          <!-- Cédula / Teléfono / Estado -->
          <div class="col-span-6 sm:col-span-3">
            <label class="block mb-2 text-sm font-medium">Cédula</label>
            <input
              v-model="localUser.cedula"
              pattern="\d{10}"
              required
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg
                     focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 mb-6
                     dark:bg-gray-600 dark:border-gray-600 dark:text-white"
            />

            <label class="block mb-2 text-sm font-medium">Teléfono</label>
            <input
              v-model="localUser.telefono"
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg
                     focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 mb-6
                     dark:bg-gray-600 dark:border-gray-600 dark:text-white"
            />

            <fwb-checkbox v-model="localUser.activo" label="Activo" />
          </div>
        </div>
      </form>
    </template>

    <!-- Footer -->
    <template #footer>
      <FwbButton @click="submit" color="default">Guardar cambios</FwbButton>
    </template>
  </fwb-modal>
</template>

<script>
import { FwbModal, FwbButton, FwbCheckbox } from "flowbite-vue";

export default {
  name: "EditUserModal",
  components: { FwbModal, FwbButton, FwbCheckbox },
  props: {
    show: Boolean,
    user: { type: Object, required: true },
    roles: { type: Array, required: true },
    rolesAutoridades: { type: Array, default: () => [] },
    esAdministrador: { type: Boolean, default: false },
  },
  emits: ["close", "submit"],
  data() {
    return {
      localUser: JSON.parse(JSON.stringify(this.user)),
      rolSeleccionado: this.user.roles?.[0] || null,
    };
  },
  watch: {
    user: {
      handler(newVal) {
        this.localUser = JSON.parse(JSON.stringify(newVal));
        this.rolSeleccionado = newVal.roles?.[0] || null;
      },
      deep: true,
    },
  },
  methods: {
    submit() {
      // Sincroniza el rol editado antes de enviar
      this.localUser.roles = [this.rolSeleccionado];

      this.$emit("submit", this.localUser);
    },
  },
};
</script>
