<template>
  <section>
    <div class="flex flex-col md:flex-row justify-between items-start gap-4">

      <!-- DESCARGAR FORMULARIOS -->
      <div class="w-full md:w-1/2 font-bold">
        <h2 class="block font-light text-gray-900 dark:text-white">Descargar Guías:</h2>

        <div v-for="(formulario, index) in formularios" :key="index">
          <span
            class="mb-4 font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 text-sm cursor-pointer break-words"
            @click="abrirUrl(formulario.url)">
            • {{ formulario.nombre }}
          </span>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  data() {
    return {
      formularios: [],
    };
  },
  mounted() {

        this.formularios = [
          {
            nombre: 'Hoja de ruta.pdf',
            url: 'https://drive.google.com/file/d/1zB1JMAaYzE-oTKh9lWStSJY5XRIrd0g-/view?usp=sharing',
          },
          {
            
            nombre: 'Guía de Presentación del Perfil.pdf',
            url: 'https://drive.google.com/file/d/1NOEOqxOswwisIvS4XDZaTmyivzRFg8Qf/view?usp=sharing',
          },
        ];
  },
  methods: {
    abrirUrl(url) {
      if (url) window.open(url, '_blank');
    },
  },
};
</script>
