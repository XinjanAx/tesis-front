<template>
    <div class="relative overflow-x-auto shadow-md sm:rounded-lg">
        <!-- Search Bar -->
        <div class="flex flex-col md:flex-row justify-between items-center mt-4 ">
            <div class="pb-4">
                <label for="table-search" class="sr-only">Search</label>
                <div class="relative mt-1">
                    <div class="absolute inset-y-0 rtl:inset-r-0 start-0 flex items-center ps-3 pointer-events-none">
                        <svg class="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true"
                            xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z" />
                        </svg>
                    </div>
                    <input type="text" id="table-search" v-model="searchQuery"
                        class="block pt-2 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg w-80 bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                        placeholder="Buscar usuarios...">
                </div>
            </div>
            <div class="flex items-center mr-5">
                <span class="text-sm text-gray-700 dark:text-gray-400 mr-2">Mostrar:</span>
                <select v-model="entriesPerPage"
                    class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-1 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white">
                    <option v-for="option in pageOptions" :key="option" :value="option">{{ option }}</option>
                </select>
            </div>
        </div>

        <table class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
            <thead class="text-xs text-gray-700 uppercase bg-gray-300 dark:bg-gray-700 dark:text-gray-400">
                <tr>
                    <th v-for="titulo in titulosColumna" :key="titulo" class="px-6 py-3" scope="col">
                        <div class="flex items-center cursor-pointer" @click="sortTable(titulo)">
                            {{ titulo }}
                            <svg v-if="titulo !== 'Action'" class="w-3 h-3 ms-1.5"
                                :class="{ 'text-blue-600 dark:text-blue-400': sortBy === titulo }" aria-hidden="true"
                                xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24">
                                <path
                                    d="M8.574 11.024h6.852a2.075 2.075 0 0 0 1.847-1.086 1.9 1.9 0 0 0-.11-1.986L13.736 2.9a2.122 2.122 0 0 0-3.472 0L6.837 7.952a1.9 1.9 0 0 0-.11 1.986 2.074 2.074 0 0 0 1.847 1.086Zm6.852 1.952H8.574a2.072 2.072 0 0 0-1.847 1.087 1.9 1.9 0 0 0 .11 1.985l3.426 5.05a2.123 2.123 0 0 0 3.472 0l3.427-5.05a1.9 1.9 0 0 0 .11-1.985 2.074 2.074 0 0 0-1.846-1.087Z" />
                            </svg>
                        </div>

                    </th>
                    <th class="px-6 py-3 flex items-center justify-center ">Accion</th>
                </tr>
            </thead>
            <tbody>
                <!-- Cambiado items por sortedItems -->
                <tr v-for="(item, index) in paginatedItems" :key="index"
                    class="bg-white border-b text-sm dark:bg-gray-800 dark:border-gray-700 border-gray-200">
                    <td class="px-6 py-4">{{ item.apellido }} {{ item.nombre }}</td>
                    <td class="px-6 py-4">{{ item.cedula }}</td>
                    <td class="px-6 py-4">{{ item.correo }}</td>
                    <td class="px-6 py-4">
                        <label class="inline-flex items-center">
                            <input type="checkbox" class="sr-only peer" :checked="item.activo" disabled>
                            <div
                                class="relative w-11 h-6 bg-gray-200 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600 dark:peer-checked:bg-blue-600">
                            </div>
                            <span class="ms-3 text-sm font-medium text-gray-400 dark:text-gray-500">{{ item.activo ?
                                'Activo' : 'Inactivo' }}</span>
                        </label>
                    </td>
                    <td class="px-6 py-4 font-semibold">{{ item.roles.join(', ') }}</td>
                    <td class="px-6 py-4">
                        <div class="grid grid-cols-2">
                            <button @click="$emit('edit', item)"
                                class="font-medium text-blue-600 dark:text-blue-500 hover:underline">Edit</button>
                            <button @click="$emit('delete', item)"
                                class="ml-3 font-medium text-red-600 dark:text-red-500 hover:underline">Delete</button>
                        </div>
                    </td>
                </tr>
            </tbody>
        </table>

        <div class="flex flex-col md:flex-row justify-between items-center mt-4 p-4 bg-white dark:bg-gray-800">
            <div class="mb-4 md:mb-0">
                <span class="text-sm text-gray-700 dark:text-gray-400">
                    Mostrando {{ startEntry }} a {{ endEntry }} de {{ totalEntries }} registros
                </span>
            </div>

            <div class="flex items-center space-x-4">


                <div class="flex space-x-1">
                    <button @click="previousPage" :disabled="currentPage === 1"
                        class="px-3 py-1 rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-700 disabled:opacity-50">
                        &lt;
                    </button>

                    <button v-for="page in visiblePages" :key="page" @click="currentPage = page" :class="currentPage === page
                        ? 'bg-blue-500 text-white'
                        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-700'"
                        class="px-3 py-1 rounded-md">
                        {{ page }}
                    </button>

                    <button @click="nextPage" :disabled="currentPage === totalPages"
                        class="px-3 py-1 rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-700 disabled:opacity-50">
                        &gt;
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    props: {
        items: {
            type: Array,
            required: true,
            default: () => []
        },
    },
    data() {
        return {
            searchQuery: '',
            titulosColumna: ['Nombre', 'Cedula', 'Correo', 'Estado', 'Rol'],
            sortBy: null,
            sortDirection: 'asc',
            currentPage: 1,
            entriesPerPage: 5,
            pageOptions: [5, 10, 25, 50],
            maxVisiblePages: 5
        }
    },
    computed: {
        filteredItems() {

            if (!this.searchQuery) return this.items;

            const query = this.searchQuery.toLowerCase();
            return this.items.filter(item => {
                return (
                    item.nombre.toLowerCase().includes(query) ||
                    item.apellido.toLowerCase().includes(query) ||
                    item.cedula.includes(query) ||
                    item.correo.toLowerCase().includes(query) ||
                    item.roles.some(role => role.toLowerCase().includes(query))
                );
            });
        },
        sortedItems() {
            let itemsToSort = this.filteredItems;

            if (!this.sortBy) return itemsToSort;

            return [...itemsToSort].sort((a, b) => {
                const valueA = this.getSortValue(a);
                const valueB = this.getSortValue(b);

                if (valueA < valueB) return this.sortDirection === 'asc' ? -1 : 1;
                if (valueA > valueB) return this.sortDirection === 'asc' ? 1 : -1;
                return 0;
            });
        }, paginatedItems() {
            const start = (this.currentPage - 1) * this.entriesPerPage
            const end = start + this.entriesPerPage
            return this.sortedItems.slice(start, end)
        },

        totalEntries() {
            return this.sortedItems.length
        },

        totalPages() {
            return Math.ceil(this.totalEntries / this.entriesPerPage)
        },

        startEntry() {
            return Math.min((this.currentPage - 1) * this.entriesPerPage + 1, this.totalEntries)
        },

        endEntry() {
            return Math.min(this.currentPage * this.entriesPerPage, this.totalEntries)
        },

        visiblePages() {
            const half = Math.floor(this.maxVisiblePages / 2)
            let start = Math.max(this.currentPage - half, 1)
            const end = Math.min(start + this.maxVisiblePages - 1, this.totalPages)

            if (end - start + 1 < this.maxVisiblePages) {
                start = Math.max(end - this.maxVisiblePages + 1, 1)
            }

            return Array.from({ length: end - start + 1 }, (_, i) => start + i)
        }
    },
    watch: {
        entriesPerPage() {
            this.currentPage = 1
        },
        sortedItems() {
            if (this.currentPage > this.totalPages && this.totalPages > 0) {
                this.currentPage = this.totalPages
            }
        }
    },
    methods: {
        getSortValue(item) {
            switch (this.sortBy) { // Usar el valor exacto del header
                case 'Nombre':
                    return `${item.apellido} ${item.nombre}`.toLowerCase();
                case 'Cedula':
                    return item.cedula;
                case 'Correo':
                    return item.correo.toLowerCase();
                case 'Estado':
                    return item.activo ? 1 : 0;
                case 'Rol':
                    return item.roles.join(', ').toLowerCase();
                default:
                    return '';
            }
        },
        sortTable(header) {
            if (header === 'Action') return;

            if (this.sortBy === header) {
                this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
            } else {
                this.sortBy = header;
                this.sortDirection = 'asc';
            }
        },
        previousPage() {
            if (this.currentPage > 1) this.currentPage--
        },
        nextPage() {
            if (this.currentPage < this.totalPages) this.currentPage++
        }
    }
}
</script>