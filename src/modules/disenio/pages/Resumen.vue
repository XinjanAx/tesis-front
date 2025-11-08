<template>
    <div class="mt-10 min-h-full dark:bg-gray-800 dark:border-gray-700">
        <div>
            <TablaSeguimientoProceso :logsProceso="logsProcesados" />
        </div>

    </div> 
</template>

<script>
import TablaSeguimientoProceso from '@/modules/procesos/components/TablaSeguimientoLogs.vue'
import InformacionResponsable from '@/modules/procesos/components/InformacionResponsable.vue';
import { useProcesoStore } from '@/stores/procesoStore';
import { obtenerLogFiltrado } from '@/modules/procesos/helpers/logsProcesoCliente'

const procesoStore = useProcesoStore();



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
;
        
        this.logsProceso = await obtenerLogFiltrado(procesoStore.getProcesoId());
    },
    computed: {
        logsProcesados() {
          return this.logsProceso;
        }
    },
}
</script>
