<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-800 dark:border-gray-700">
    <div class="max-w-full mx-auto rounded-lg shadow-md text-gray-900 dark:text-white bg-gray-50 p-10 dark:bg-gray-800 dark:border-gray-700">
      <h1 class="text-4xl font-bold text-center mb-4">Proceso de titulación</h1>
      <div class="overflow-hidden relative mb-8">
        <BarraProgreso :currentStep="7" class="w-full" />
      </div>

      <div class="mb-8">
        <h2 class="text-2xl font-medium mb-4">Paso 7. Certificado de finalización del trabajo final</h2>
        <!--<p class="text-gray-900 dark:text-white">Responsable: {{ responsable }}</p>-->
        <p class="text-gray-900 dark:text-white">Fecha inicial etapa: {{ new Date(estadoPropuesta.fecha).toLocaleDateString() }}</p>
      </div>

      <!-- Instrucciones para el tutor -->
      <div class="mb-8">
        <h2 class="mb-2 text-lg font-medium text-gray-900 dark:text-white">Instrucciones</h2>
        <ul class="max-w-full space-y-1 text-gray-500 list-disc list-inside dark:text-gray-400">
          <li class="text-sm">
            Revise el trabajo final enviado por el estudiante.
          </li>
          <li class="text-sm">
            Si detecta errores, omisiones o áreas que requieran mejoras, devuelva el trabajo al estudiante con las observaciones correspondientes.
          </li>
          <li class="text-sm">
            Si el trabajo cumple con los requisitos, suba un link con el certificado de finalización.
          </li>
        </ul>
      </div>

      <!-- Link del trabajo final enviado por el estudiante -->
      <div class="mb-8">
        <label class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
          Link del trabajo final enviado por el estudiante
        </label>
        <a :href="linkTrabajoEstudiante" target="_blank" class="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300">
          {{ linkTrabajoEstudiante }}
        </a>
      </div>

      <!-- Selección de evaluación del trabajo -->
      <div class="mb-8">
        <label class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Evaluación del trabajo</label>
        <div class="flex items-center space-x-4">
          <label class="flex items-center">
            <input type="radio" v-model="evaluacionTrabajo" value="satisfactorio" class="mr-2" :disabled="bloquearSeleccion">
            <span>Trabajo satisfactorio</span>
          </label>
          <label class="flex items-center">
            <input type="radio" v-model="evaluacionTrabajo" value="errores" class="mr-2" :disabled="bloquearSeleccion">
            <span>Necesita modificaciones</span>
          </label>
        </div>
      </div>

      <!-- Campo para subir el link del certificado (solo si el trabajo es satisfactorio) -->
      <div v-if="evaluacionTrabajo === 'satisfactorio'" class="mb-8">
        <label for="link-certificado" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
          Link del certificado de finalización
        </label>
        <input v-model="linkCertificado" type="url" id="link-certificado"
          class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
          placeholder="https://onedrive.com/ejemplo/carpeta/certificado">
      </div>

      <!-- Campo para subir el trabajo final con observaciones (solo si hay errores) -->
      <div v-if="evaluacionTrabajo === 'errores'" class="mb-8">
        <label for="link-trabajo-final" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
          Link del trabajo final con observaciones
        </label>
        <input v-model="linkTrabajoFinal" type="url" id="link-trabajo-final"
          class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
          placeholder="https://onedrive.com/ejemplo/carpeta/trabajo-final">
      </div>

      <!-- Botón para aprobar el trabajo y subir el certificado (solo si el trabajo es satisfactorio) -->
      <div v-if="evaluacionTrabajo === 'satisfactorio'" class="mb-8">
        <button @click="aprobarTrabajo"
          class="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline">
          Enviar certificado
        </button>
      </div>

      <!-- Botón para devolver el trabajo al estudiante (solo si hay errores) -->
      <div v-if="evaluacionTrabajo === 'errores'" class="mb-8">
        <button @click="devolverTrabajo"
          class="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline">
          Devolver trabajo al estudiante
        </button>
      </div>

      <!-- Mensaje de confirmación cuando el trabajo se ha aprobado -->
      <div v-if="trabajoAprobado" class="mb-8 p-6 bg-green-100 border-l-4 border-green-500 text-green-700 dark:bg-green-800 dark:border-green-600 dark:text-green-200">
        <p class="font-medium">¡Trabajo aprobado correctamente!</p>
        <p>El certificado de aprobación ha sido subido y el trabajo ha sido aprobado formalmente.</p>
      </div>

      <!-- Mensaje de confirmación cuando el trabajo se ha devuelto -->
      <div v-if="trabajoDevuelto" class="mb-8 p-6 bg-red-100 border-l-4 border-red-500 text-red-700 dark:bg-red-800 dark:border-red-600 dark:text-red-200">
        <p class="font-medium">¡Trabajo devuelto al estudiante!</p>
        <p>El trabajo ha sido devuelto con las observaciones correspondientes.</p>
      </div>
    </div>
  </div>
</template>

<script>
import BarraProgreso from '../components/BarraProgreso.vue';
import { usePasoProcesoStore } from '@/stores/pasoStore';

const pasoStore = usePasoProcesoStore();

export default {
  components: {
    BarraProgreso
  },

  data() {
    return {
      linkTrabajoEstudiante: 'https://onedrive.com/ejemplo/carpeta/trabajo-final', // Link del trabajo final enviado por el estudiante
      linkCertificado: '', // Link del certificado de finalización
      linkTrabajoFinal: '', // Link del trabajo final con observaciones
      evaluacionTrabajo: null, // Estado de la evaluación (satisfactorio o errores)
      trabajoDevuelto: false, // Estado para confirmar si el trabajo se ha devuelto
      trabajoAprobado: false, // Estado para confirmar si el trabajo se ha aprobado
      //responsable: 'Tutor académico', // Responsable de este paso
      estadoPropuesta: {
        pasoId: '',
        procesoId: null,
        estado: null,
        descripcion: 'En revisión',
        observacion: null,
        rol: null,
        responsableIdPaso: null,
        fecha: new Date(),
        score: null
      },
    };
  },

  computed: {
    // Bloquear la selección de evaluación si el trabajo ha sido aprobado o devuelto
    bloquearSeleccion() {
      return this.trabajoAprobado || this.trabajoDevuelto;
    },
  },

  methods: {
    // Método para aprobar el trabajo y subir el certificado
    aprobarTrabajo() {
      if (this.linkCertificado) {
        this.trabajoAprobado = true; // Marcar como aprobado
        alert('El trabajo ha sido aprobado y el certificado ha sido subido.');
        // Lógica para aprobar el trabajo y subir el certificado (por ejemplo, una llamada a una API)
        console.log('Link del certificado:', this.linkCertificado);
      } else {
        alert('Por favor, suba un link con el certificado de aprobación.');
      }
    },

    // Método para devolver el trabajo al estudiante
    devolverTrabajo() {
      if (this.linkTrabajoFinal) {
        this.trabajoDevuelto = true; // Marcar como devuelto
        alert('El trabajo ha sido devuelto al estudiante con las observaciones correspondientes.');
        // Lógica para devolver el trabajo al estudiante (por ejemplo, una llamada a una API)
        console.log('Link del trabajo final:', this.linkTrabajoFinal);
      } else {
        alert('Por favor, suba un link con el trabajo final.');
      }
    },
  },
};
</script>

<style>
/* Puedes agregar estilos personalizados aquí si es necesario */
</style>