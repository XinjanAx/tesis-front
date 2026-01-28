<template>
  <section class="mb-10">
    <div class="max-w-full mx-auto rounded-lg shadow-md text-gray-900 dark:text-white p-10 dark:bg-gray-800 dark:border-gray-700">
      <!-- Encabezado -->
      <h1 class="text-4xl font-bold text-center mb-4 text-gray-900 dark:text-white">Desarrollo del programa y anexos</h1>

      <div class="overflow-hidden relative mb-8">
        <BarraProgreso :currentStep="n" class="w-full" />
      </div>

      <div class="mb-8 text-gray-900 dark:text-white">
        <h2 class="text-2xl font-medium mb-4">Paso {{ n }}. {{ datosVistaDoc.nombrePaso }}</h2>
        <p>Responsable: {{ datosVistaDoc.responsable }}</p>
        <p>Nombre: {{ datosVistaDoc.persona }}</p>
        <p><strong>Fecha inicial etapa:</strong> {{ formatFecha(datosVistaDoc.fechaInicio) }}</p>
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
import PropProponente from '../components/Propuesta.vue';
import PropOtros from '../components/VistaOtros.vue';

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
      n: 3,
      datosVistaDoc: {
        responsable: '',
        observacion: '',
        nombrePaso: 'Desarrollar el programa y anexos de la nueva maestría',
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
    async esResponsablePaso(idResponsable) {
      this.showEsResponsablePaso = await this.authStore.validarResponsablePaso(idResponsable);
    },
  }
};
</script>
