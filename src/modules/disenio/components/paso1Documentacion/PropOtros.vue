<template>
    <div class="mt-10 min-h-full dark:bg-gray-800 dark:border-gray-700">
        <div>
            <InformacionResponsable  
                :correo="correoResponsable"
                :telefono="telefResponsable" />
        </div>
        <div>
            <TablaSeguimientoProceso :logsProceso="logsProcesados" />
        </div>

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
}
</script>
