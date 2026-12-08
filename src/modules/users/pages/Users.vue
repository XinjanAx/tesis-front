<template>
  <div>
    <!-- Encabezado -->
    <div class="p-4 bg-white border-b border-gray-200 dark:bg-gray-800 dark:border-gray-700">
      <div class="flex justify-between items-center">
        <h1 class="text-2xl font-semibold dark:text-white">Usuarios</h1>
        <button
          @click="openAddModal"
          class="inline-flex items-center px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700"
        >
          + Añadir usuario
        </button>
      </div>
    </div>

    <!-- Tabla -->
    <DataTable2
      :items="users"
      @edit="openEditModal"
      @delete="openDeleteModal"
      @toggleMostrarInactivos="handleToggleMostrarInactivos"
    />

    <!-- Modales -->
    <AddUserModal
      :show="showAddModal"
      :user="userSelected"
      :roles="roles"
      :rolesAutoridades="rolesAutoridades"
      :esAdministrador="esAdministrador"
      @close="showAddModal = false"
      @submit="validarDatosAddUser($event)"
    />

    <EditUserModal
      :show="showEditModal"
      :user="userSelected"
      :roles="roles"
      :rolesAutoridades="rolesAutoridades"
      :esAdministrador="esAdministrador"
      @close="showEditModal = false"
      @submit="validarDatosUpdateUser($event)"
    />

    <DeleteUserModal
      :show="showDeleteModal"
      @close="showDeleteModal = false"
      @confirm="deleteUser"
    />

    <!-- Toasters -->
    <fwb-toast
      v-if="showWarningToast"
      type="warning"
      class="fixed top-32 right-4 z-50 animate-slide-in-right bg-red-300"
    >
      {{ messageToast }}
    </fwb-toast>

    <fwb-toast
      v-if="showSuccessToast"
      type="success"
      class="fixed top-32 right-4 z-50 animate-slide-in-right bg-green-200"
    >
      {{ messageToast }}
    </fwb-toast>

    <fwb-toast
      v-if="showDeleteToast"
      type="success"
      class="fixed top-32 right-4 z-50 animate-slide-in-right bg-red-300"
    >
      {{ messageToast }}
    </fwb-toast>
  </div>
</template>

<script>
import { FwbToast } from "flowbite-vue";
import { ROLES } from "@/constants/constants";
import DataTable2 from "../components/DataTable2.vue";
import AddUserModal from "../components/AddUserModal.vue";
import EditUserModal from "../components/EditUserModal.vue";
import DeleteUserModal from "../components/DeleteUserModal.vue";
import { useAuthStore } from "@/stores/authStore";

import {
  insertarPersona,
  buscarTodosPersona,
  eliminarPersona,
  actualizarPersona,
} from "@/modules/users/helpers/personaCliente";

export default {
  components: {
    DataTable2,
    AddUserModal,
    EditUserModal,
    DeleteUserModal,
    FwbToast,
  },

  data() {
    return {
      users: [],
      userSelected: {},
      showAddModal: false,
      showEditModal: false,
      showDeleteModal: false,
      showSuccessToast: false,
      showWarningToast: false,
      showDeleteToast: false,
      messageToast: "",
      roles: [ROLES.PROPONENTE],
      rolesAutoridades: [ROLES.SECRETARIA, ROLES.DIRECTOR],
      esAdministrador: false,
      userRoles: [],
    };
  },

  async created() {
    await this.loadUsers();
  },

  mounted() {
    const authStore = useAuthStore();
    this.esAdministrador = authStore.tieneRol(ROLES.ADMINISTRADOR);
    this.userRoles = authStore.user.roles || [];
  },

  methods: {
    async loadUsers() {
      try {
        const response = await buscarTodosPersona();
        const filtrados = response.filter(user => {
          return !(user.roles || []).includes(ROLES.ADMINISTRADOR);
        });

        this.users = filtrados.map(u => ({ ...u, roles: [...u.roles] }));
      } catch (error) {
        this.showWarning("Error al cargar usuarios");
      }
    },

    openAddModal() {
      this.userSelected = {
        nombre: "",
        apellido: "",
        correo: "",
        cedula: "",
        telefono: "",
        roles: [],
        activo: false,
      };
      this.showAddModal = true;
    },

    openEditModal(user) {
      this.userSelected = { ...user, roles: [...user.roles] };
      this.showEditModal = true;
    },

    openDeleteModal(user) {
      this.userSelected = { ...user };
      this.showDeleteModal = true;
    },

    async addUser(usuarioNuevo) {
      try {
        const result = await insertarPersona(usuarioNuevo);

        await this.loadUsers();
        this.showAddModal = false;
        this.showSuccess("¡Usuario añadido con éxito!");
      } catch (error) {
        this.showWarning(this.extraerMensajeError(error, "Error al agregar usuario"));
      }
    },


async updateUser(usuarioEditado) {
  try {
    const result = await actualizarPersona(usuarioEditado.id, usuarioEditado);
    
    await this.loadUsers();
    this.showEditModal = false;
    this.showSuccess("¡Usuario actualizado con éxito!");
    return result;
  } catch (error) {
    this.showWarning(this.extraerMensajeError(error, "Error al actualizar usuario"));
  }
},

    async deleteUser() {
      try {
        const ok = await eliminarPersona(this.userSelected.idKeycloak);

        if (!ok) {
          this.showWarning("El usuario no debe tener procesos activos");
          return;
        }

        await this.loadUsers();
        this.showDeleteModal = false;
        this.showDelete("¡Usuario eliminado con éxito!");
      } catch {
        this.showWarning("Error al eliminar usuario");
      }
    },

    validarDatosAddUser(usuarioNuevo) {
      this.addUser(usuarioNuevo);
    },

    validarDatosUpdateUser(usuarioEditado) {
      this.updateUser(usuarioEditado);
    },

    showSuccess(msg) {
      this.toast("showSuccessToast", msg);
    },
    showWarning(msg) {
      this.toast("showWarningToast", msg);
    },
    showDelete(msg) {
      this.toast("showDeleteToast", msg);
    },

    toast(type, msg) {
      this.messageToast = msg;
      this[type] = true;
      setTimeout(() => (this[type] = false), 3000);
    },

    async handleToggleMostrarInactivos() {
      await this.loadUsers();
    },

    extraerMensajeError(error, mensajePorDefecto) {
      const data = error.response && error.response.data;

      if (typeof data === "string") return data;
      if (data && typeof data.message === "string") return data.message;

      return mensajePorDefecto;
    },
  },
};
</script>
