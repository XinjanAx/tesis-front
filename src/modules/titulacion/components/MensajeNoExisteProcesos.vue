<template>
    <div class="md:mt-48 mt-20 md:mb-28 relative min-h-[300px] md:min-h-0 w-full flex items-center justify-center">
        <!-- Imagen de fondo -->
        <div class=" absolute inset-0 z-0 flex items-center justify-center opacity-25">
            <img src="../../../assets/advertencia-informacion.svg" alt="Advertencia de información"
                class=" max-w-lg md:max-w-2xl min-w-60">
        </div>

        <!-- Cuadro de información -->
        <div id="alert-additional-content-5"
            class="relative z-10 p-4 border border-gray-300 rounded-lg bg-gray-50/80 dark:bg-gray-800/80 dark:border-gray-600 w-full max-w-xl mx-4 backdrop-blur-none"
            role="alert">
            <div class="flex items-center">
                <svg class="shrink-0 w-4 h-4 me-2 dark:text-gray-300" aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                    <path
                        d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z" />
                </svg>
                <span class="sr-only">Info</span>
                <h3 class="text-lg font-medium text-gray-800 dark:text-gray-300">Información</h3>
            </div>
            <div class="mt-2 mb-4 text-sm text-gray-800 dark:text-gray-300 text-start">
                Aún no se han generado procesos de titulación para mostrar
            </div>
            <div class="flex">
                <button type="button" v-on:click="redirigirMenuPrincipal()"
                    class="text-gray-800 bg-transparent border border-gray-700 hover:bg-gray-800 hover:text-white focus:ring-4 focus:outline-none focus:ring-gray-300 font-medium rounded-lg text-xs px-3 py-1.5 text-center dark:border-gray-600 dark:hover:bg-gray-600 dark:focus:ring-gray-800 dark:text-gray-300 dark:hover:text-white"
                    data-dismiss-target="#alert-additional-content-5" aria-label="Close">

                    Aceptar
                </button>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {

        }
    },
    methods: {
        redirigirMenuPrincipal() {
            const rutaPaso = '/';
            this.$router.push(rutaPaso);
        }


    }

}
</script>

<style></style>