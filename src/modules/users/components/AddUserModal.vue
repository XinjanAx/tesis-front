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
              pattern="[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+"
              class="input"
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
              pattern="[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+"
              class="input"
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
              class="input"
            />
          </div>

          <!-- Rol -->
          <div class="col-span-6 sm:col-span-3">
            <label class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              Rol
            </label>

            <div
              v-for="(role, index) in roles"
              :key="index"
              class="flex items-center mb-2"
            >
              <input
                type="radio"
                :value="role"
                v-model="user.roles[0]"
                name="rolAdd"
              />
              <span class="ml-2">{{ role }}</span>
            </div>

            <div v-if="esAdministrador">
              <div
                v-for="(role, index) in rolesAutoridades"
                :key="'admin' + index"
                class="flex items-center mb-2"
              >
                <input
                  type="radio"
                  :value="role"
                  v-model="user.roles[0]"
                  name="rolAdd"
                />
                <span class="ml-2">{{ role }}</span>
              </div>
            </div>
          </div>

          <!-- Documento -->
          <div class="col-span-6 sm:col-span-3">
            <label class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              Tipo de documento
            </label>
            <select v-model="tipoDocumento" class="input mb-2">
              <option value="cedula">Cédula</option>
              <option value="pasaporte">Pasaporte</option>
            </select>

            <label class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              Número
            </label>
            <input
              v-model="user.cedula"
              type="text"
              :placeholder="tipoDocumento === 'cedula' ? '1234567890' : 'ABC123456'"
              class="input mb-1"
            />

            <p v-if="errorCedula" class="text-red-500 text-sm">
              {{ errorCedula }}
            </p>

            <label class="block mt-3 mb-2 text-sm font-medium text-gray-900 dark:text-white">
              Teléfono
            </label>
            <input
              v-model="user.telefono"
              type="text"
              required
              class="input"
            />
          </div>

        </div>
      </form>
    </template>

    <template #footer>
      <p v-if="errorBackend" class="text-red-600 text-sm text-center w-full mb-2">
        {{ errorBackend }}
      </p>

      <p v-if="showError" class="text-red-500 text-sm text-center w-full mb-2">
        Debe llenar todos los campos correctamente.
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
      tipoDocumento: "cedula",
      showError: false,
      errorBackend: null,
      errorCedula: null,
    };
  },

  methods: {
    validarCedulaEcuador(cedula) {
      if (!/^\d{10}$/.test(cedula)) return false;

      const provincia = parseInt(cedula.substring(0, 2));
      if (provincia < 1 || provincia > 24) return false;

      const digitos = cedula.split("").map(Number);
      const verificador = digitos.pop();

      let suma = 0;
      digitos.forEach((d, i) => {
        let val = i % 2 === 0 ? d * 2 : d;
        if (val > 9) val -= 9;
        suma += val;
      });

      const decena = Math.ceil(suma / 10) * 10;
      const resultado = decena - suma;

      return (resultado === 10 ? 0 : resultado) === verificador;
    },

    submit() {
      this.errorCedula = null;

      if (
        !this.user.nombre ||
        !this.user.apellido ||
        !this.user.correo ||
        !this.user.roles[0] ||
        !this.user.cedula ||
        !this.user.telefono
      ) {
        this.showError = true;
        return;
      }

      if (this.tipoDocumento === "cedula") {
        if (!this.validarCedulaEcuador(this.user.cedula)) {
          this.errorCedula = "La cédula ingresada no es válida en Ecuador.";
          return;
        }
      }

      this.$emit("submit", JSON.parse(JSON.stringify(this.user)));
    },
  },
};
</script>

<style scoped>
.input {
  background-color: #f9fafb;
  border: 1px solid #d1d5db;
  border-radius: 0.5rem;
  padding: 0.6rem;
  width: 100%;
}
</style>
