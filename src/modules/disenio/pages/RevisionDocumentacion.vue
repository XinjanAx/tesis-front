<template>
  <div class="mt-10 min-h-full dark:bg-gray-800 dark:border-gray-700">
      <h1 class="text-4xl font-bold text-center mb-4">Proceso de Diseño</h1>

      <div class="overflow-hidden relative mb-8">
        <BarraProgreso :currentStep="n" class="w-full" />
      </div>
      <div class="mb-8">
        <h2 class="text-2xl font-medium mb-4">Paso {{ n }}. {{ datosVistaDoc.nombrePaso }}</h2>
        <p class="text-gray-900 dark:text-white">Responsable: {{ datosVistaDoc.responsable }}</p>
        <p class="text-gray-900 dark:text-white">Nombre: {{ datosVistaDoc.persona }}</p>
        <p class="text-gray-900 dark:text-white"><strong>Fecha inicial etapa:</strong> {{ formatFecha(datosVistaDoc.fechaInicio) }}</p>
      </div>

      <div v-if="showEsResponsablePaso">
        <RevSecretaria />
      </div>
      <div v-else>
        <RevOtros-otros/>
      </div>

  </div>
</template>

<script>
import BarraProgreso from '../components/BarraProgreso.vue';

import TablaSeguimientoPaso from '../components/TablaSeguimiento.vue';

import { formatFecha } from '@/utils/dateUtils.js';
import { useAuthStore } from "@/stores/authStore";
import { usePasoProcesoStore } from '@/stores/pasoStore';
import RevOtros from '../components/paso2RevisionSec/RevOtros.vue';
import RevSecretaria from '../components/paso2RevisionSec/RevSecretaria.vue';

const pasoStore = usePasoProcesoStore();

export default {
  components: {
    BarraProgreso,
    TablaSeguimientoPaso,
    RevOtros,
    RevSecretaria
  },

  data() {
    return {
      showEsResponsablePaso: false,
      n: 2,
      datosVistaDoc: {
        responsable: '',
        observacion: '',
        nombrePaso: 'Revisión de documentación',
        persona: '',
        descripcionEstado: '',
        fechaInicio: null,
        code:'',
      },

    };
  },
  mounted() {
    this.datosVistaDoc.responsable = pasoStore.paso.rol.charAt(0).toUpperCase() + pasoStore.paso.rol.slice(1);
    this.datosVistaDoc.fechaInicio = pasoStore.paso.fechaInicio;
    this.datosVistaDoc.persona =
      pasoStore.getNombreResponsable().charAt(0).toUpperCase() + pasoStore.getNombreResponsable().slice(1) + ' ' +
      pasoStore.getApellidoResponsable().charAt(0).toUpperCase() + pasoStore.getApellidoResponsable().slice(1);  
    this.esResponsablePaso(pasoStore.getResponsableIdPaso());
  },


  computed: {

    authStore() {
      return useAuthStore();
    },


  },
  methods: {
    formatFecha,
     // Acceso al store de autenticación para validar roles
    validarRol(rol) {
      return this.authStore.tieneRol(rol);
    },
    validarRoles(roles) {
      return this.authStore.tieneAlgunRol(roles);
    },
    async esResponsablePaso(idResponsable) {
      this.showEsResponsablePaso = await this.authStore.validarResponsablePaso(idResponsable);
    },
  },
};
</script>
