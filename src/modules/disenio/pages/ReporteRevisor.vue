<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-800 dark:border-gray-700">
    <div
      class="max-w-full mx-auto rounded-lg shadow-md text-gray-900 dark:text-white bg-gray-50 p-10 dark:bg-gray-800 dark:border-gray-700">
      <h1 class="text-4xl font-bold text-center mb-4">Proceso de titulación</h1>
      <div class="overflow-hidden relative mb-8">
        <BarraProgreso :currentStep="4" class="w-full" />
      </div>

      <div class="mb-8">
        <h2 class="text-2xl font-medium mb-4">Paso 4. Revisión de reporte</h2>
        <p class="text-gray-900 dark:text-white">Responsable: {{ responsable }}</p>
        <p class="text-gray-900 dark:text-white">Fecha inicial etapa: {{
          formatFecha(datosVistaRevIdoneidad.fechaInicio) }}</p>
      </div>

      <div class="mb-8">
        <label for="link-informe" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
          1. Link del informe enviado por el docente revisor
        </label>
        <a :href="linkInforme" target="_blank"
          class="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300">
          {{ linkInforme }}
        </a>
      </div>

      <!-- Evaluación del informe -->
      <div class="mb-8">
        <label class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">2. Evaluación del informe
          (Seleccione según corresponda)</label>
        <div class="flex items-center space-x-4">
          <label class="flex items-center">
            <input type="radio" v-model="evaluacionInforme" value="positivo" class="mr-2">
            <span>Informe positivo</span>
          </label>
          <label class="flex items-center">
            <input type="radio" v-model="evaluacionInforme" value="revisiones" class="mr-2">
            <span>Informe con revisiones</span>
          </label>
        </div>
      </div>

      <!-- Campo para subir link del informe positivo (solo si se selecciona "Informe positivo") -->
      <div v-if="evaluacionInforme === 'positivo'" class="mb-8">
        <label for="link-informe-positivo" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
          3. Inserte el link del reporte de informe positivo
        </label>
        <input v-model="linkInformePositivo" type="url" id="link-informe-positivo"
          class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
          placeholder="https://onedrive.com/ejemplo/carpeta/informe-positivo">
      </div>

      <!-- Botón para enviar al Consejo de Posgrado -->
      <div v-if="evaluacionInforme === 'positivo'" class="mb-8">
        <button @click="enviarAlConsejo"
          class="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline">
          Enviar al Consejo de Posgrado
        </button>
      </div>

      <!-- Campo para subir link del informe con revisiones (solo si se selecciona "Informe con revisiones") -->
      <div v-if="evaluacionInforme === 'revisiones'" class="mb-8">
        <label for="link-informe-revisiones" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
          3. Inserte el link del informe con observaciones negativas
        </label>
        <input v-model="linkInformeRevisiones" type="url" id="link-informe-revisiones"
          class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
          placeholder="https://onedrive.com/ejemplo/carpeta/informe-revisiones">
      </div>

      <!-- Botón para enviar al estudiante a corregir -->
      <div v-if="evaluacionInforme === 'revisiones'" class="mb-8">
        <button @click="enviarAlEstudiante"
          class="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline">
          Enviar al estudiante a corregir
        </button>
      </div>

      <!-- Modal de Advertencia -->
      <Modal :showWarning="showWarningEmptyUrl" :tituloAdvertencia="'URL requerido'"
        :mensajeAdvertencia="warningMessage" @cerrar-modal="showWarningEmptyUrl = false" />

      <!-- Modal confirmación envío al Consejo de Posgrado -->
      <Modal :showConfirmacion="showConfirmConsejo"
        :mensajeConfirmacion="'¿Está seguro de enviar el informe positivo al Consejo de Posgrado?'"
        @cerrar-modal="showConfirmConsejo = false" @confirmar-accion="handleConfirmConsejo" />

      <!-- Modal confirmación envío al estudiante -->
      <Modal :showConfirmacion="showConfirmEstudiante"
        :mensajeConfirmacion="'¿Está seguro de enviar el informe con revisiones al estudiante?'"
        @cerrar-modal="showConfirmEstudiante = false" @confirmar-accion="handleConfirmEstudiante" />

      <!-- Modal éxito envío al Consejo de Posgrado -->
      <Modal :showExito="showSuccessConsejo"
        :mensajeExito="'El informe positivo ha sido enviado al Consejo de Posgrado.'"
        @cerrar-modal="showSuccessConsejo = false" />

      <!-- Modal éxito envío al estudiante -->
      <Modal :showExito="showSuccessEstudiante"
        :mensajeExito="'El informe con revisiones ha sido enviado al estudiante.'"
        @cerrar-modal="showSuccessEstudiante = false" />
    </div>
  </div>
</template>

<script>
import BarraProgreso from '../components/BarraProgreso.vue';
import Modal from '@/modules/titulacion/components/Modal.vue';
import { formatFecha } from '@/utils/dateUtils.js';
import { validarInicializacion } from '@/utils/dataValidationUtils';

import { insertarCarpetaDocumento, actualizarUrlDocumentoPaso, obtenerUrlDocumentoPaso } from '@/modules/procesos/helpers/carpetaDocumentoCliente';
import { asignarResponsablePaso, actualizarPaso } from '../../procesos/helpers/pasosProcesoCliente';

import { usePasoProcesoStore } from '@/stores/pasoStore';
const pasoStore = usePasoProcesoStore();

export default {
  components: {
    BarraProgreso,
    Modal,
  },

  data() {
    return {
      // Variables para control de vistas
      showConfirmConsejo: false,
      showConfirmEstudiante: false,
      showWarningEmptyUrl: false,
      showSuccessConsejo: false,
      showSuccessEstudiante: false,
      warningMessage: '',

      // Datos del paso / proceso
      responsable: 'Secretaría de Posgrado',
      linkInforme: 'https://onedrive.com/ejemplo/carpeta/informe', // Link del informe enviado por el docente revisor
      evaluacionInforme: null, // Estado de la evaluación (positivo o revisiones)
      linkInformePositivo: '', // Link del informe positivo
      linkInformeRevisiones: '', // Link del informe con revisiones

      datosVistaRevIdoneidad: {
        responsable: 'Secretaría de Posgrado',
        fechaInicio: null,
        urlInformeRevisor: '',
        urlInformePositivo: '',
        linkInformeConObservaciones: '', // Link del informe con revisiones
      },

    };
  },

  created() {

    if (this.validarInicializacion(pasoStore.getResponsableIdPaso(), pasoStore.getPasoId())) {

this.inicializarDatos();

}


  },

  computed: {

    authStore() {
      return useAuthStore();
    },

  },

  methods: {
    formatFecha,
    validarInicializacion,
    // Acceso al store de autenticación para validar roles
    validarRol(rol) {
      return this.authStore.tieneRol(rol);
    },
    validarRoles(roles) {
      return this.authStore.tieneAlgunRol(roles);
    },

    async inicializarDatos() {



    },


    // Métodos para Consejo de Posgrado
    enviarAlConsejo() {
      if (!this.validarUrl(this.linkInformePositivo)) {
        this.warningMessage = 'Por favor, ingrese el URL del informe positivo';
        this.showWarningEmptyUrl = true;
        return;
      }
      this.showConfirmConsejo = true;
    },

    handleConfirmConsejo() {
      this.showConfirmConsejo = false;
      // Aquí iría la lógica de envío real
      this.showSuccessConsejo = true;
    },



    // Métodos para Estudiante
    enviarAlEstudiante() {
      if (!this.validarUrl(this.linkInformeRevisiones)) {
        this.warningMessage = 'Por favor, ingrese el URL del informe con revisiones';
        this.showWarningEmptyUrl = true;
        return;
      }
      this.showConfirmEstudiante = true;
    },

    handleConfirmEstudiante() {
      this.showConfirmEstudiante = false;
      // Aquí iría la lógica de envío real
      this.showSuccessEstudiante = true;
    },

    // Método para validar el URL
    validarUrl(url) {
      return url && url.trim() !== '';
    },
  },
};
</script>

<style>
/* Puedes agregar estilos personalizados aquí si es necesario */
</style>