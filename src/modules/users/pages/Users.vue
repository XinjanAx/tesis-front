<template>
  <div>
    <div
      class="p-4 bg-white block md:flex items-center justify-between border-b border-gray-200  dark:bg-gray-800 dark:border-gray-700">
      <div class="w-full mb-1">
        <div class="mb-4">
          <h1 class="text-2xl font-semibold text-gray-900  dark:text-white">Usuarios</h1>
        </div>
        <div class="md:flex">
          <div class="flex items-center ml-auto space-x-2 md:space-x-3">
            <button type="button" @click="openAddModal"
              class="inline-flex items-center justify-center px-3 py-2 text-sm  font-medium text-center text-white rounded-lg bg-primary-700 hover:bg-primary-800 focus:ring-4 focus:ring-primary-300 w-auto dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800">
              <svg class="w-5 h-5 mr-2 -ml-1" fill="currentColor" viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg">
                <path fill-rule="evenodd"
                  d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z"
                  clip-rule="evenodd"></path>
              </svg>
              Añadir usuario
            </button>

          </div>
        </div>

      </div>
    </div>

    <div>
      <DataTable2 :items="users" @edit="openEditModal" @delete="openDeleteModal"
        @toggleMostrarInactivos="handleToggleMostrarInactivos" />
    </div>

<!-- Add User Modal -->
<fwb-modal v-if="showAddModal" size="lg" @close="showAddModal = false">
  <template #header>
    <h3 class="text-xl font-semibold dark:text-white">Añadir usuario</h3>
  </template>

  <template #body>
    <form id="addUserForm" ref="addUserForm" @submit.prevent="validateForm">
      <div class="grid grid-cols-6 gap-6">
        <!-- Nombre -->
        <div class="col-span-6 sm:col-span-3">
          <label for="first_name" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Nombre</label>
          <input
            type="text"
            id="first_name"
            v-model="userSelected.nombre"
            class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-600 placeholder-gray-400 dark:placeholder-gray-500 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            pattern="[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+"
            title="Solo letras y espacios, mínimo 2 caracteres."
            minlength="2"
            maxlength="50"
            required
            placeholder="John"
          />
        </div>

        <!-- Apellido -->
        <div class="col-span-6 sm:col-span-3">
          <label for="last_name" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Apellido</label>
          <input
            type="text"
            id="last_name"
            v-model="userSelected.apellido"
            class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-600 placeholder-gray-400 dark:placeholder-gray-500 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            pattern="[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+"
            title="Solo letras y espacios, mínimo 2 caracteres."
            minlength="2"
            maxlength="50"
            required
            placeholder="Doe"
          />
        </div>

        <!-- Correo -->
        <div class="col-span-6">
          <label for="correo" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Correo</label>
          <input
            type="email"
            id="correo"
            v-model="userSelected.correo"
            class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-600 placeholder-gray-400 dark:placeholder-gray-500 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            placeholder="example@mail.com"
            required
            title="Ingresa un correo válido."
          />
        </div>

        <!-- Roles (selección única) -->
        <div class="col-span-6 sm:col-span-3">
          <fieldset>
            <label for="roles_edit" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Rol</label>
            <legend class="sr-only">Seleccionar Rol Único</legend>

            <!-- Roles base -->
            <div v-for="(role, index) in roles" :key="'base_' + index" class="flex items-center mb-3">
              <input
                type="radio"
                :id="'role_' + index"
                :value="role"
                v-model="userSelected.roles[0]"
                name="rolSeleccionado"
                class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
              />
              <label :for="'role_' + index" class="ml-2 text-sm text-gray-900 dark:text-gray-300">
                {{ role }}
              </label>
            </div>

            <!-- Roles de autoridades (solo para admin) -->
            <div v-if="esAdministrador">
              <div v-for="(role, index) in rolesAutoridades" :key="'admin_' + index" class="flex items-center mb-3">
                <input
                  type="radio"
                  :id="'role_admin_' + index"
                  :value="role"
                  v-model="userSelected.roles[0]"
                  name="rolSeleccionado"
                  class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                />
                <label :for="'role_admin_' + index" class="ml-2 text-sm text-gray-900 dark:text-gray-300">
                  {{ role }}
                </label>
              </div>
            </div>
          </fieldset>
        </div>

        <!-- Cédula y Teléfono -->
        <div class="col-span-6 sm:col-span-3">
          <label for="cedula" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Cédula</label>
          <input
            type="text"
            id="cedula"
            v-model="userSelected.cedula"
            class="bg-gray-50 border mb-6 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-600 placeholder-gray-400 dark:placeholder-gray-500 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            pattern="\d{10}"
            title="Debe contener exactamente 10 dígitos."
            required
            placeholder="1234567890"
          />

          <label for="telefono_edit" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Teléfono</label>
          <input
            type="text"
            id="telefono_edit"
            v-model="userSelected.telefono"
            class="bg-gray-50 border mb-6 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-600 placeholder-gray-400 dark:placeholder-gray-500 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            placeholder="1234567890"
            required
          />
        </div>
      </div>
    </form>
  </template>

  <template #footer>
    <FwbButton @click="validarDatosAddUser" color="default">Añadir Usuario</FwbButton>
  </template>
</fwb-modal>

<!-- Edit User Modal -->
<fwb-modal v-if="showEditModal" size="lg" @close="showEditModal = false">
  <template #header>
    <h3 class="text-xl font-semibold dark:text-white">Modificar usuario</h3>
  </template>

  <template #body>
    <form @submit.prevent="updateUser">
      <div class="grid grid-cols-6 gap-6">
        <!-- Nombre -->
        <div class="col-span-6 sm:col-span-3">
          <label for="first_name_edit" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Nombre</label>
          <input
            type="text"
            id="first_name_edit"
            v-model="userSelected.nombre"
            class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg 
                   focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 
                   dark:bg-gray-600 dark:border-gray-600 dark:placeholder-gray-400 
                   dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            placeholder="John"
            required
          />
        </div>

        <!-- Apellido -->
        <div class="col-span-6 sm:col-span-3">
          <label for="last_name_edit" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Apellido</label>
          <input
            type="text"
            id="last_name_edit"
            v-model="userSelected.apellido"
            class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg 
                   focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 
                   dark:bg-gray-600 dark:border-gray-600 dark:placeholder-gray-400 
                   dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            placeholder="Doe"
            required
          />
        </div>

        <!-- Correo -->
        <div class="col-span-6">
          <label for="email_edit" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Correo</label>
          <input
            type="email"
            id="email_edit"
            v-model="userSelected.correo"
            class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg 
                   focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 
                   dark:bg-gray-600 dark:border-gray-600 dark:placeholder-gray-400 
                   dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            placeholder="example@mail.com"
            required
          />
        </div>

        <!-- Roles (mismo sistema que modal de añadir) -->
        <div class="col-span-6 sm:col-span-3">
          <fieldset>
            <label for="roles_edit" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Rol</label>
            <legend class="sr-only">Seleccionar Rol Único</legend>

            <!-- Roles base -->
            <div v-for="(role, index) in roles" :key="'base_edit_' + index" class="flex items-center mb-3">
              <input
                type="radio"
                :id="'role_edit_' + index"
                :value="role"
                v-model="userSelected.roles[0]"
                name="rolSeleccionadoEdit"
                class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 
                       focus:ring-blue-500 dark:focus:ring-blue-600 
                       dark:ring-offset-gray-800 focus:ring-2 
                       dark:bg-gray-700 dark:border-gray-600"
              />
              <label :for="'role_edit_' + index" class="ml-2 text-sm text-gray-900 dark:text-gray-300">
                {{ role }}
              </label>
            </div>

            <!-- Roles de autoridades (solo para admin) -->
            <div v-if="esAdministrador">
              <div v-for="(role, index) in rolesAutoridades" :key="'admin_edit_' + index" class="flex items-center mb-3">
                <input
                  type="radio"
                  :id="'role_admin_edit_' + index"
                  :value="role"
                  v-model="userSelected.roles[0]"
                  name="rolSeleccionadoEdit"
                  class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 
                         focus:ring-blue-500 dark:focus:ring-blue-600 
                         dark:ring-offset-gray-800 focus:ring-2 
                         dark:bg-gray-700 dark:border-gray-600"
                />
                <label :for="'role_admin_edit_' + index" class="ml-2 text-sm text-gray-900 dark:text-gray-300">
                  {{ role }}
                </label>
              </div>
            </div>
          </fieldset>
        </div>

        <!-- Cédula -->
        <div class="col-span-6 sm:col-span-3">
          <label for="cedula_edit" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Cédula</label>
          <input
            type="text"
            id="cedula_edit"
            v-model="userSelected.cedula"
            class="bg-gray-50 border mb-6 border-gray-300 text-gray-900 text-sm rounded-lg 
                   focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 
                   dark:bg-gray-600 dark:border-gray-600 dark:placeholder-gray-400 
                   dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            pattern="\d{10}"
            title="Debe contener exactamente 10 dígitos."
            required
            placeholder="1234567890"
          />

          <!-- Teléfono -->
          <label for="telefono_edit" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Teléfono</label>
          <input
            type="text"
            id="telefono_edit"
            v-model="userSelected.telefono"
            class="bg-gray-50 border mb-6 border-gray-300 text-gray-900 text-sm rounded-lg 
                   focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 
                   dark:bg-gray-600 dark:border-gray-600 dark:placeholder-gray-400 
                   dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            placeholder="0987654321"
            required
          />

          <!-- Estado -->
          <fieldset>
            <label class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Estado</label>
            <div class="flex items-center mb-4">
              <fwb-checkbox v-model="userSelected.activo" label="Activo" />
            </div>
          </fieldset>
        </div>
      </div>
    </form>
  </template>

  <template #footer>
    <FwbButton @click="validarDatosUpdateUser" color="default">Guardar cambios</FwbButton>
  </template>
</fwb-modal>

    
    <!-- Delete User Modal  -->
    <fwb-modal v-if="showDeleteModal" size="md" @close="showDeleteModal = false">
      <template #body>
        <svg class="w-16 h-16 mx-auto text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
        </svg>
        <div class="text-center">
          <h3 class="mt-5 mb-6 text-lg text-gray-500 dark:text-gray-400">¿Estás seguro de que quieres eliminar este
            usuario?</h3>
          <FwbButton class="mr-2" @click="deleteUser" color="red" size="lg">
            Sí, estoy seguro
          </FwbButton>
          <FwbButton @click="showDeleteModal = false" color="light" size="lg">
            No, cancelar
          </FwbButton>
        </div>
      </template>
    </fwb-modal>

    <fwb-toast v-if="showWarningToast" type="warning"
      class=" animate-slide-in-right fixed top-32 right-4 z-50 bg-red-300">
      {{ messageToast }}
    </fwb-toast>

    <fwb-toast v-if="showSuccessToast" type="success"
      class=" animate-slide-in-right fixed top-32 right-4 z-50 bg-green-200">
      {{ messageToast }}
    </fwb-toast>

    <fwb-toast v-if="showDeleteToast" type="success"
      class=" animate-slide-in-right fixed top-32 right-4 z-50 bg-red-300">
      {{ messageToast }}
    </fwb-toast>
  </div>

</template>
<script>
import { FwbCheckbox, FwbModal, FwbButton } from 'flowbite-vue'
import { ROLES } from '@/constants/constants';
import Modal from '@/modules/disenio/components/Modal.vue';
import { FwbToast } from 'flowbite-vue'
import DataTable2 from '../components/DataTable2.vue';
import { useAuthStore } from '@/stores/authStore'
import {
  insertarPersona,
  buscarTodosPersona,
  eliminarPersona,
  actualizarPersona,
} from '@/modules/users/helpers/personaCliente'

export default {
  components: { FwbCheckbox, FwbModal, FwbButton, FwbToast, Modal, DataTable2 },
  data() {
    return {
      showAddModal: false,
      showEditModal: false,
      showDeleteModal: false,
      showSuccessToast: false,
      showWarningToast: false,
      showDeleteToast: false,
      esAdministrador: false,
      toggleActivo: true,
      messageToast: '',
      users: [],
      userRoles: [], 
      userSelected: {
        id: '',
        idKeycloak: '',
        nombre: '',
        apellido: '',
        correo: '',
        cedula: '',
        telefono: '',
        roles: [],
        activo: false
      },
      roles: [ROLES.PROPONENTE],
      rolesAutoridades: [ROLES.SECRETARIA,ROLES.DIRECTOR],
    }
  },
  async created() {
    await this.loadUsers();
  },
  mounted() {
    const authStore = useAuthStore();
    this.esAdministrador = authStore.tieneRol(ROLES.ADMINISTRADOR);
    this.userRoles = authStore.roles || []; // 👈 capturar roles actuales
  },
  methods: {
    async loadUsers() {
  try {
    const authStore = useAuthStore();
    const userRoles = authStore.user.roles || [];
    const response = await buscarTodosPersona();

    let filtrados = response.filter(user => {
      const rolesUsuario = user.roles || [];

      // Si el usuario actual es SECRETARIA → mostrar solo PROPONENTE
      if (userRoles.includes(ROLES.SECRETARIA)) {
        return rolesUsuario.includes(ROLES.PROPONENTE);
      }

      // Si el usuario actual es ADMINISTRADOR → mostrar PROPONENTES y SECRETARIAS
      if (userRoles.includes(ROLES.ADMINISTRADOR)) {
        return rolesUsuario.includes(ROLES.PROPONENTE) || rolesUsuario.includes(ROLES.SECRETARIA) || rolesUsuario.includes(ROLES.DIRECTOR) ;
      }

      // Otros roles no pueden ver nada
      return false;
    });

    this.users = filtrados.map(user => ({
      ...user,
      roles: [...user.roles]
    }));

  } catch (error) {
    console.error('Error cargando usuarios:', error);
  }
},
    async addUser() {
      try {
        await insertarPersona(this.userSelected);
        await this.loadUsers();
        this.showAddModal = false;
        this.resetUserSelected();
        this.showSuccess('¡Usuario añadido con éxito!');
      } catch (error) {
        this.showWarning('Error al agregar usuario:');
      }
    },
    async updateUser() {
      try {
        await actualizarPersona(this.userSelected.id, this.userSelected);
        await this.loadUsers();
        this.showEditModal = false;
        this.resetUserSelected();
        this.showSuccess('¡Usuario actualizado con éxito!');
      } catch (error) {
        this.showWarning('Error al actualizar usuario:');
      }
    },
    async deleteUser() {
      try {
        if (await eliminarPersona(this.userSelected.idKeycloak)) {
          await this.loadUsers();
          this.showDelete('¡Usuario eliminado con éxito!');
          this.showDeleteModal = false;
          this.resetUserSelected();
        } else {
          this.showWarning('El usuario no debe tener procesos activos');
        }
      } catch (error) {
        console.error('Error eliminando usuario:', error);
      }
    },
    openEditModal(user) {
      this.userSelected = {
        ...user,
        roles: [...user.roles]
      };
      this.showEditModal = true;
    },
    openDeleteModal(user) {
      this.userSelected = { ...user };
      this.showDeleteModal = true;
    },
    openAddModal() {
      this.resetUserSelected();
      this.showAddModal = true;
    },
    resetUserSelected() {
      this.userSelected = {
        nombre: '',
        apellido: '',
        correo: '',
        cedula: '',
        telefono: '',
        roles: [],
        activo: false
      };
    },
    validateForm() {
      const requiredFields = ['nombre', 'apellido', 'correo', 'cedula', 'telefono'];
      for (const field of requiredFields) {
        if (!this.userSelected[field]?.trim()) {
          this.showWarning(`El campo ${field} es obligatorio`);
          return false;
        }
      }

      const numericFields = { cedula: 'Cédula', telefono: 'Teléfono' };
      for (const [field, name] of Object.entries(numericFields)) {
        if (!/^\d{10}$/.test(this.userSelected[field])) {
          this.showWarning(`${name} debe tener exactamente 10 dígitos`);
          return false;
        }
      }

      if (this.userSelected.roles.length === 0) {
        this.showWarning('Debe seleccionar al menos un rol');
        return false;
      }

      return true;
    },
    validarDatosAddUser() {
      if (this.validateForm()) {
        this.addUser();
      }
    },
    validarDatosUpdateUser() {
      if (this.validateForm()) {
        this.updateUser();
      }
    },
    showDelete(message) {
      this.messageToast = message;
      this.showDeleteToast = true;
      setTimeout(() => (this.showDeleteToast = false), 4000);
    },
    showWarning(message) {
      this.messageToast = message;
      this.showWarningToast = true;
      setTimeout(() => (this.showWarningToast = false), 4000);
    },
    showSuccess(message) {
      this.messageToast = message;
      this.showSuccessToast = true;
      setTimeout(() => (this.showSuccessToast = false), 4000);
    },
    toggleRole(role, isChecked) {
      if (isChecked) {
        if (!this.userSelected.roles.includes(role)) {
          this.userSelected.roles.push(role);
        }
      } else {
        this.userSelected.roles = this.userSelected.roles.filter(r => r !== role);
      }
    },
    async handleToggleMostrarInactivos(mostrarInactivos) {
      this.toggleActivo = mostrarInactivos;
      const response = await buscarTodosPersona();

      const filtrados = response.filter(user => {
        const rolesUsuario = user.roles || [];

        if (this.userRoles.includes(ROLES.SECRETARIA)) {
          return user.activo === mostrarInactivos && rolesUsuario.includes(ROLES.PROPONENTE);
        }

        if (this.userRoles.includes(ROLES.ADMINISTRADOR)) {
          return user.activo === mostrarInactivos &&
            (rolesUsuario.includes(ROLES.PROPONENTE) || rolesUsuario.includes(ROLES.SECRETARIA));
        }

        return false;
      });

      this.users = filtrados.map(user => ({
        ...user,
        roles: [...user.roles]
      }));
    }
  },
  watch: {
    '$route.query.forceReload': async function () {
      await this.loadUsers();
    }
  }
}
</script>
