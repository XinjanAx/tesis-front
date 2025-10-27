<template>

    <div class="py-6 bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
        <div
            class="flex justify-between items-center mb-6 bg-white  dark:bg-gray-800 dark:border-gray-700 border-gray-200">
            <h2 class="text-xl font-semibold bg-white dark:bg-gray-800 dark:text-gray-400">
                Mis procesos</h2>
            <div class="flex gap-2 ">

                <div class="relative ">
                    <input v-model="searchQuery" type="text"
                        class="block ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg w-80 bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                        placeholder="Buscar Proceso">
                    <svg class="w-5 h-5 absolute left-3 top-2.5 text-gray-400" fill="none" stroke="currentColor"
                        viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </div>


                <div class="relative ">
                    <button @click="showFilters = !showFilters"
                        class="block items-center gap-2 px-4 py-2 border rounded-lg bg-gray-50 hover:bg-gray-50 transition-colors">
                        <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                        </svg>

                    </button>
                </div>

            </div>
        </div>

        <!-- Tabla de procesos -->
        <div class="relative overflow-x-auto shadow-md sm:rounded-lg ">
            <table class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                <thead class="text-xs text-gray-700 uppercase bg-gray-50  dark:bg-gray-700 dark:text-gray-200">
                    <tr class="">
                        <th class=" pl-4 py-3 w-24"> <span @click="sortTable('idProceso')"
                                class="inline-flex items-center justify-center cursor-pointer ">
                                <div>
                                    Id
                                    <br>
                                    proceso
                                </div>
                                <svg class=" h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"
                                    fill="currentColor" viewBox="0 0 24 24">
                                    <path
                                        d="M8.574 11.024h6.852a2.075 2.075 0 0 0 1.847-1.086 1.9 1.9 0 0 0-.11-1.986L13.736 2.9a2.122 2.122 0 0 0-3.472 0L6.837 7.952a1.9 1.9 0 0 0-.11 1.986 2.074 2.074 0 0 0 1.847 1.086Zm6.852 1.952H8.574a2.072 2.072 0 0 0-1.847 1.087 1.9 1.9 0 0 0 .11 1.985l3.426 5.05a2.123 2.123 0 0 0 3.472 0l3.427-5.05a1.9 1.9 0 0 0 .11-1.985 2.074 2.074 0 0 0-1.846-1.087Z" />
                                </svg>


                            </span>
                        </th>
                        <th class=" pl-10 py-3"><span @click="sortTable('fechaInicio')"
                                class="inline-flex items-center justify-center cursor-pointer">
                                <div>
                                    Fecha Inicio
                                </div>
                                <svg class="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"
                                    fill="currentColor" viewBox="0 0 24 24">
                                    <path
                                        d="M8.574 11.024h6.852a2.075 2.075 0 0 0 1.847-1.086 1.9 1.9 0 0 0-.11-1.986L13.736 2.9a2.122 2.122 0 0 0-3.472 0L6.837 7.952a1.9 1.9 0 0 0-.11 1.986 2.074 2.074 0 0 0 1.847 1.086Zm6.852 1.952H8.574a2.072 2.072 0 0 0-1.847 1.087 1.9 1.9 0 0 0 .11 1.985l3.426 5.05a2.123 2.123 0 0 0 3.472 0l3.427-5.05a1.9 1.9 0 0 0 .11-1.985 2.074 2.074 0 0 0-1.846-1.087Z" />
                                </svg>


                            </span>
                        </th>
                        <th class=" pl-10  py-3"> <span @click="sortTable('requiriente')"
                                class="inline-flex items-center justify-center cursor-pointer">
                                <div>
                                    Requiriente
                                </div>
                                <svg class="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"
                                    fill="currentColor" viewBox="0 0 24 24">
                                    <path
                                        d="M8.574 11.024h6.852a2.075 2.075 0 0 0 1.847-1.086 1.9 1.9 0 0 0-.11-1.986L13.736 2.9a2.122 2.122 0 0 0-3.472 0L6.837 7.952a1.9 1.9 0 0 0-.11 1.986 2.074 2.074 0 0 0 1.847 1.086Zm6.852 1.952H8.574a2.072 2.072 0 0 0-1.847 1.087 1.9 1.9 0 0 0 .11 1.985l3.426 5.05a2.123 2.123 0 0 0 3.472 0l3.427-5.05a1.9 1.9 0 0 0 .11-1.985 2.074 2.074 0 0 0-1.846-1.087Z" />
                                </svg>


                            </span>
                        </th>


                        <th class=" px-6 py-3"><span @click="sortTable('pasoActual')"
                                class="inline-flex items-center justify-center cursor-pointer marker:bg-pantone643">
                                <div>
                                    Paso Actual
                                </div>
                                <svg class="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"
                                    fill="currentColor" viewBox="0 0 24 24">
                                    <path
                                        d="M8.574 11.024h6.852a2.075 2.075 0 0 0 1.847-1.086 1.9 1.9 0 0 0-.11-1.986L13.736 2.9a2.122 2.122 0 0 0-3.472 0L6.837 7.952a1.9 1.9 0 0 0-.11 1.986 2.074 2.074 0 0 0 1.847 1.086Zm6.852 1.952H8.574a2.072 2.072 0 0 0-1.847 1.087 1.9 1.9 0 0 0 .11 1.985l3.426 5.05a2.123 2.123 0 0 0 3.472 0l3.427-5.05a1.9 1.9 0 0 0 .11-1.985 2.074 2.074 0 0 0-1.846-1.087Z" />
                                </svg>
                            </span>
                        </th>
                        <th class="w-36 text-center py-3"> <span @click="sortTable('estado')"
                                class="inline-flex items-center justify-center cursor-pointer">
                                <div>
                                    Estado
                                </div>
                                <svg class="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"
                                    fill="currentColor" viewBox="0 0 24 24">
                                    <path
                                        d="M8.574 11.024h6.852a2.075 2.075 0 0 0 1.847-1.086 1.9 1.9 0 0 0-.11-1.986L13.736 2.9a2.122 2.122 0 0 0-3.472 0L6.837 7.952a1.9 1.9 0 0 0-.11 1.986 2.074 2.074 0 0 0 1.847 1.086Zm6.852 1.952H8.574a2.072 2.072 0 0 0-1.847 1.087 1.9 1.9 0 0 0 .11 1.985l3.426 5.05a2.123 2.123 0 0 0 3.472 0l3.427-5.05a1.9 1.9 0 0 0 .11-1.985 2.074 2.074 0 0 0-1.846-1.087Z" />
                                </svg>
                            </span>
                        </th>


                        <th class=" pl-10 py-3"><span @click="sortTable('pasoActual')"
                                class="inline-flex items-center justify-center cursor-pointer">
                                <div>
                                    Mensaje
                                </div>
                                <svg class="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"
                                    fill="currentColor" viewBox="0 0 24 24">
                                    <path
                                        d="M8.574 11.024h6.852a2.075 2.075 0 0 0 1.847-1.086 1.9 1.9 0 0 0-.11-1.986L13.736 2.9a2.122 2.122 0 0 0-3.472 0L6.837 7.952a1.9 1.9 0 0 0-.11 1.986 2.074 2.074 0 0 0 1.847 1.086Zm6.852 1.952H8.574a2.072 2.072 0 0 0-1.847 1.087 1.9 1.9 0 0 0 .11 1.985l3.426 5.05a2.123 2.123 0 0 0 3.472 0l3.427-5.05a1.9 1.9 0 0 0 .11-1.985 2.074 2.074 0 0 0-1.846-1.087Z" />
                                </svg>
                            </span>
                        </th>
                        <th v-if="validarRol(ROL_SECRETARIA) && sortedprocesos[0].pasoActual === 'registro_propuesta'"
                            scope="col" class="px-6 py-3">ACCIÓN</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="(process, index) in sortedprocesos" :key="index" class="bg-white border-b group ">

                        <td class="py-4 whitespace-nowrap text-center align-middle">
                            {{ process.procesoId }}
                        </td>

                        <td class="pl-10 py-4 whitespace-nowrap ">{{ formatFecha(process.fechaInicio) }}</td>
                        <td class="pl-10  py-4 whitespace-nowrap ">{{ process.requirienteNombre }} {{
                            process.requirienteApellido }}</td>


                        <td class="px-6 py-4 whitespace-nowrap">{{ process.pasoActual }}</td>

                        <td class="py-6 font-semibold cursor-pointer relative group text-center flex items-center justify-center "
                            :class="process.estado === 'Corrigiendo' ? 'text-red-700' : process.estado === 'En curso' ? 'text-green-700' : 'text-blue-700'"
                            @click="selectRow(process)">
                            <span class="group-hover:hidden  whitespace-nowrap
                            block rounded-lg px-2"
                                :class="process.estado === 'Corrigiendo' ? 'bg-red-200' : process.estado === 'En curso' ? 'bg-green-200' : 'bg-blue-200'">
                                {{ process.estado === 'Corrigiendo' ? 'Rechazado' :
                                    process.estado === 'En curso' ? 'En proceso' : 'Finalizado' }}
                            </span>
                            <div class="hidden whitespace-nowrap
                                group-hover:block rounded-lg  bg-none hover:underline text-blue-600 ">

                                <span class="text-blue-600 font-medium flex items-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h4 mr-2" fill="none"
                                        viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                        <path stroke-linecap="round" stroke-linejoin="round"
                                            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                    </svg>
                                    Ver detalles
                                </span>
                            </div>
                        </td>


                        <td class="pl-10 py-5 whitespace-nowrap space-x-2 relative group">
                            <div v-if="process.responsablePasoId === $authStore.user.id"
                                class="flex items-center text-yellow-500 transition-opacity duration-200 animate-pulse ">
                                <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 mr-2" fill="none"
                                    stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round"
                                    stroke-linejoin="round">
                                    <circle cx="12" cy="12" r="10" />
                                    <path d="M12 6v6m0 4h.01" />
                                </svg>
                                <span>Usted es responsable de este paso</span>
                            </div>
                            <div v-else class="flex items-center transition-opacity duration-200 ">
                                <span>Usted <strong>no es responsable</strong> de este paso</span>
                            </div>

                        </td>
                        <td v-if="validarRol(ROL_SECRETARIA) && process.estado?.trim().toLowerCase() !== 'finalizado'" class="px-6 py-4 whitespace-nowrap">

                            <button @click.stop="initDelete(process.procesoId)"
                                class="flex items-center gap-2 text-white  transition-colors px-3 py-2 rounded-lg hover:bg-blue-700 bg-blue-500 ">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                                     xmlns="http://www.w3.org/2000/svg">
                                  <!-- Tapa -->
                                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M9 6V4a2 2 0 012-2h2a2 2 0 012 2v2" />

                                  <!-- Línea superior -->
                                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M3 6h18" />

                                  <!-- Cuerpo del bote -->
                                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />

                                  <!-- Líneas interiores -->
                                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M10 11v6M14 11v6" />
                                </svg>
                            </button>
                        </td>
                    </tr>


                </tbody>
            </table>

        </div>

        <!-- Ventana de confirmacion -->
        <fwb-modal v-if="showValidationModal" size="md" @close="showValidationModal = false">
            <template #body>
                <svg class="w-16 h-16 mx-auto text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                <div class="text-center">
                    <h3 class="mt-5 mb-6 text-lg text-gray-500 dark:text-gray-400">{{
                        validationMessage }}</h3>
                    <fwb-button @click="showValidationModal = false" color="light" size="lg">
                        Cerrar
                    </fwb-button>
                </div>
            </template>
        </fwb-modal>

<fwb-modal v-if="showConfirmationModal" size="md" @close="showConfirmationModal = false">
  <template #body>
    <svg
      class="w-16 h-16 mx-auto text-red-600"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <!-- Tapa -->
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
      <!-- Línea superior -->
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M3 6h18" />
      <!-- Cuerpo del bote -->
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
      <!-- Líneas interiores -->
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M10 11v6M14 11v6" />
    </svg>

    <div class="text-center">
      <h3 class="mt-5 mb-6 text-lg text-gray-500 dark:text-gray-400">
        ¿Está seguro que desea ELIMINAR este proceso?
      </h3>
      <div class="flex justify-center gap-4">
        <fwb-button @click="confirmarEliminarProceso" color="blue" size="lg">
          Confirmar
        </fwb-button>
        <fwb-button @click="showConfirmationModal = false" color="light" size="lg">
          Cancelar
        </fwb-button>
      </div>
    </div>
  </template>
</fwb-modal>

        <div class="mt-4 text-sm text-gray-500">
            Mostrando 1 a {{ filteredprocesos.length }} de {{ procesos.length }} registros
        </div>
    </div>
</template>

<script>

import { FwbButton, FwbModal } from 'flowbite-vue';
import { formatFecha } from '@/utils/dateUtils.js';
import { useAuthStore } from "@/stores/authStore";
import { useProcesoStore } from '@/stores/procesoStore';

const procesoStore = useProcesoStore();

export default {
    components: {
        FwbModal, FwbButton
    },
    emits: ['showDeleteModal', 'row-clicked'],
    props: {
        procesos: {
            type: Array,
            default: [],
            //required: true
        }
    },
    data() {
        return {
            searchQuery: '',
            selectedFilter: 'all',
            showFilters: false,
            showValidationModal: false,
            showConfirmationModal: false,
            sortKey: 'idProceso',
            sortDirection: 'asc',
            selectedProcessId: null,
            ROL_SECRETARIA: 'secretaria',
            ROL_PROPONENTE: 'proponente',

            filterableColumns: [

                { label: 'Fecha Inicio', value: 'date' },
                { label: 'Requiriente', value: 'requirienteCedula' },
                { label: 'Estado', value: 'status' },
                { label: 'Paso Actual', value: 'currentStep' },
                { label: 'Alerta', value: 'alert' },

            ],

        }
    },
    created() {

    },
    computed: {
        filteredHeaders() {
            const headers = [
                { key: 'procesoId', label: 'ID PROCESO' },
                { key: 'fechaInicio', label: 'FECHA INICIO' },
                { key: 'requirienteCedula   ', label: 'REQUIRIENTE' },
                { key: 'estado', label: 'ESTADO' },
                { key: 'pasoActual', label: 'PASO ACTUAL' },
                { key: 'alerta', label: 'ALERTA' },


            ];

            // Filtrar las columnas basadas en el rol
            return headers.filter(header => {
                return !header.requiereRol || this.validarRol(header.requiereRol);
            });
        },
        authStore() {
            return useAuthStore();
        },
        filteredprocesos() {
            return this.procesos.filter(process => {
                const searchLower = this.searchQuery.toLowerCase();
                return Object.keys(process).some(key => {
                    const value = process[key];
                    return String(value).toLowerCase().includes(searchLower);
                });
            });
        },
        sortedprocesos() {
            // Validar la clave de ordenamiento
            const validKey = this.validSortKeys.includes(this.sortKey)
                ? this.sortKey
                : 'procesoId';

            const modifier = this.sortDirection === 'desc' ? -1 : 1;

            return [...this.filteredprocesos].sort((a, b) => {
                let aValue = a[validKey];
                let bValue = b[validKey];

                // Lógica especial para la columna "alerta"
                if (validKey === 'alerta') {
                    aValue = a.responsablePasoId === this.authStore.user.id ? 1 : 0;
                    bValue = b.responsablePasoId === this.authStore.user.id ? 1 : 0;
                }

                if (aValue < bValue) return -1 * modifier;
                if (aValue > bValue) return 1 * modifier;
                return 0;
            });
        },
        validSortKeys() {
            return ['procesoId', 'fechaInicio', , 'requirienteCedula', 'estado', 'pasoActual', 'alerta'];
        }
    },
    methods: {
        formatFecha,
        validarRol(rol) {
            return this.authStore.tieneRol(rol);
        },

        sortTable(key) {
            if (this.sortKey === key) {
                this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
            } else {
                this.sortKey = key;
                this.sortDirection = 'asc';
            }
        },
        getSortableValue(value) {
            if (value === undefined || value === null) return '';
            // Mejor manejo de fechas
            if (typeof value === 'string' && !isNaN(Date.parse(value))) {
                return new Date(value).getTime();
            }
            if (typeof value === 'number') return value;
            return value.toString().toLowerCase();
        },

        initDelete(processId) {
            this.selectedProcessId = processId;
            this.showConfirmationModal = true;
        },

        confirmarEliminarProceso() {
            this.$emit('showDeleteModal', this.selectedProcessId);
            this.showConfirmationModal = false;
        },

        selectRow(process) {
            if (process.pasoActual) {  
            //guardo los datos del proceso General en store
            this.guardarProcesoStore(process);
            //tomas el idProceso de la fila de la tabla y en nombre del paso actual
            this.$emit('row-clicked', process.procesoId, process.pasoActual);
            }else{
                this.$router.push({ name: "Resumen" });
            }
        },
        guardarProcesoStore(proceso) {

            procesoStore.setRequirienteId(proceso.requirienteId);
        },



    }
}
</script>

<style scoped></style>