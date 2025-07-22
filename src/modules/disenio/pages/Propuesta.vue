<template>
  <section class="mb-10">
    <div class="max-w-full mx-auto rounded-lg shadow-md text-gray-900 dark:text-white p-10 dark:bg-gray-800 dark:border-gray-700">
      <!-- Encabezado -->
      <h1 class="text-4xl font-bold text-center mb-4">Proceso de Diseño</h1>

      <div class="overflow-hidden relative mb-8">
        <BarraProgreso :currentStep="n" class="w-full" />
      </div>

      <!-- Sección de información principal -->
      <div class="mb-8">
        <h2 class="text-2xl font-medium mb-4">Paso 1. {{ datosVistaPropuesta.nombrePaso }}</h2>
        <p class="text-gray-900 dark:text-white">Responsable: {{ datosVistaPropuesta.responsable }}</p>
        <p class="text-gray-900 dark:text-white">Nombre: {{ datosVistaPropuesta.persona }}</p>
        <p class="text-gray-900 dark:text-white"><strong>Fecha inicial etapa:</strong> {{ formatFecha(datosVistaPropuesta.fechaInicio) }}</p>
      </div>

      <div v-if="showEsResponsablePaso">
        <PropProponente />
      </div>
      <div v-else>
        <PropOtros />
      </div>


    </div>
  </section>
</template>

<script>
import BarraProgreso from '@/modules/disenio/components/BarraProgreso.vue';
import { usePasoProcesoStore } from '@/stores/pasoStore';
import InstruccionesGenerales from '@/modules/disenio/components/InstruccionesGenerales.vue';
import DescargarFormularios from '@/modules/disenio/components/DescargarForm.vue';
import { useAuthStore } from "@/stores/authStore";
import { formatFecha } from '@/utils/dateUtils.js';
import PropProponente from '../components/paso1Documentacion/PropProponente.vue';
import PropOtros from '../components/paso1Documentacion/PropOtros.vue';

const pasoStore = usePasoProcesoStore();

export default {
  components: {
    BarraProgreso,
    InstruccionesGenerales,
    DescargarFormularios,
    PropProponente,
    PropOtros,
  },
  data() {
    return {
      showEsResponsablePaso: false,
      n: 1,
      datosVistaPropuesta: {
        responsable: '',
        observacion: '',
        nombrePaso: 'Registro de documentación',
        persona: '',
        descripcionEstado: '',
        fechaInicio: null,
        code:'',
      },
    };
  },
  mounted() {
    this.datosVistaPropuesta.responsable = pasoStore.paso.rol.charAt(0).toUpperCase() + pasoStore.paso.rol.slice(1);
    this.datosVistaPropuesta.fechaInicio = pasoStore.paso.fechaInicio;
    this.datosVistaPropuesta.persona =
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
    async esResponsablePaso(idResponsable) {
      this.showEsResponsablePaso = await this.authStore.validarResponsablePaso(idResponsable);
    },
  }
};
</script>
