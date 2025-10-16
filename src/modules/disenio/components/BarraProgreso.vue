<template>
  <div class="max-w-full  items-center border-b border-gray-200  p-4 sm:p-8 dark:bg-gray-800 dark:border-gray-700">
    <div class="max-w-full mx-auto mb-10 ">
      <div class="relative flex justify-between gap-x-1 sm:gap-1.5 md:gap-x-5 min-w-max">
        <!-- Línea de progreso (oculta en móviles) -->
        <div class="hidden sm:block absolute top-1/2 left-2 right-2 h-1 bg-gray-200 transform -translate-y-1/2"></div>

        <!-- Pasos -->
        <div v-for="(step, index) in steps" :key="index" class="relative z-10 flex flex-col items-center">
          <!-- Círculo responsive -->
          <div
            class="w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center mb-1 sm:mb-2 transition-colors cursor-default"
            :class="[
              index < currentStepIndex ? 'bg-green-500 text-white' :
                index === currentStepIndex ? 'bg-white border-2 sm:border-4 border-blue-500 text-blue-500' :
                  'bg-gray-300 text-gray-500'
            ]" @mouseover="hoveredStepIndex = index" @mouseleave="hoveredStepIndex = null">
            <!-- Mostrar ícono si ya pasó -->
            <template v-if="index < currentStepIndex">
              <!-- Icono de visto en SVG -->
              <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24"
                stroke="currentColor" stroke-width="3">
                <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </template>

            <!-- Mostrar número si no ha pasado -->
            <template v-else>
              <span class="text-xs sm:text-sm font-medium">{{ index + 1 }}</span>
            </template>
          </div>
          <!-- Etiqueta responsive -->
          <span
            class="text-[10px]  xs:text-xs sm:text-sm text-center font-medium transition-opacity duration-200 absolute top-full mt-1 sm:mt-2 max-w-[200px] xs:max-w-none px-1"
            :class="[
              index < currentStepIndex ? 'text-green-600' : index === currentStepIndex ? 'text-blue-500' : 'text-gray-500',
              hoveredStepIndex === index ? 'opacity-100' : 'opacity-0'
            ]">
            {{ step }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

/**+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
+++++++++++++++ REVISAR https://flowbite.com/docs/components/stepper/ +++++++++++++++++++
* +++++++++++++ REVISAR https://flowbite.com/docs/components/stepper/ ++++++++++++++++++
* +++++++++++++ REVISAR https://flowbite.com/docs/components/stepper/ ++++++++++++++++
* ++++++++++++++ REVISAR https://flowbite.com/docs/components/stepper/ +++++++++++++++
* ++++++++++++++ REVISAR https://flowbite.com/docs/components/indicators/#stepper-indicator
ACTUALIZAR COMPONENTE
*/
<script>
export default {
  props: {
    currentStep: {
      type: Number,
      required: true,
      default: 1,
      validator: value => value >= 1 && value <= 14
    }
  },
  data() {
    return {
      hoveredStepIndex: null
    }
  },
  computed: {
    steps() {
      return [
        'Presentar perfil y cronograma',
        'Evaluación del perfil y cronograma',
        'Asesoría de la Unidad de Posgrado',
        'Desarrollar programa y anexos',
        'Revisión del programa',
        'Revisión de Dirección de Posgrado',
        'Revisión del Consejo de Posgrado',
        'Revisión del Consejo de Facultad',
        'Revisión de la Dirección General de Posgrado',
        'Revisión del Vicerrectorado Académico',
        'Revisión del Consejo de Vicerrectorado',
        'Revisión HCU',
        'Revisión CES',
      ];
    },
    currentStepIndex() {
      return this.currentStep - 1
    }
  }
}
</script>