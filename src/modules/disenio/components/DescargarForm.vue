<template>
  <section class="mb-10">
    <div class="flex flex-col md:flex-row justify-between items-start gap-4">

      <!-- DESCARGAR FORMULARIOS -->
      <div class="w-full md:w-1/2 font-bold mb-4">
        <h2 class="block mb-4 font-medium text-gray-900 dark:text-white">Descargar formularios:</h2>

        <div
          v-for="(formulario, index) in formularios"
          :key="index"
          class="mb-4"
        >
          <span
            class="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 text-sm cursor-pointer break-words"
            @click="abrirUrl(formulario.url)"
          >
            • {{ formulario.nombre }}
          </span>
        </div>
      </div>

      <!-- GUÍAS -->
      <div class="w-full md:w-1/2 font-bold mb-4">
        <label class="block mb-4 text-center text-sm font-medium text-gray-900 dark:text-white">Guías:</label>

        <div
          v-for="(guia, index) in guias"
          :key="index"
          class="mb-4"
        >
          <span
            class="text-gray-500 dark:text-gray-400 hover:text-blue-800 dark:hover:text-blue-300 text-sm cursor-pointer break-words"
            @click="abrirUrl(guia.url)"
          >
            {{ guia.nombre }}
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
      formularios: [
        {
          nombre: 'FormularioPropuesta.doc',
          url: 'https://docs.google.com/document/d/1VoIrYrs_s8MJAHct0ZUaBLCYu7_dAYQt/edit?usp=drive_link&ouid=115236515196568821773&rtpof=true&sd=true',
        },
        {
          nombre: 'AnexoPeritaje.doc',
          url: 'https://docs.google.com/document/d/1mqrC_yMx-oSaTGGC6rsyaNhN95DccRlJ/edit?usp=drive_link&ouid=115236515196568821773&rtpof=true&sd=true',
        },
        {
          nombre: 'AnexoConvenios.doc',
          url: 'https://docs.google.com/document/d/1S41jCsqlOpi6Wt9696fMJehHJMFpYsv7/edit?usp=drive_link&ouid=115236515196568821773&rtpof=true&sd=true',
        },
        {
          nombre: 'AnexoFondoBiblio.doc',
          url: 'https://docs.google.com/document/d/15Tr80KbknZ4_QutbR2JkSgYhE0IWipNE/edit?usp=drive_link&ouid=115236515196568821773&rtpof=true&sd=true',
        },
      ],
      guias: [
        {
          nombre: 'GUÍA METODOLÓGICA (CES)',
          url: 'https://www.caces.gob.ec/wp-content/uploads/downloads/gaceta/Normativa/Instructivos/DOCUMENTOS%20CES/Codificado%20Gu%C3%ADa.pdf',
        },
        {
          nombre: '(RRA)',
          url: 'https://www.caces.gob.ec/wp-content/uploads/downloads/gaceta/Normativa/Instructivos/DOCUMENTOS%20CES/Codificado%20Gu%C3%ADa.pdf',
        },
        {
          nombre: '(RANT)',
          url: 'https://www.caces.gob.ec/wp-content/uploads/downloads/gaceta/Normativa/Instructivos/DOCUMENTOS%20CES/Codificado%20Gu%C3%ADa.pdf',
        },
        {
          nombre: '(NTFECS)',
          url: 'https://www.caces.gob.ec/wp-content/uploads/downloads/gaceta/Normativa/Instructivos/DOCUMENTOS%20CES/Codificado%20Gu%C3%ADa.pdf',
        },
        {
          nombre: '(OTRA)',
          url: 'https://www.caces.gob.ec/wp-content/uploads/downloads/gaceta/Normativa/Instructivos/DOCUMENTOS%20CES/Codificado%20Gu%C3%ADa.pdf',
        },
      ],
    };
  },
  methods: {
    abrirUrl(url) {
      if (url) {
        window.open(url, '_blank');
      }
    },
  },
};
</script>
