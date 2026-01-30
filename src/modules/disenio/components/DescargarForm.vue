<template>
  <section>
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
        <label class="block mb-4 text-center text-sm font-medium text-gray-900 dark:text-white">Guías y Reglamentos:</label>

        <div v-for="(guia, index) in guias" :key="index" class="mb-2">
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
          nombre: 'PropuestaMaestríaFormulario.doc',
          url: 'https://docs.google.com/document/d/13-ThT5jRkEezaQkmlT-3ZpRfRuae9MmJ/edit?usp=sharing&ouid=108871411221903974527&rtpof=true&sd=true',
        },
        {
          nombre: 'PropuestaEstudioDemanda.pdf',
          url: 'https://drive.google.com/file/d/15H9gUQv1Sl-Rz25eWHT2C-T_Q2XaTBQ9/view?usp=sharing',
        },
        {
          nombre: 'PropuestaInfoFinanciera.pdf',
          url: 'https://drive.google.com/file/d/1Zunyd5LWUxoEZZQhptGMlVJVo4NN-TWb/view?usp=sharing',
        },
        {
          nombre: 'PropuestaMallaCurricular.pdf',
          url: 'https://drive.google.com/file/d/1VXw5Jq-zX2gESXCiwISRTMBAMiSH1H9J/view?usp=sharing',
        },
        {
          nombre: 'PropuestaPertinencia.pdf',
          url: 'https://drive.google.com/file/d/1LmjnpwnpNXdm2-SQ4kZbnZyUvTLCknYw/view?usp=sharing',
        },
        {
          nombre: 'AnexoConveniosFormulario.doc',
          url: 'https://docs.google.com/document/d/1N55bWvIT17dA1ZiKmN7pEEgNEgJHJHZ8/edit?usp=sharing&ouid=108871411221903974527&rtpof=true&sd=true',
        },
        {
          nombre: 'AnexoFondoBiblioFormulario.doc',
          url: 'https://docs.google.com/document/d/11bL5i1p33Sy_9xaxIjvp0VL9wAW8_stn/edit?usp=sharing&ouid=108871411221903974527&rtpof=true&sd=true',
        },
                {
          nombre: 'AnexoPeritajeFormulario.doc',
          url: 'https://docs.google.com/document/d/1oi7YErVMlSIpNDKV09IqcBObYZBU96gd/edit?usp=sharing&ouid=108871411221903974527&rtpof=true&sd=true',
        },
        {
          nombre: 'PropuestaAnexoLaboratorios.pdf',
          url: 'https://drive.google.com/file/d/1HHUyNIewc2PecB02N05hQLwIaZLij0aJ/view?usp=sharing',
        },
        

        
      ],
      guias: [
        {
          nombre: 'Reglamento de Régimen Académico (RRA)',
          url: 'https://www.gob.ec/sites/default/files/regulations/2020-02/Reglamento%20de%20R%C3%A9gimen%20Acad%C3%A9mico.pdf',
        },
        {
          nombre: 'Reglamento de Armonización de la Nomenclatura  de Títulos Profesionales (RANT)',
          // https://www.ces.gob.ec/lotaip/Anexos%20Generales/a3/Reglamento_Armonizaci%C3%B3n_nomenclatura_T%C3%ADtulosProfesionales_GradosAcad%C3%A9micos.pdf
          url: 'https://www.creatividad.gob.ec/wp-content/uploads/downloads/2022/08/ANEXO-REGLAMENTO-DE-ARMONIZACION-TI%CC%81TULOS-CES-1.pdf',
        },
        {
          nombre: 'Norma Técnica para la Formación de Especializaciones en el Campo de la Salud (NTFECS)',
          url: 'https://repositorio.uce.edu.ec/archivos/lvromero/base_legal/documentos/RPC-SO-02-No.006-2019.pdf',
        },
        {
          nombre: 'Guía Metodológica(CES)',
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
