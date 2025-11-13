<template>
  <div class="p-16 flex items-center justify-center ">
    <div class="w-full max-w-full  rounded-xl shadow-xl overflow-hidden">
      <!-- Contenedor hero con imagen de fondo -->
      <div class="relative h-[600px] w-full">
        <!-- Imagen de la facultad - sustituye por tu imagen -->
        <img src="@/assets/facultad.webp" loading="lazy" alt="Facultad" class="w-full h-full object-cover" />

        <!-- Overlay con gradiente azul similar a tu imagen -->
        <div class="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-blue-800/60 flex items-center justify-center">
          <div class="text-center px-6 max-w-3xl">
            <h1 class="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Sistema de Gestión de Procesos de Diseño de una Maestría
            </h1>
            <p class="text-xl text-blue-100 mb-8">
              Bienvenido/a al Sistema SIGEPROCP
              <br>
              Realiza tu proceso de forma rápida y
              sencilla.
            </p>
            <button v-if="!hasRole(ROLES.ADMINISTRADOR)" @click="iniciarProceso"
              class="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-all duration-300 transform hover:scale-125 shadow-lg">
              Ir a procesos
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { useAuthStore } from '@/stores/authStore';
import { ROLES } from '@/constants/constants'

export default {
  data() {
    return {
        ROLES
    }
  },
  name: 'Home',
  computed: {
      //funcion para obtener y devolver los roles en una lista
      userRoles() {
          const authStore = useAuthStore();
          return authStore.user.roles || [];
      }
  },
  methods: {
    iniciarProceso() {
      this.$router.push({ name: 'Procesos' });
    },
    hasRole(role) {
      return this.userRoles.some(r =>
          r === role ||
          r === `ROLE_${role.toUpperCase()}` ||
          r.toLowerCase() === role.toLowerCase()
        );
      },
      hasAnyRole(roles) {
          return roles.some(role => this.hasRole(role));
    }
  }
}
</script>

<style>
/* Estilos personalizados adicionales */
.glass-effect {                   
  backdrop-filter: blur(5px);
  background-color: rgba(255, 255, 255, 0.1);
}
</style>