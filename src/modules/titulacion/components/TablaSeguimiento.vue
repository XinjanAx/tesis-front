<template>
  <div class="flex justify-center mb-8">
    <div class="relative overflow-x-auto w-full">
      <h2 class="text-xl font-semibold mb-4 text-center">Tabla de Seguimiento</h2>
      <table class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
        <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
          <tr>
            <th scope="col" class="px-6 py-3 text-center">Estado paso: {{ nombrePaso }}</th>
            <th scope="col" class="px-6 py-3 text-center">Revisor</th>
            <th scope="col" class="px-6 py-3 text-center">Observaciones</th>
            <!--<th scope="col" class="px-6 py-3 text-center">Nota</th>-->
          </tr>
        </thead>
        <tbody>
          <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
            <td class="px-6 py-4 text-center">{{ datos.descripcionEstado }}</td>
            <td class="px-6 py-4 text-center">
              {{ datos.revisor || 'Aún no se ha asignado un revisor' }}
            </td>
            <td class="px-6 py-4 text-center">
              {{ datos.observacion || 'No hay observaciones por el momento' }}
            </td>

            <!--<td class="px-6 py-4 text-center">
              {{ datos.nota || '-' }}
            </td>
            -->
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    nombrePaso: {
      type: String,
      required: true
    },
    datos: {
      type: Object,
      required: true,
      default: () => ({
        descripcionEstado: '',
        observacion: null,
        revisor: null,
        nota: null
      })
    }
  }
};
</script>