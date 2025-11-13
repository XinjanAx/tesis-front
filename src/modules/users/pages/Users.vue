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
      @submit="validarDatosAddUser"
    />

    <EditUserModal
      :show="showEditModal"
      :user="userSelected"
      :roles="roles"
      :rolesAutoridades="rolesAutoridades"
      :esAdministrador="esAdministrador"
      @close="showEditModal = false"
      @submit="validarDatosUpdateUser"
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
      const authStore = useAuthStore();
      const userRoles = authStore.user.roles || [];
      const response = await buscarTodosPersona();

      let filtrados = response.filter((user) => {
        const rolesUsuario = user.roles || [];
        if (userRoles.includes(ROLES.SECRETARIA)) {
          return rolesUsuario.includes(ROLES.PROPONENTE);
        }
        if (userRoles.includes(ROLES.ADMINISTRADOR)) {
          return rolesUsuario.some((r) =>
            [ROLES.PROPONENTE, ROLES.SECRETARIA, ROLES.DIRECTOR].includes(r)
          );
        }
        return false;
      });
      this.users = filtrados.map((u) => ({ ...u, roles: [...u.roles] }));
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
    async addUser() {
      await insertarPersona(this.userSelected);
      await this.loadUsers();
      this.showAddModal = false;
      this.showSuccess("¡Usuario añadido con éxito!");
    },
    async updateUser() {
      await actualizarPersona(this.userSelected.id, this.userSelected);
      await this.loadUsers();
      this.showEditModal = false;
      this.showSuccess("¡Usuario actualizado con éxito!");
    },
    async deleteUser() {
      if (await eliminarPersona(this.userSelected.idKeycloak)) {
        await this.loadUsers();
        this.showDeleteModal = false;
        this.showDelete("¡Usuario eliminado con éxito!");
      } else this.showWarning("El usuario no debe tener procesos activos");
    },
    validarDatosAddUser() {
      this.addUser();
    },
    validarDatosUpdateUser() {
      this.updateUser();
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
  },
};
</script>
