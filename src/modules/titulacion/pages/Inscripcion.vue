<template>
  <div class=" mt-10 min-h-full dark:bg-gray-800 dark:border-gray-700 ">
    <div class="max-w-4xl mx-auto dark:text-white dark:bg-gray-800">
      <h1 class="text-4xl font-bold mb-6  text-gray-900 dark:text-white">Proceso de titulación</h1>

      <div class=" rounded-lg shadow-md p-6 dark:shadow-gray-900">
        <h2 class="text-xl font-bold text-gray-900 dark:text-white  dark:bg-gray-800 dark:border-gray-700 mb-6">
          Inscripción</h2>


        <div
          class="flex items-center p-4 mb-4 text-sm text-yellow-800 border border-yellow-300 rounded-lg bg-yellow-50 dark:bg-gray-800 dark:text-yellow-100 dark:border-yellow-800"
          role="alert">
          <div>
            <div>
              <svg class="shrink-0 inline w-4 h-4 me-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"
                fill="currentColor" viewBox="0 0 20 20">
                <path
                  d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z" />
              </svg>
              <span class="sr-only">Info</span>
              <span class="font-medium">¡Importante!</span>
            </div>

            <h6>Revise
              cuidadosamente los datos personales antes de
              inscribirse al
              proceso de titulación, en caso de
              encontrar algun error NO realice la inscripción y contacte a la Secretaria de Posgrado</h6>
          </div>
        </div>

        <!-- Tabla unificada de participantes -->
        <div class="mb-8 p-4  rounded-lg dark:bg-gray-800">
          <h3 class="text-lg font-semibold mb-2 dark:text-white dark:bg-gray-800 dark:border-gray-700">
            Participantes:</h3>
          <!-- <div class="border rounded-lg overflow-hidden "> -->
          <table class="min-w-full divide-y divide-gray-200 border rounded-lg overflow-hidden  ">
            <thead class="bg-gray-100 dark:bg-gray-700 dark:text-gray-100 ">
              <tr>
                <th class="px-4 py-3 text-left text-sm font-bold  text-gray-900 dark:text-white uppercase">
                  Nombres y
                  Apellidos</th>
                <th class="px-4 py-3 text-left text-sm font-bold text-gray-900 dark:text-white uppercase">Cédula</th>
                <th class="px-4 py-3 text-left text-sm font-bold text-gray-900 dark:text-white uppercase">Teléfono
                </th>
                <th class="px-4 py-3 text-left  text-sm font-bold text-gray-900 dark:text-white uppercase">Correo</th>
                <th v-if="isGroupSelected" class="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <!-- Usuario principal -->
              <tr>
                <td class="px-4 py-3 text-sm text-gray-700 font-medium">{{ usuarioLogeado.nombre }} {{
                  usuarioLogeado.apellido }}</td>

                <td class="px-4 py-3 text-sm text-gray-700">{{ usuarioLogeado.cedula }}</td>
                <td class="px-4 py-3 text-sm text-gray-700">{{ usuarioLogeado.telefono }}</td>
                <td class="px-4 py-3 text-sm text-gray-700">{{ usuarioLogeado.correo }}</td>
                <td v-if="isGroupSelected" class="px-4 py-3 text-sm text-gray-700"></td>
              </tr>

              <!-- Compañeros agregados (solo en modo grupal) -->
              <template v-if="isGroupSelected">
                <tr v-for="user in selectedUsers" :key="user.email">
                  <td class="px-4 py-3 text-sm text-gray-700">{{ user.name }} {{ user.apellido }}</td>
                  <td class="px-4 py-3 text-sm text-gray-700">{{ user.cedula }}</td>
                  <td class="px-4 py-3 text-sm text-gray-700">{{ user.telefono }}</td>
                  <td class="px-4 py-3 text-sm text-gray-700">{{ user.email }}</td>
                  <td class="px-4 py-3 text-right">
                    <button @click="removeUser(user)" class="text-red-500 hover:text-red-700 transition-colors text-sm">
                      Eliminar
                    </button>
                  </td>
                </tr>
              </template>
            </tbody>
          </table>
          <!-- </div> -->
        </div>


        <!-- Selección de tipo de proyecto -->
        <div class="mb-8 ">
          <h3 class="text-lg font-medium text-gray-700 mb-4 dark:text-white">Seleccione según corresponda:</h3>
          <div class="flex flex-col sm:flex-row gap-4">
            <button v-for="option in projectOptions" :key="option.value" @click="selectedProjectType = option.value"
              :class="[
                'flex-1 p-2 rounded-lg border-4 transition-all',
                selectedProjectType === option.value
                  ? 'border-blue-500 bg-blue-10 '
                  : 'border-gray-200 hover:border-blue-200'
              ]">
              <span class="block font-medium text-gray-700 dark:text-white ">{{ option.label }}</span>
              <span class="block text-sm text-gray-500 mt-1">{{ option.description }}</span>
            </button>
          </div>
        </div>

        <!-- Buscador y selección de compañeros (solo para grupal) -->
        <div v-if="isGroupSelected" class="flex justify-center">
          <div class="mb-2 w-full max-w-md">
            <div class="mb-4">
              <input v-model="searchQuery" type="text" placeholder="Buscar por nombre o email..."
                class="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
            </div>
            <!-- Lista de usuarios filtrados con scroll -->
            <div class="mb-6 ">
              <div class="border border-gray-200 rounded-lg overflow-hidden">
                <ul class="max-h-52 overflow-y-auto divide-y divide-gray-200">
                  <li v-for="user in filteredUsers" :key="user.email" @click="selectUser(user)"
                    class="flex items-center justify-between p-2 bg-white hover:bg-gray-100 transition cursor-pointer">
                    <div>
                      <span class="text-gray-700 text-sm">{{ user.name }} {{ user.apellido }}</span>

                      <span class="text-gray-500 text-sm block">{{ user.email }}</span>

                    </div>
                    <span v-if="isUserSelected(user)" class="text-blue-500">✓</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

        </div>

        <!-- Modal de validación al seleccionarse a sí mismo en grupal -->
        <fwb-modal v-if="showValidationModal" size="md" @close="showValidationModal = false">
          <template #body>
            <svg class="w-16 h-16 mx-auto text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            <div class="text-center">
              <h3 class="mt-5 mb-6 text-lg text-gray-500 dark:text-gray-400">{{ validationMessage }}</h3>
              <fwb-button @click="showValidationModal = false" color="light" size="lg">
                Cerrar
              </fwb-button>
            </div>
          </template>
        </fwb-modal>

        <!-- Modal de confirmación -->
        <fwb-modal v-if="showConfirmationModal" size="lg" @close="showConfirmationModal = false">
          <template #header>
            <h3 class="text-xl font-semibold dark:text-white">Advertencia</h3>
          </template>
          <template #body>
            <!-- Ícono de advertencia -->
            <svg class="w-16 h-16 mx-auto text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <div class="text-justify">
              <h3 class="mt-5 mb-6 text-lg  dark:text-gray-400">
                Antes de continuar, verifique los datos personales y la modalidad seleccionada.
                <br>
                (Si encuentra algún error en los datos "NO INICIE EL PROCESO" y contacte a Secretaria de Posgrado e
                informe el problema)
              </h3>
              <label class="mb-4 flex items-center text-left">
                <input type="checkbox" v-model="radioButtonConfirmation" value="true"
                  class="w-4 h-4 text-blue-600 bg-gray-250 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600">
                <span class="ml-2 text-base dark:text-gray-400">He revisado los datos, elegido la modalidad correcta y
                  estoy seguro que deseo continuar</span>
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

        <!-- Modal de Advertencia Ya tiene un proceso-->
        <Modal v-if="mostrarModalAdvertencia" :showWarning="mostrarModalAdvertencia" :tituloAdvertencia="'Advertencia'"
          :mensajeAdvertencia="mensajeError" @cerrar-modal="mostrarModalAdvertencia = false" />

        <!-- Botón de acción principal -->
        <button @click="inscribirProcesoTitulacion"
          class="w-full sm:w-auto px-8 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors">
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
import { inscripcionTitulacion } from '../helpers/TitulacionCliente'
import { listarPersonasPorRol, obtenerMisProcesos } from '@/modules/users/helpers/personaCliente';
import { ROLES } from '@/constants/constants';

import { useAuthStore } from '@/stores/authStore'

const authStore = useAuthStore()

export default {
  name: 'Inscripcion',
  components: {
    FwbModal, FwbButton, Modal
  },
  data: () => ({
    selectedProjectType: false,
    showValidationModal: false,
    showConfirmationModal: false,
    validationMessage: '',
    searchQuery: '',
    mostrarModalAdvertencia: false,
    radioButtonConfirmation: false,
    selectedUsers: [],
    usuarioLogeado: {},
    mensajeError: '',
    projectOptions: [
      {
        value: false,
        label: 'Individual',
        description: 'Para proyectos realizados por un solo maestrante'
      },
      {
        value: true,
        label: 'Grupal',
        description: 'Para procesos que involucren varios maestrantes'
      }
    ],
    allUsers: [],
    isLoading: false
  }),

  watch: {
    selectedProjectType(newVal) {
      if (newVal && this.allUsers.length === 0) {
        this.listarEstudiantes()
      }
    }
  },

  computed: {
    isGroupSelected() {
      return this.selectedProjectType
    },
    filteredUsers() {
      const query = this.searchQuery.toLowerCase()
      return this.allUsers.filter(user =>
        user.name.toLowerCase().includes(query) ||
        user.apellido.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query) ||
        String(user.telefono).toLowerCase().includes(query)
      )
    }
  },

  methods: {
    isUserSelected(user) {
      return this.selectedUsers.some(u => u.email === user.email)
    },

    selectUser(user) {
      if (this.selectedUsers.length >= 1) {
        this.showError('Puede agregar máximo 1 participante adicional')
        return
      }

      if (!this.isUserSelected(user)) {
        this.selectedUsers = [...this.selectedUsers, user]
      }
    },

    removeUser(userToRemove) {
      this.selectedUsers = this.selectedUsers.filter(user => user.email !== userToRemove.email)
    },

    async listarEstudiantes() {
      this.isLoading = true
      try {
        const listaEstudiantes = await listarPersonasPorRol(ROLES.ESTUDIANTE);
        //VALIDAR CORRECTAEMENTE  
        const listaFiltrada = listaEstudiantes.filter(estudiante => estudiante.id !== this.usuarioLogeado.id);
        this.allUsers = listaFiltrada.map(estudiante => ({
          name: estudiante.nombre,
          apellido: estudiante.apellido,
          cedula: estudiante.cedula,
          telefono: estudiante.telefono,
          email: estudiante.correo,
          id: estudiante.id
        }))
      } catch (error) {
        console.error('Error cargando estudiantes:', error)
      } finally {
        this.isLoading = false
      }
    },

    async inscribirProcesoTitulacion() {

      if (this.usuarioLogeado.activo === false) {
        this.showError('No puede iniciar el proceso de titulación porque no ha cumplido con los requisitos previos. Por favor, contacte a la Secretaría de Posgrados. (usuario inactivo)')
        return
      }
      if (this.isGroupSelected && this.selectedUsers.length < 1) {
        this.showError('Debe seleccionar al menos 1 participante adicional')
        return
      }
      const proceso = await obtenerMisProcesos(this.usuarioLogeado.id).then(response => response.find(proceso => proceso.requirienteId === this.usuarioLogeado.id))
      if (proceso) {
        this.mostrarModalAdvertencia = true
        this.mensajeError = 'Ya tienes un proceso de titulación en curso'
        return
      }

      this.showConfirmationModal = true
    },

    async confirmInscription() {

      try {

        this.showConfirmationModal = false
        const datasProcesoTitulacion = this.prepareDataTitulacion()
        //console.log('Datos del proceso de titulación:', datasProcesoTitulacion)
        !await inscripcionTitulacion(datasProcesoTitulacion) ? this.$router.push('/procesos') : this.showError('Error al realizar la inscripción')

      } catch (error) {
        console.error('Error en la inscripción:', error)
        this.showError('Error al realizar la inscripción front')
      }
    },

    prepareDataTitulacion() {

      return {
        grupo: this.selectedProjectType,
        idInvolucrados: this.isGroupSelected
          ? [...this.selectedUsers.map(user => user.id), this.usuarioLogeado.id]
          : [this.usuarioLogeado.id],
        requirienteId: this.usuarioLogeado.id,
        tipoProceso: "TITULACION",
        fechaInicio: new Date().toISOString().slice(0, 19),
        finalizado: false,

      }


    },

    showError(message) {
      this.validationMessage = message
      this.showValidationModal = true
    }
  },

  async mounted() {
    try {
      this.usuarioLogeado = await obtenerPersona(authStore.user.idKeycloak)
    } catch (error) {
      console.error("Error obteniendo datos personales:", error)
    }
  }
}

</script>

<style>
/* Personalización de la barra de scroll */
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