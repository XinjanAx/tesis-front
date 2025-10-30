<template>
    <div class="mt-10 min-h-full dark:bg-gray-800 dark:border-gray-700">
        <div>
            <InformacionResponsable  
                :correo="correoResponsable"
                :telefono="telefResponsable" />
        </div>
        <div class="mb-4">
            <TablaSeguimientoProceso :logsProceso="logsProcesados" />
        </div>
        <button
            @click="volverADoc"
            class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800">
            Atrás
      </button>
    </div> 
</template>

<script>
import TablaSeguimientoProceso from '@/modules/procesos/components/TablaSeguimientoLogs.vue'
import InformacionResponsable from '@/modules/procesos/components/InformacionResponsable.vue';
import { usePasoProcesoStore } from '@/stores/pasoStore';
import { obtenerLogFiltrado } from '@/modules/procesos/helpers/logsProcesoCliente'

const pasoStore = usePasoProcesoStore();

export default {
    components: {
        TablaSeguimientoProceso,
        InformacionResponsable,
    },
    data(){
        return{
            logsProceso: [],
            correoResponsable:'',
            telefResponsable:'',
        }
    },
    async created(){
        this.logsProceso = await obtenerLogFiltrado(pasoStore.getProcesoId());
        this.correoResponsable = pasoStore.getCorreoResponsable();
        this.telefResponsable = pasoStore.getTelefonoResponsable();
    },
    computed: {
        logsProcesados() {
          return this.logsProceso;
        }
    },
    methods:{
        volverADoc() {
      this.$router.push({ name: 'Procesos' });
        },
    }
}
</script>
