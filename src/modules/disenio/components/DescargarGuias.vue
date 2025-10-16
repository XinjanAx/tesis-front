<template>
  <section class="mb-10">
    <div class="flex flex-col md:flex-row justify-between items-start gap-4">

      <!-- DESCARGAR FORMULARIOS -->
      <div class="w-full md:w-1/2 font-bold mb-4">
        <h2 class="block font-light text-gray-900 dark:text-white">Descargar Guías:</h2>

        <div
          v-for="(formulario, index) in formularios"
          :key="index"
          class="mb-4"
        >
          <span
            class="mb-6 font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 text-sm cursor-pointer break-words"
            @click="abrirUrl(formulario.url)"
          >
            • {{ formulario.nombre }}
          </span>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  props: {
    n: { type: Number, default: 1 }
  },
  data() {
    return {
      formularios: [],
    };
  },
  mounted() {
    switch (this.n) {
      case 1:
        this.formularios = [
          {
            nombre: 'Hoja de ruta.doc',
            url: 'https://docs.google.com/document/d/1v-qNojizcLjbkagLh1LC7E1KGpVEcWOx/edit?usp=sharing&ouid=115236515196568821773&rtpof=true&sd=true',
          },
          {
            
            nombre: 'Guía de Presentación del Perfil.doc',
            url: 'https://docs.google.com/document/d/1FwtJGyyEmSYiapbWcbEa2eN5UJoQVZ_S/edit?usp=sharing&ouid=115236515196568821773&rtpof=true&sd=true',
          },
        ];
        break;
        // borrar en caso de no ser necesario
      case 2:
        this.formularios = [
          {
            nombre: 'algun otro documento',
            url: 'https://docs.google.com',
          },
        ];
        break;
      default:
        this.formularios = [];
    }
  },
  methods: {
    abrirUrl(url) {
      if (url) window.open(url, '_blank');
    },
  },
};
</script>
