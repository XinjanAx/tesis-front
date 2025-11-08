import { usePasoProcesoStore } from '@/stores/pasoStore';
import { useProcesoStore } from '@/stores/procesoStore';
import { usePropuestaStore } from '@/stores/propuestaStore';


export function resetAllStores() {
    usePasoProcesoStore().$reset();
    useProcesoStore().$reset();
    usePropuestaStore().$reset();
}