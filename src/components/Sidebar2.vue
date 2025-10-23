<template>
    <aside id="default-sidebar"
        class="fixed top-0 md:top-12 left-0 z-40 w-64 h-screen pt-16 transition-transform -translate-x-full bg-white border-r border-gray-200 md:translate-x-0 dark:bg-gray-800 dark:border-gray-700"
        aria-label="Sidebar">
        <div class="h-full px-3 py-4 overflow-y-auto bg-gray-50 dark:bg-gray-800">
            <ul class="space-y-2 font-medium">
                <li>
                    <router-link :to="{ name: 'Inicio' }"
                        class="flex items-center p-2 text-gray-900 text-base rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group">
                        <svg class="flex-shrink-0 w-5 h-5 text-gray-500 transition duration-75 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white"
                            xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="gray-100" aria-hidden="true">
                            <path d="M3 9.75L12 3l9 6.75v9.75a1.5 1.5 0 0 1-1.5 1.5H4.5A1.5 1.5 0 0 1 3 19.5V9.75Z"
                                fill="currentColor" /> <!-- azul claro -->

                        </svg>

                        <span class="ml-3 text-base">Inicio</span>
                    </router-link>
                </li>

                <li v-if="hasAnyRole([ROLES.SECRETARIA, ROLES.ADMINISTRADOR])">
                    <router-link
                        :to="{ name: 'Usuarios', query: $route.name === 'Usuarios' ? { forceReload: Date.now() } : {} }" replace
                        class="flex items-center p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group">
                        <svg class="flex-shrink-0 w-5 h-5 text-gray-500 transition duration-75 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white"
                            aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor"
                            viewBox="0 0 20 18">
                            <path
                                d="M14 2a3.963 3.963 0 0 0-1.4.267 6.439 6.439 0 0 1-1.331 6.638A4 4 0 1 0 14 2Zm1 9h-1.264A6.957 6.957 0 0 1 15 15v2a2.97 2.97 0 0 1-.184 1H19a1 1 0 0 0 1-1v-1a5.006 5.006 0 0 0-5-5ZM6.5 9a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9ZM8 10H5a5.006 5.006 0 0 0-5 5v2a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-2a5.006 5.006 0 0 0-5-5Z" />
                        </svg>
                        <span class="ms-3">Usuarios</span>
                    </router-link>
                </li>

                <li v-if="hasAnyRole([ROLES.SECRETARIA, ROLES.ADMINISTRADOR])">
                    <router-link :to="{
                        name: 'Procesos', query: $route.name === 'Procesos' ? { forceReload: Date.now() } : {} }" replace
                        class="flex items-center p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group">

                        <svg class="flex-shrink-0 w-5 h-5 text-gray-500 transition duration-75 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white"
                            aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor"
                            viewBox="0 0 20 18">
                            <path d="M18 0H6a2 2 0 0 0-2 2h14v12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2Z" />
                            <path
                                d="M14 4H2a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2ZM2 16v-6h12v6H2Z" />
                        </svg>
                        <span class="ms-3">Tramites en proceso</span>
                    </router-link>
                </li>

                <li v-if="hasAnyRole([ROLES.PROPONENTE])">
                    <button type="button"
                        class="flex items-center w-full p-2 text-base text-gray-900 transition duration-75 rounded-lg group hover:bg-gray-100 dark:text-white dark:hover:bg-gray-700"
                        aria-controls="dropdown-procesos" data-collapse-toggle="dropdown-procesos">
                        <svg class="flex-shrink-0 w-5 h-5 text-gray-500 transition duration-75 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white"
                            aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor"
                            viewBox="0 0 16 20">
                            <path
                                d="M16 14V2a2 2 0 0 0-2-2H2a2 2 0 0 0-2 2v15a3 3 0 0 0 3 3h12a1 1 0 0 0 0-2h-1v-2a2 2 0 0 0 2-2ZM4 2h2v12H4V2Zm8 16H3a1 1 0 0 1 0-2h9v2Z" />
                        </svg>
                        <span class="flex-1 ms-3 text-left rtl:text-right whitespace-nowrap">Diseño</span>
                        <svg class="w-3 h-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none"
                            viewBox="0 0 10 6">
                            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="m1 1 4 4 4-4" />
                        </svg>
                    </button>
                    <ul id="dropdown-procesos" class="hidden py-2 space-y-2">
                        <li v-if="hasAnyRole([ROLES.PROPONENTE])">
                            <router-link :to="{ name: 'Inscripcion' }"
                                class="flex items-center w-full p-2 text-gray-900 transition duration-75 rounded-lg pl-8 group hover:bg-gray-100 dark:text-white dark:hover:bg-gray-700">
                                Generar Proceso
                            </router-link>
                        </li>
                        <li v-if="hasAnyRole([ROLES.PROPONENTE])">
                            <router-link
                                :to="{ name: 'Procesos', query: { forceReload: $route.name === 'Procesos' ? Date.now() : undefined } }"
                                class="flex items-center w-full p-2 text-gray-900 transition duration-75 rounded-lg pl-8 group hover:bg-gray-100 dark:text-white dark:hover:bg-gray-700">
                                Mis Procesos
                            </router-link>
                        </li>
                    </ul>
                </li>


            </ul>
        </div>
    </aside>
</template>
<script>
import { useAuthStore } from '@/stores/authStore';
import { initDrawers } from 'flowbite'
import { ROLES } from '@/constants/constants'


export default {
    name: 'Sidebar2',
    data() {
        return {
            ROLES
        }
    },

    mounted() {
        initDrawers();
    },
    computed: {
        //funcion para obtener y devolver los roles en una lista
        userRoles() {
            const authStore = useAuthStore();
            return authStore.user.roles || [];
        }
    },
    methods: {
        //verifica en la lista si el usuario tiene el rol y lo devuelve
        hasRole(role) {
            // Busca el rol con o sin prefijo ROLE_
            return this.userRoles.some(r =>
                r === role ||
                r === `ROLE_${role.toUpperCase()}` ||
                r.toLowerCase() === role.toLowerCase()
            );
        },
        //verifica si el usuario tiene alguno de los roles en la lista 
        // (se usa cuando mas de un rol tiene acceso a la misma funcionalidad)
        hasAnyRole(roles) {


            return roles.some(role => this.hasRole(role));
        }
    }
}
</script>
<style></style>