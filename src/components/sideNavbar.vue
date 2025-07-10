<template>
  <nav class="fixed top-0 z-50 w-full bg-pantone643 border-b border-gray-200 dark:bg-gray-800 dark:border-gray-700">
    <div class=" py-3 px-4 ">
      <div class="flex items-center justify-between">
        <div class="flex items-center justify-start rtl:justify-end">
          <button data-drawer-target="logo-sidebar" data-drawer-toggle="logo-sidebar" aria-controls="logo-sidebar"
            type="button"
            class="inline-flex items-center p-2 text-sm text-gray-200 rounded-lg md:hidden hover:text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600 ">

            <svg class="w-6 h-6" aria-hidden="true" fill="currentColor" viewBox="0 0 20 20"
              xmlns="http://www.w3.org/2000/svg">
              <path clip-rule="evenodd" fill-rule="evenodd"
                d="M2 4.75A.75.75 0 012.75 4h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 4.75zm0 10.5a.75.75 0 01.75-.75h7.5a.75.75 0 010 1.5h-7.5a.75.75 0 01-.75-.75zM2 10a.75.75 0 01.75-.75h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 10z">
              </path>
            </svg>
          </button>

          <a href="/" class="hidden md:flex items-center ">
            <!-- Logo solo visible en pantallas medianas en adelante -->
            <div class=" hidden sm:flex items-center justify-center ">
              <div class="absolute inset-y-0 left-4 w-52 h-full bg-azulclaro rounded-tr-full rounded-br-full"></div>
              <div
                class="absolute inset-y-0 left-0 w-52 h-full bg-gray-100 border-r-8 border-r-pantone1235 dark:bg-gray-500 rounded-tr-full rounded-br-full">
              </div>
              <img src="../assets/LogoCP_BN2.svg" class=" w-24 me-16 ml-10 relative z-10" alt="FlowBite Logo" />
            </div>
            <div class=" ml-8 items-start justify-center">
              <p class="md:text-lg  text-sm font-semibold text-white whitespace-nowrap">
                Facultad de Ingeniería y Ciencias Aplicadas
              </p>
              <p class="md:text-lg text-sm font-semibold text-white">
                Consejo de Posgrado
              </p>
            </div>
          </a>
        </div>

        <div class="flex items-center justify-center grid-cols-3">

          <ul class=" items-center hidden lg:flex lg:space-x-8">
            <li
              class=" bg-yellow-300 rounded px-1 md:mt-16  mt-10 text-xs md:text-sm text-gray-500 font-bold truncate mr-12"
              v-for="rol in usuario.roles" :key="rol">
              {{ rol }}
            </li>
          </ul>


          <!-- Toggle dark mode -->
          <div class="mr-6">
            <button id="theme-toggle" @click="toggleDarkMode" data-tooltip-target="tooltip-toggle" type="button"
              class="text-gray-200 inline-flex items-center justify-center dark:text-gray-200 hover:bg-gray-200 hover:text-gray-900 w-10 h-10 dark:hover:bg-gray-700 focus:outline-none focus:ring-4 focus:ring-gray-200 dark:focus:ring-gray-700 rounded-lg text-sm p-2.5">
              <svg id="theme-toggle-dark-icon" class="hidden w-4 h-4" aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 18 20">
                <path
                  d="M17.8 13.75a1 1 0 0 0-.859-.5A7.488 7.488 0 0 1 10.52 2a1 1 0 0 0 0-.969A1.035 1.035 0 0 0 9.687.5h-.113a9.5 9.5 0 1 0 8.222 14.247 1 1 0 0 0 .004-.997Z">
                </path>
              </svg>
              <svg id="theme-toggle-light-icon" class="w-4 h-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"
                fill="currentColor" viewBox="0 0 20 20">
                <path
                  d="M10 15a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0-11a1 1 0 0 0 1-1V1a1 1 0 0 0-2 0v2a1 1 0 0 0 1 1Zm0 12a1 1 0 0 0-1 1v2a1 1 0 1 0 2 0v-2a1 1 0 0 0-1-1ZM4.343 5.757a1 1 0 0 0 1.414-1.414L4.343 2.929a1 1 0 0 0-1.414 1.414l1.414 1.414Zm11.314 8.486a1 1 0 0 0-1.414 1.414l1.414 1.414a1 1 0 0 0 1.414-1.414l-1.414-1.414ZM4 10a1 1 0 0 0-1-1H1a1 1 0 0 0 0 2h2a1 1 0 0 0 1-1Zm15-1h-2a1 1 0 1 0 0 2h2a1 1 0 0 0 0-2ZM4.343 14.243l-1.414 1.414a1 1 0 1 0 1.414 1.414l1.414-1.414a1 1 0 0 0-1.414-1.414ZM14.95 6.05a1 1 0 0 0 .707-.293l1.414-1.414a1 1 0 1 0-1.414-1.414l-1.414 1.414a1 1 0 0 0 .707 1.707Z">
                </path>
              </svg>
              <span class="sr-only">Cambiar tema</span>
            </button>
            <div id="tooltip-toggle" role="tooltip"
              class="absolute z-10 inline-block px-3 py-2 text-sm font-medium text-white transition-opacity duration-300 bg-gray-700 rounded-lg shadow-sm tooltip opacity-0 invisible"
              data-popper-placement="top"
              style="position: absolute; inset: auto auto 0px 0px; margin: 0px; transform: translate(623px, -60px);">
              Cambiar tema
              <div class="tooltip-arrow" data-popper-arrow=""
                style="position: absolute; left: 0px; transform: translate(69px, 0px);"></div>
            </div>
          </div>

          <!-- User login -->
          <div>
            <button type="button"
              class="  w-10 h-10 rounded-full  focus:outline-none focus:ring-4 focus:ring-gray-300 dark:focus:ring-gray-600 hover:ring-4 hover:ring-gray-300"
              aria-expanded="false" data-dropdown-toggle="dropdown-user">
              <img class=" w-10 h-10 rounded-full" src="../assets/user-icon.svg" alt="user photo">
            </button>
            <div
              class="z-40 hidden my-4 text-base list-none bg-gray-50 divide-y divide-gray-100 rounded shadow dark:bg-gray-700 dark:divide-gray-600"
              id="dropdown-user">
              <div class="px-4 py-3" role="none">

                <p class="text-sm mb-2 text-gray-900 dark:text-white" role="none">
                  <span class="font-semibold">Usuario: </span> {{ usuario.nombre }}
                </p>

                <!-- <p class="text-sm mb-2 font-medium text-gray-900 truncate dark:text-gray-300" role="none">
                  <span class="font-semibold">Correo: </span> {{ usuario.email }}
                </p> -->

                <div class="text-sm  mb-2 text-gray-900 truncate dark:text-gray-300" v-for="rol in usuario.roles"
                  :key="rol">
                  <span class="font-semibold">Rol: </span> {{ rol }}
                </div>
              </div>
              <ul class="text-center" role="none">
                <a href="#" @click.prevent="cerrarSesion()"
                  class="flex items-center justify-center gap-2 px-4 py-2 text-sm font-bold text-red-700 hover:bg-red-200 dark:text-gray-300 dark:hover:bg-gray-600 dark:hover:text-white rounded-md transition-colors"
                  role="menuitem">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M17 16L21 12M21 12L17 8M21 12L7 12M13 16V17C13 18.6569 11.6569 20 10 20H6C4.34315 20 3 18.6569 3 17V7C3 5.34315 4.34315 4 6 4H10C11.6569 4 13 5.34315 13 7V8"
                      stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                  <span>Cerrar sesión</span>
                </a>
              </ul>
            </div>
          </div>


        </div>



      </div>
    </div>
  </nav>

  <!-- <SidebarOld id="logo-sidebar"></SidebarOld> -->
  <Sidebar2 id="logo-sidebar"></Sidebar2>
  <!-- <Sidebar id="logo-sidebar"></Sidebar> -->
</template>
<script>

import { FwbNavbar, FwbSidebar, FwbSidebarItem } from 'flowbite-vue'
//import SidebarOld from './SidebarOld.vue';
//import Sidebar from './Sidebar.vue';
import { initDrawers, initFlowbite, initTooltips } from 'flowbite';
import { useDarkModeStore } from '@/stores/store';
import { mapState, mapActions } from 'pinia';
import Sidebar2 from './Sidebar2.vue';
import { resetAllStores } from '@/stores/resetStores';
export default {
  name: 'sideNavbar',
  components: {
    FwbNavbar, FwbSidebar, FwbSidebarItem, Sidebar2
  },
  data() {
    return {
      usuario: {
        nombre: null,
        email: null
      }

    }
  },
  computed: {
    ...mapState(useDarkModeStore, ['darkMode'])
  },
  methods: {
    ...mapActions(useDarkModeStore, ['toggleDarkMode']),
    cerrarSesion() {
      resetAllStores();
      this.$authStore.logout();
    }
  },

  mounted() {
    initFlowbite();
    initTooltips();
    this.usuario.nombre = this.$authStore.user.username;
    this.usuario.email = this.$authStore.user.email;
    this.usuario.roles = this.$authStore.user.roles;

  }

}
</script>
<style lang="">

</style>