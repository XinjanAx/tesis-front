<template>
  <div class="relative overflow-x-auto shadow-lg sm:rounded-lg">
    <div>
      <h2 class="text-xl font-semibold mb-4 text-center">
        Tabla de Seguimiento
      </h2>
    </div>

    <table class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
      <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
        <tr class="bg-gray-200 dark:bg-gray-700">
          <th scope="col" class="px-4 py-3">N°</th>
          <th scope="col" class="px-4 py-3">Nombre del responsable</th>
          <th scope="col" class="px-4 py-3">Paso</th>
          <th scope="col" class="px-4 py-3">Fecha de actualización</th>
          <th scope="col" class="px-4 py-3">Descripción estado</th>
        </tr>
      </thead>

      <tbody>
        <tr
          v-for="(log, index) in logsProceso"
          :key="log.id || index"
          :class="getRowClass(log.pasoEstadoDescripcion)"
        >
          <td class="py-1 px-4 text-xs">{{ index + 1 }}</td>

          <!-- ✅ Nombre en mayúsculas -->
          <td class="py-1 px-4 text-xs uppercase">
            {{ log.responsableNombre }}
          </td>

          <td class="py-1 px-4 text-xs">{{ log.pasoNombre }}</td>
          <td class="py-1 px-4 text-xs">{{ formatFecha(log.fechaCambio) }}</td>

          <td class="py-1 px-4 text-xs">
            <div class="flex justify-between items-center">
              <div class="text-left w-[130px] truncate">
                {{ log.pasoEstadoDescripcion }}
              </div>

              <div class="text-right w-[40px]">
                <!-- ✅ Ahora se muestran íconos normales -->
                <template v-if="log.pasoEstadoDescripcion === 'Completado'">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="h-5 w-5 text-green-500"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414L9 14.414l-3.707-3.707a1 1 0 011.414-1.414L9 11.586l6.293-6.293a1 1 0 011.414 0z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </template>

                <template
                  v-else-if="log.pasoEstadoDescripcion === 'En curso' || log.pasoEstadoDescripcion === 'Corrigiendo'"
                >
                  <svg
                    class="h-5 w-5 text-yellow-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </template>

                <template v-else-if="log.pasoEstadoDescripcion === 'Rechazado'">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="h-5 w-5 text-red-500"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-10.707a1 1 0 00-1.414-1.414L10 8.586 7.707 6.293a1 1 0 10-1.414 1.414L8.586 10l-2.293 2.293a1 1 0 101.414 1.414L10 11.414l2.293 2.293a1 1 0 001.414-1.414L11.414 10l2.293-2.293z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </template>

                <template v-else-if="log.pasoEstadoDescripcion === 'Enviado'">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="h-5 w-5 text-indigo-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M4 4v16h16V4H4zm4 10l4-4 4 4"
                    />
                  </svg>
                </template>

                <template v-else-if="log.pasoEstadoDescripcion === 'INICIO DEL PROCESO'">
                  <svg
                    class="w-5 h-5 text-green-500"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <circle cx="10" cy="10" r="8" />
                  </svg>
                </template>

                <template v-else>
                  <svg
                    class="w-5 h-5 text-gray-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <circle cx="10" cy="10" r="8" />
                  </svg>
                </template>
              </div>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
import { formatFecha } from "@/utils/dateUtils.js";

export default {
  props: {
    logsProceso: {
      type: Array,
      required: true,
    },
  },
  methods: {
    formatFecha,
    getRowClass(estado) {
      const base =
        "text-xs transition-colors duration-150 ease-in-out cursor-default";
      switch (estado) {
        case "Completado":
          return `${base} bg-green-100 dark:bg-green-800 text-green-900 dark:text-green-100`;
        case "Rechazado":
          return `${base} bg-red-100 dark:bg-red-800 text-red-900 dark:text-red-100`;
        case "En curso":
        case "Corrigiendo":
          return `${base} bg-blue-100 dark:bg-blue-800 text-blue-900 dark:text-blue-100`;
        default:
          return `${base} bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-200`;
      }
    },
  },
};
</script>
