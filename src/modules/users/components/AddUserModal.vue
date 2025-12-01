<template>
  <fwb-modal v-if="show" size="lg" @close="$emit('close')">
    <template #header>
      <h3 class="text-xl font-semibold dark:text-white">
        Añadir usuario
      </h3>
    </template>

    <template #body>
      <form @submit.prevent="onSubmit">
        <div class="grid grid-cols-6 gap-6">
          
          <!-- Nombre -->
          <div class="col-span-6 sm:col-span-3">
            <label class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              Nombre
            </label>
            <input
              v-model="user.nombre"
              type="text"
              required
              minlength="2"
              maxlength="50"
              placeholder="John"
              pattern="[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+"
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg 
                     focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 
                     dark:bg-gray-600 dark:border-gray-600 dark:text-white"
            />
          </div>

          <!-- Apellido -->
          <div class="col-span-6 sm:col-span-3">
            <label class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              Apellido
            </label>
            <input
              v-model="user.apellido"
              type="text"
              required
              minlength="2"
              maxlength="50"
              placeholder="Doe"
              pattern="[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+"
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg 
                     focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 
                     dark:bg-gray-600 dark:border-gray-600 dark:text-white"
            />
          </div>

          <!-- Correo -->
          <div class="col-span-6">
            <label class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              Correo
            </label>
            <input
              v-model="user.correo"
              type="email"
              required
              placeholder="example@mail.com"
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg 
                     focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 
                     dark:bg-gray-600 dark:border-gray-600 dark:text-white"
            />
          </div>

          <!-- Rol -->
          <div class="col-span-6 sm:col-span-3">
            <fieldset>
              <label class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                Rol
              </label>

              <div
                v-for="(role, index) in roles"
                :key="index"
                class="flex items-center mb-3"
              >
                <input
                  type="radio"
                  :value="role"
                  v-model="user.roles[0]"
                  name="rolAdd"
                  class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500"
                />
                <label class="ml-2 text-sm text-gray-900 dark:text-gray-300">
                  {{ role }}
                </label>
              </div>

              <div v-if="esAdministrador">
                <div
                  v-for="(role, index) in rolesAutoridades"
                  :key="'admin' + index"
                  class="flex items-center mb-3"
                >
                  <input
                    type="radio"
                    :value="role"
                    v-model="user.roles[0]"
                    name="rolAdd"
                    class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500"
                  />
                  <label class="ml-2 text-sm text-gray-900 dark:text-gray-300">
                    {{ role }}
                  </label>
                </div>
              </div>
            </fieldset>
          </div>

          <!-- Cédula / Teléfono -->
          <div class="col-span-6 sm:col-span-3">
            <label class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              Cédula
            </label>
            <input
              v-model="user.cedula"
              type="text"
              pattern="\d{10}"
              required
              placeholder="1234567890"
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg 
                     focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 
                     dark:bg-gray-600 dark:border-gray-600 dark:text-white mb-2"
            />

            <label class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              Teléfono
            </label>
            <input
              v-model="user.telefono"
              type="text"
              required
              placeholder="0987654321"
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg 
                     focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 
                     dark:bg-gray-600 dark:border-gray-600 dark:text-white mb-2"
            />
          </div>
        </div>
      </form>
    </template>

    <template #footer>

      <!-- 🔥 MENSAJE LLEGADO DESDE EL BACK -->
      <p
        v-if="errorBackend"
        class="text-red-600 text-sm text-center w-full mb-3"
      >
        {{ errorBackend }}
      </p>

      <!-- Mensaje de error general -->
      <p
        v-if="showError"
        class="text-red-500 text-sm text-center w-full mb-3"
      >
        Debe llenar todos los campos antes de continuar.
      </p>

      <FwbButton @click="submit" color="default">
        Añadir Usuario
      </FwbButton>
      
    </template>
  </fwb-modal>
</template>

<script>
import { FwbModal, FwbButton } from "flowbite-vue";

export default {
  name: "AddUserModal",
  components: { FwbModal, FwbButton },

  props: {
    show: Boolean,
    user: Object,
    roles: Array,
    rolesAutoridades: Array,
    esAdministrador: Boolean,
  },

  emits: ["close", "submit"],

  data() {
    return {
      showError: false,
      errorBackend: null, // 🔥 Agregado
    };
  },

  methods: {
    submit() {
      if (
        !this.user.nombre ||
        !this.user.apellido ||
        !this.user.correo ||
        !this.user.roles[0] ||
        !this.user.cedula ||
        !this.user.telefono
      ) {
        this.showError = true;
        setTimeout(() => (this.showError = false), 5000);
        return;
      }

      this.errorBackend = null; 

      this.$emit("submit", JSON.parse(JSON.stringify(this.user)));
    },
  },
};
</script>
