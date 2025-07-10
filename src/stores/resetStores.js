import { usePasoProcesoStore } from '@/stores/pasoStore';
import { useProcesoStore } from '@/stores/procesoStore';
import { usePropuestaStore } from '@/stores/propuestaStore';
import { useTitulacionStore } from '@/stores/titulacionStore';


export function resetAllStores() {
    usePasoProcesoStore().$reset();
    useProcesoStore().$reset();
    usePropuestaStore().$reset();
    useTitulacionStore().$reset();
}