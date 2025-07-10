<template>
  <div class="min-h-screen 0 dark:bg-gray-800 dark:border-gray-700">
    <div
      class="max-w-full mx-auto rounded-lg shadow-md text-gray-900 dark:text-white  p-10 dark:bg-gray-800 dark:border-gray-700">
      <h1 class="text-4xl font-bold text-center mb-4">Proceso de titulación</h1>
      <div class="overflow-hidden relative mb-8">
        <BarraProgreso :currentStep="12" class="w-full" />
      </div>

      <div class="mb-8">
        <h2 class="text-2xl font-medium mb-4">Paso 12. Defensa
          <BotonRecargarDatos @click="recargarDatos" />
        </h2>
        <p class="text-gray-900 dark:text-white">Responsable: {{ datosVistaDefensa.responsable }}</p>
        <p class="text-gray-900 dark:text-white">Fecha inicial etapa: {{
          formatFecha(datosVistaDefensa.fechaInicio) }}</p>
      </div>

      <div v-if="validarResponsablePaso(datosVistaDefensa.idResponsablePaso)">

        <div v-if="mostrarFormularioAprobacionDocumentacion">
          <!-- link de la documentación del estudiante para la secretaría -->

          <div v-if="datosVistaDefensa.descripcionEstadoPaso === 'En curso'">
            <div>
              <div class="mb-8">
                <label for="helper-text" class="block mb-6 text-sm font-medium text-gray-900 dark:text-white">
                  1. Link del trabajo final:
                  <a :href="datosVistaDefensa.urlDocumentacion" target="_blank"
                    class="text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300">
                    {{ datosVistaDefensa.urlDocumentacion }}
                  </a>
                </label>
              </div>
              <!-- Radio buttons -->
              <div class="mb-8">
                <label class="block mb-6 text-sm font-medium text-gray-900 dark:text-white">2. Marque una opción,
                  dependiendo del estado de la documentación de titulación </label>
                <div class="flex items-center space-x-4 mb-4">
                  <label class="flex items-center">
                    <input type="radio" v-model="selectedReporteStatus" value="linkAprobado"
                      class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600">
                    <span class="ml-2 text-base ">Aprobar trabajo de titulación</span>
                  </label>
                  <label class="flex items-center">
                    <input type="radio" v-model="selectedReporteStatus" value="linkRechazado"
                      class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600">
                    <span class="ml-2 text-base">Rechazar trabajo de titulación</span>
                  </label>
                </div>
              </div>
            </div>
            <!-- Sección de observaciones para enviar a Corregir-->
            <div v-if="selectedReporteStatus === 'linkRechazado'" class="mt-4">
              <div class="mb-8">
                <label class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                  Observaciones del trabajo de titulación (máximo 250 caracteres)
                </label>
                <textarea v-model="datosVistaDefensa.observaciones" rows="4"
                  class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                  placeholder="Describa los inconvenientes encontrados...">
            </textarea>

                <button @click="validarCamposEnviarObservaciones"
                  class="mt-2 bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline">
                  Enviar Observaciones
                </button>
              </div>
            </div>
          </div>
          <div v-else class="mb-8 p-4 bg-green-100 rounded-lg dark:bg-green-800">

            <p class="text-green-700 dark:text-green-200">
              ✔️ Las observaciones fueron enviadas.
            </p>

          </div>


          <div
            v-if="(selectedReporteStatus === 'linkAprobado' || selectedReporteStatus === '') && datosVistaDefensa.descripcionEstadoPaso === 'En curso'">
            <button @click="guardarDocumentoAprobado"
              class="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline">
              {{ selectedReporteStatus === '' ? 'Enviar' : selectedReporteStatus === 'linkAprobado' ?
                'Aprobar' : 'Rechazar' }}
            </button>
          </div>
        </div>
        <div v-else class="mb-8 p-4 bg-green-100 rounded-lg dark:bg-green-800">
          <p class="text-green-700 dark:text-green-200">
            ✔️ La documentación de la defensa fue aprobada.
          </p>
        </div>


        <div v-if="mostrarFormularioAsignacionTribunal" class="mt-4">
          <!-- Lista de docentes disponibles para tribunal -->
          <div v-if="!tribunalAsignado" class="mb-8">
            <h3 class="text-lg font-medium mb-4">Asignación de tribunal evaluador</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div v-for="(_, index) in 2" :key="'selector-' + index">
                <label class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                  Miembro {{ index + 1 }} del tribunal:
                </label>
                <select v-model="listaTribunal[index]"
                  class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500">
                  <option v-for="docente in docentesDisponibles" :key="'docente-' + docente.id + '-' + index"
                    :value="docente" :disabled="listaTribunal[1 - index]?.id === docente.id">
                    {{ docente.nombre }} {{ docente.apellido }} {{ docente.id }}
                  </option>
                </select>
              </div>
            </div>

            <button @click="validarTribunal"
              class="bg-blue-600 hover:bg-blue-800 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline disabled:bg-gray-400 disabled:cursor-not-allowed"
              :disabled="!listaTribunal[0] || !listaTribunal[1] || tribunalAsignado">
              Confirmar tribunal
            </button>
          </div>

          <!-- Visualización del tribunal asignado -->
          <div v-else class="mb-8  mt-8 p-4 bg-green-100 rounded-lg dark:bg-green-900">
            <h3 class="text-lg font-semibold mb-2 text-gray-900 dark:text-white">Tribunal asignado:</h3>
            <ul class=" list-disc pl-5 space-y-2">
              <li class=" text-gray-700 dark:text-gray-300">
                {{ tribunal1 }}
              </li>
              <li class=" text-gray-700 dark:text-gray-300">
                {{ tribunal2 }}
              </li>
              <li class=" text-gray-700 dark:text-gray-300">
                {{ tribunal3 }}
              </li>
            </ul>
          </div>


          <!-- Formulario Fecha de defensa -->
          <div v-if="tribunalAsignado === true && FechaDefensaAsignada === false" class="mb-8">
            <div class="mb-4">
              <h3>Seleccione la <strong>fecha</strong> y <strong>hora</strong> de la defensa</h3>
            </div>
            <div class="flex flex-col-2 items-center">
              <div>
                <VueDatePicker class=" max-w-60 " v-model="datosVistaDefensa.fechaDefensa"
                  placeholder="Seleccione la fecha" />
              </div>
              <div class="mx-8"><button @click="guardarFechaDefensa"
                  class="bg-blue-600 hover:bg-blue-800 text-white font-bold py-1 px-3 rounded focus:outline-none focus:shadow-outline disabled:bg-gray-400 disabled:cursor-not-allowed">
                  Guardar
                </button></div>
            </div>
          </div>
          <div v-if="tribunalAsignado === true && FechaDefensaAsignada === true"
            class="mb-8 p-4 bg-green-100 rounded-lg dark:bg-green-800">
            <h3 class="text-lg font-semibold mb-2 text-gray-900 dark:text-white">Fecha de defensa asignada:</h3>
            {{ formatFecha(datosVistaDefensa.fechaDefensa) }}
          </div>
          <!-- Tabla de calificaciones (solo visible cuando el tribunal está asignado) -->
          <div v-if="FechaDefensaAsignada == true" class="mb-8">
            <h3 class="text-xl font-semibold mb-4">Evaluación de la defensa</h3>

            <div class="relative overflow-x-auto shadow-md sm:rounded-lg mb-6">
              <table class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                <thead class="text-xs text-gray-700 uppercase bg-gray-100 dark:bg-gray-700 dark:text-gray-400">
                  <tr>
                    <th scope="col" class="px-6 py-3">Miembro</th>
                    <th scope="col" class="px-6 py-3">Calificación</th>
                    <th scope="col" class="px-6 py-3">Estado</th>
                  </tr>
                </thead>

                <tbody>
                  <tr v-for="(miembro, index) in listaTribunal" :key="'eval-' + index"
                    class="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                    <td class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                      {{ miembro?.nombre && miembro?.apellido ? miembro.nombre + ' ' + miembro.apellido :
                        listaTribunal[index] }}
                    </td>
                    <td class="px-6 py-4">
                      <input v-if="!calificaciones[0]" v-model="nuevasCalificaciones[index].nota"
                        @input="(e) => validarNumero(e, index)" type="text" min="0" max="100"
                        class="w-20 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 p-2 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
                        placeholder="0" pattern="[0-9]*" inputmode="numeric" />
                      <span v-else class="font-semibold">

                        {{ calificaciones[index] }}/20
                      </span>
                    </td>


                    <td class="px-6 py-4">
                      <span v-if="calificaciones[index]"
                        class="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded dark:bg-green-900 dark:text-green-200">
                        Calificado
                      </span>
                      <span v-else
                        class="bg-yellow-100 text-yellow-800 text-xs font-medium px-2.5 py-0.5 rounded dark:bg-yellow-900 dark:text-yellow-200">
                        Pendiente
                      </span>
                    </td>
                  </tr>
                  <tr class="bg-gray-50 dark:bg-gray-800 font-semibold">
                    <td class="px-6 py-4">Resultado final</td>
                    <td class="px-6 py-4">
                      <span :class="{
                        'text-green-600 dark:text-green-400': promedio >= 70,
                        'text-red-600 dark:text-red-400': promedio < 70
                      }">
                        {{ promedio.toFixed(2) }}/20
                      </span>
                    </td>
                    <td colspan="2" class="px-6 py-4">
                      <span v-if="todasCalificacionesCompletas" :class="{
                        'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200': promedio >= 15,
                        'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200': promedio < 15
                      }" class="text-xs font-medium px-2.5 py-0.5 rounded">
                        {{ promedio.toFixed(2) >= 15 ? 'APROBADO' : 'REPROBADO' }}
                      </span>
                      <span v-else
                        class="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded dark:bg-blue-900 dark:text-blue-200">
                        EN EVALUACIÓN
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <!-- Botón para enviar calificaciones -->
            <div v-if="puedeCalificar" class="flex justify-end">
              <button @click="enviarCalificaciones"
                class="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline">
                Enviar calificaciones
              </button>
            </div>
          </div>
        </div>

        <!-- Modal de advertencia -->
        <Modal :showWarning="showWarning" :tituloAdvertencia="'Asignación incompleta'"
          :mensajeAdvertencia="warningMessage" @cerrar-modal="showWarning = false" />

        <!-- Modal de confirmación enviar Observaciones -->
        <Modal :showConfirmacion="showConfirmObservaciones"
          :mensajeConfirmacion="'¿Está seguro que desea enviar estas observaciones?'"
          @cerrar-modal="showConfirmObservaciones = false" @confirmar-accion="enviarObservaciones" />

        <!-- Modal de confirmación -->
        <Modal :showConfirmacion="showConfirm"
          :mensajeConfirmacion="'¿Esta seguro que desea asignar estos miembros al tribunal?'"
          @cerrar-modal="showConfirm = false" @confirmar-accion="asignarTribunal" />

        <!-- Modal de éxito tribunal -->
        <Modal :showExito="showSuccess" :mensajeExito="'El tribunal evaluador ha sido asignado correctamente'"
          @cerrar-modal="showSuccess = false" />

        <!-- Modal de éxito asignacion Fecha Defensa -->
        <Modal :showExito="showSuccessFecha" :mensajeExito="'La fecha de defensa ha sido asignada correctamente'"
          @cerrar-modal="showSuccessFecha = false" />

        <!-- Modal de éxito calificacion -->
        <Modal :showExito="showSuccessGrade" :mensajeExito="'Las calificaciones se han guardado correctamente'"
          @cerrar-modal="showSuccessGrade = false" />
      </div>
      <div v-else>
        <!-- componente infomacion -->
        <InformacionResponsable :nombre="datosVistaDefensa.nombreResponsable"
          :apellido="datosVistaDefensa.apellidoResponsable" :correo="datosVistaDefensa.correoResponsable"
          :telefono="datosVistaDefensa.telefonoResponsable" :responsable="datosVistaDefensa.responsable" />
      </div>

      <div v-if="validarRol('secretaria')">
        <TablaSeguimientoProcesoTitulacion :logsProcesoTitulacion="logsProcesados" />
      </div>

    </div>
  </div>
</template>

<script>
import BarraProgreso from '../components/BarraProgreso.vue';
import Modal from '@/modules/titulacion/components/Modal.vue';
import InformacionResponsable from '@/modules/procesos/components/InformacionResponsable.vue';
import TablaSeguimientoProcesoTitulacion from '@/modules/procesos/components/TablaSeguimientoLogs.vue'
import BotonRecargarDatos from '@/modules/procesos/components/BotonRecargarDatos.vue';
import { actualizarPasoStore, obtenerRutaPaso } from '@/utils/recargarDatosUtils';

import { obtenerLogTitulacionFiltrado } from '@/modules/procesos/helpers/logsProcesoCliente'
import { formatFecha } from '@/utils/dateUtils.js';
import { validarStoreNoNull } from '@/utils/dataValidationUtils';
import { useAuthStore } from "@/stores/authStore";
import { usePasoProcesoStore } from '@/stores/pasoStore';
import { useProcesoStore } from '@/stores/procesoStore'

import { obtenerProcesoTitulacion, actualizarProcesoTitulacion, insertarCalificacionPasoEspecifico, obtenerTutorTitulacion, buscarPersonasTribunal, insertarPersonaTribunalDos, insertarPersonaTribunalUno, actualizarFechaDefensa, obtenerFechaDefensa } from '../helpers/TitulacionCliente'
import { insertarCarpetaDocumento, actualizarUrlDocumentoPaso, obtenerUrlDocumentoPaso, exiteUrlDocumento } from '@/modules/procesos/helpers/carpetaDocumentoCliente';
import { asignarResponsablePaso, actualizarPaso, buscarPaso } from '../../procesos/helpers/pasosProcesoCliente';
import { listarPersonasPorRol, listarPersonasPorRolExcluyendo, obtenerPersona } from '@/modules/users/helpers/personaCliente';

import VueDatePicker from '@vuepic/vue-datepicker';
import '@vuepic/vue-datepicker/dist/main.css'
import { ROLES } from '@/constants/constants';



const pasoStore = usePasoProcesoStore();
const procesoStore = useProcesoStore();


export default {
  components: {
    BarraProgreso,
    Modal,
    InformacionResponsable, VueDatePicker,
    TablaSeguimientoProcesoTitulacion,
    BotonRecargarDatos
  },
  data() {
    return {
      showWarning: false,
      showConfirm: false,
      showSuccess: false,

      showSuccessFecha: false,
      showSuccessGrade: false,
      showConfirmObservaciones: false,
      warningMessage: '',
      confirmMessage: '',
      puedeCalificar: true, // Cambiar según el rol del usuario
      accionConfirmada: false, // Estado para bloquear cambios después de confirmar
      selectedReporteStatus: '',
      documentacionAprobada: false,
      mostrarFormularioAprobacionDocumentacion: true,
      mostrarFormularioAsignacionTribunal: false,
      FechaDefensaAsignada: false,
      tribunalAsignado: false,
      calificacionEnviada: false,
      calificacionPromedioFinal: null,

      datosVistaDefensa: {
        responsable: 'Secretaría de Posgrado',
        fechaInicio: null,
        estado: null,
        urlDocumentacion: '',
        observaciones: '',
        calificacionTribunal1: null,
        calificacionTribunal2: null,
        tribunal1: '',
        tribunal2: '',
        tribunal3: '',
        tutorId: null,
        fechaDefensa: null,
        descripcionEstadoPaso: '',

        idResponsablePaso: null,
        nombreResponsable: null,
        apellidoResponsable: null,
        telefonoResponsable: null,
        correoResponsable: null
      },
      pasoActualCompletado: {
        fechaInicio: new Date(),
        estado: 'FINALIZADO',
        descripcionEstado: 'Completado',
      },
      pasoActualRechazado: {
        fechaInicio: new Date(),
        estado: 'PENDIENTE',
        descripcionEstado: 'Rechazado',
        observacion: '',
      },

      pasoAnteriorCorregir: {
        fechaInicio: new Date(),
        estado: 'EN_CURSO',
        descripcionEstado: 'Corrigiendo',
      },
      tribunal1: '',
      tribunal2: '',
      tribunal3: '',
      docentesDisponibles: [],
      listaTribunal: [null, null, null],
      calificaciones: [],
      nuevasCalificaciones: [
        { nota: null },
        { nota: null },
        { nota: null },
      ],
      logsProceso: [],
    };
  },


  created() {
    if (this.validarStoreNoNull(pasoStore.getResponsableIdPaso(), pasoStore.getPasoId())) {
      this.inicializarDatos();
    }
  },
  computed: {
    authStore() {
      return useAuthStore();
    },

    logsProcesados() {
      return this.logsProceso;
    },
    promedio() {
      if (this.calificaciones.length < 3) return 0;
      const suma = this.nuevasCalificaciones[0].nota + this.nuevasCalificaciones[1].nota + this.nuevasCalificaciones[2].nota;
      this.calificacionPromedioFinal = suma / this.calificaciones.length;
      return this.calificacionPromedioFinal;
    },
    todasCalificacionesCompletas() {
      console.log(this.calificaciones.length);
      return this.calificaciones.length === 3;
    },
    puedeEnviarCalificaciones() {
      return this.nuevasCalificaciones.some(cal => cal.nota !== null);
    }
  },
  watch: {
    async selectedReporteStatus(newValue) {
      if (newValue === 'linkAprobado') {
        const listaTribunal = await listarPersonasPorRol(ROLES.DOCENTE);
        this.docentesDisponibles = listaTribunal.filter(docente => docente.id !== this.datosVistaDefensa.tutorId);;
      }
    }
  },
  methods: {
    formatFecha,
    validarStoreNoNull,
    // Acceso al store de autenticación para validar roles
    validarRol(rol) {
      return this.authStore.tieneRol(rol);
    },
    validarResponsablePaso(idResponsable) {
      return this.authStore.esResponsablePaso(idResponsable);
    },
    async recargarDatos() {
      try {
        await actualizarPasoStore(pasoStore.getProcesoId())
        const rutaRedireccion = obtenerRutaPaso(pasoStore.getPasoNombre())

        if (this.$route.path === rutaRedireccion) {
          // Estamos en la misma ruta → recargar datos manualmente
          this.resetData();
          await this.inicializarDatos();
        } else {
          // Redirige a otra vista → el nuevo componente se montará y llamará su mounted()
          this.$router.push(rutaRedireccion);
        }
      } catch (error) {
        console.error('Error al recargar los datos:', error);
      }
    },


    async inicializarDatos() {

      this.datosVistaDefensa.urlDocumentacion = await this.obtenerUrlDocumento(pasoStore.getPasoId());
      this.datosVistaDefensa.fechaInicio = pasoStore.getFechaInicio();
      this.datosVistaDefensa.descripcionEstadoPaso = pasoStore.getDescripcionEstado();
      this.datosVistaDefensa.idResponsablePaso = pasoStore.getResponsableIdPaso();
      this.datosVistaDefensa.apellidoResponsable = pasoStore.getApellidoResponsable();
      this.datosVistaDefensa.nombreResponsable = pasoStore.getNombreResponsable();
      this.datosVistaDefensa.telefonoResponsable = pasoStore.getTelefonoResponsable();
      this.datosVistaDefensa.correoResponsable = pasoStore.getCorreoResponsable();

      const { personaTribunal1, personaTribunal2, tutorId } = await obtenerProcesoTitulacion(pasoStore.getProcesoId());
      this.datosVistaDefensa.tutorId = tutorId;

      this.comprobarMostrarSecciones();


      if (this.mostrarFormularioAprobacionDocumentacion) {
        const listaDocentesDisponibles = await listarPersonasPorRol(ROLES.DOCENTE);
        console.log("Docentes disponibles:", listaDocentesDisponibles);

        this.docentesDisponibles = listaDocentesDisponibles.filter(docente => docente.id !== this.datosVistaDefensa.tutorId);
      }

      const personaDirector = await obtenerPersona("fc53c30d-aa21-4a6d-8b57-c60ad7546e74"); //arreglar esto no puede quedar asi es el id del director
      console.log("miuuuuuuuuuuuuu" + personaDirector);


      if (personaTribunal1 != null && personaTribunal2 != null) {
        this.listaTribunal[0] = personaTribunal1;
        this.listaTribunal[1] = personaTribunal2;
        this.listaTribunal[2] = personaDirector.nombre + " " + personaDirector.apellido;

        this.tribunal1 = personaTribunal1;
        this.tribunal2 = personaTribunal2;
        this.tribunal3 = personaDirector.nombre + " " + personaDirector.apellido;;
        console.log("aaaaaaaaaaaaaaaaa " + this.listaTribunal[2])
        this.tribunalAsignado = true;
      }

      const fechaDefensa = await obtenerFechaDefensa(pasoStore.getProcesoId());
      console.log("FEEEEEEEEEEEEEEEEEEEE: " + fechaDefensa)
      if (fechaDefensa !== null && fechaDefensa !== '') {

        this.datosVistaDefensa.fechaDefensa = fechaDefensa;
        console.log("FEEEEEEEEEEEEEEEEEEEEntroooo")
        this.FechaDefensaAsignada = true;
      }

      const { notaTribunal1, notaTribunal2, notaTribunal3 } = await obtenerProcesoTitulacion(pasoStore.getProcesoId());

      if (notaTribunal1 != null && notaTribunal2 != null) {

        this.nuevasCalificaciones[0].nota = notaTribunal1;
        this.nuevasCalificaciones[1].nota = notaTribunal2;
        this.nuevasCalificaciones[2].nota = notaTribunal3;
        this.calificaciones[0] = notaTribunal1;
        this.calificaciones[1] = notaTribunal2;
        this.calificaciones[2] = notaTribunal3;

      }
      if (this.validarRol(ROLES.SECRETARIA)) {
        this.logsProceso = await obtenerLogTitulacionFiltrado(pasoStore.getProcesoId());
      }



    },
    async obtenerUrlDocumento(pasoId) {
      const { url } = await obtenerUrlDocumentoPaso(pasoId - 1);
      return url;  // Retorna directamente el atributo url
    },

    async guardarDocumentoAprobado() {
      const documento = {
        pasoId: pasoStore.getPasoId(),
        procesoId: pasoStore.getProcesoId(),
        url: this.datosVistaDefensa.urlDocumentacion
      };
      await insertarCarpetaDocumento(documento);

      this.documentacionAprobada = true;
      this.mostrarFormularioAprobacionDocumentacion = false;
      this.mostrarFormularioAsignacionTribunal = true;

    },
    async enviarObservaciones() {
      try {
        this.pasoActualRechazado.observacion = this.datosVistaDefensa.observaciones
        console.log('Observaciones enviadas:', this.pasoActualRechazado);

        const response = await actualizarPaso(pasoStore.getPasoId(), this.pasoActualRechazado);
        pasoStore.setDescripcionEstado(response.descripcionEstado);
        this.datosVistaDefensa.descripcionEstadoPaso = pasoStore.getDescripcionEstado();

        await actualizarPaso(pasoStore.getPasoId() - 1, this.pasoAnteriorCorregir);
        this.logsProceso = await obtenerLogTitulacionFiltrado(pasoStore.getProcesoId());
      }
      catch (error) {
        console.error('Error al enviar las observaciones:', error);
      }
      this.showConfirmObservaciones = false
    },

    validarCamposEnviarObservaciones() {
      if (!this.datosVistaDefensa.observaciones) {
        this.warningMessage = 'Por favor, ingrese las observaciones';
        this.showWarning = true;
        return
      }

      this.showConfirmObservaciones = true;
    },

    async asignarTribunal() {
      try {
        let index = 0;
        console.log('Lista Tribunal:', this.tribunal1);
        console.log('Lista Tribunal:', this.tribunal2);
        console.log('Lista Tribunal:', this.tribunal3);

        const procesoTitulacion = {
          id: pasoStore.getProcesoId(),
          personaTribunal1: this.tribunal1,
          personaTribunal2: this.tribunal2,
          personaTribunal3: this.tribunal3,
          tipoProceso: 'TITULACION'
        }
        await actualizarProcesoTitulacion(pasoStore.getProcesoId(), procesoTitulacion);
        // for (let persona of this.listaTribunal) {
        //   let personaTribunal = {
        //     procesoId: pasoStore.getProcesoId(),
        //     id: persona.id,
        //     nombre: persona.nombre,
        //     apellido: persona.apellido
        //   };
        //   console.log('Persona Tribunal:', personaTribunal + ' ' + index);

        //   if (index === 0) {
        //     await insertarPersonaTribunalUno(pasoStore.getProcesoId(), personaTribunal);
        //   } else if (index === 1) {
        //     await insertarPersonaTribunalDos(pasoStore.getProcesoId(), personaTribunal);
        //   } else if (index === 2) {
        //     await actualizarProcesoTitulacion(pasoStore.getProcesoId(), personaTribunal);
        //   }
        //   index++;
        // }
      } catch (error) {
        console.log('Error al enviar los datos del tribunal:', error);
      }

      this.showConfirm = false;
      this.tribunalAsignado = true;
      this.showSuccess = true;

    },

    async guardarFechaDefensa() {

      try {
        const date = new Date(this.datosVistaDefensa.fechaDefensa);
        const fechaDefensa = new Date(this.datosVistaDefensa.fechaDefensa)
          .toISOString()
          .slice(0, 19); // Esto da formato ISO: '2025-04-25T05:20:00'

        const procesoTitulacion = {
          id: pasoStore.getProcesoId(),
          fechaDefensa: fechaDefensa,
          tipoProceso: 'TITULACION'
        }
        await actualizarProcesoTitulacion(pasoStore.getProcesoId(), procesoTitulacion);

      } catch (error) {
        console.log('Error al enviar la fecha de la defensa:', error);
      }
      this.FechaDefensaAsignada = true;


    },


    async enviarCalificaciones() {

      try {
        const notasInvalidas = this.nuevasCalificaciones
          .filter(cal => cal.nota !== null)
          .some(cal => cal.nota < 0 || cal.nota > 20);
        if (notasInvalidas) {
          this.warningMessage = 'Las notas deben estar entre 0 y 20';
          this.showWarning = true;
          return;
        }
        console.log("notasss.: " + this.nuevasCalificaciones[0].nota + " y " + this.nuevasCalificaciones[1].nota)
        for (let i = 0; i < this.nuevasCalificaciones.length; i++) {
          this.calificaciones[i] = this.nuevasCalificaciones[i].nota
        }

        console.log("cali " + this.calificaciones[0])
        console.log("cali " + this.calificaciones[1])
        console.log("cali " + this.calificaciones[2])

        const procesoTitulacionCalificaciones = {
          id: pasoStore.getProcesoId(),
          tipoProceso: 'TITULACION',
          notaTribunal1: this.nuevasCalificaciones[0].nota,
          notaTribunal2: this.nuevasCalificaciones[1].nota,
          notaTribunal3: this.nuevasCalificaciones[2].nota,
          fechaDefensa: new Date(this.datosVistaDefensa.fechaDefensa)
            .toISOString()
            .slice(0, 19) //arreglar esto ESTAFECHA YA SE SETEO ANTES Y ESTOY VOLVIENDO A SETEAR LA FECHA,
          // (   PEROSSI LA QUTIO SE INGRESA NULL PORQ QUITE LA RESTRIOCCION EN EL BACK PARA Q ACEPTE NULL PARA LA PARTE DEL ELSE)
        };
        //await actualizarProcesoTitulacion(pasoStore.getProcesoId(), procesoTitulacionCalificaciones);
        //acutaliar paso para adelante o reiniciar lafecha de defensa y las notas
        this.calificacionPromedioFinal = this.promedio;
        console.log("aaaaaaaaaacasadasdasd " + this.calificacionPromedioFinal)
        if (this.calificacionPromedioFinal >= 15) {
          await actualizarProcesoTitulacion(pasoStore.getProcesoId(), procesoTitulacionCalificaciones);
          await actualizarPaso(pasoStore.getPasoId(), this.pasoActualCompletado);
        } else {
          const procesoTitulacionReprogramado = {
            id: pasoStore.getProcesoId(),
            tipoProceso: 'TITULACION',
            notaTribunal1: null,
            notaTribunal2: null,
            notaTribunal3: null,
            fechaDefensa: null
          };
          await actualizarProcesoTitulacion(pasoStore.getProcesoId(), procesoTitulacionReprogramado);
        }
      } catch (error) {
        console.log('Error al enviar las calificaciones:', error);
      }


      this.showSuccessGrade = true;
      this.calificacionEnviada = true;
    },

    async validarTribunal() {
      // Verificar si falta un miembro
      try {
        this.tribunal1 = this.listaTribunal[0].nombre + " " + this.listaTribunal[0].apellido
        this.tribunal2 = this.listaTribunal[1].nombre + " " + this.listaTribunal[1].apellido
        const personaDirector = await obtenerPersona("fc53c30d-aa21-4a6d-8b57-c60ad7546e74"); ///provicional e debe cambiar!!!!!!!!!!!!!!!!!!!!!!!!
        this.tribunal3 = personaDirector.nombre + " " + personaDirector.apellido
        this.listaTribunal[2] = personaDirector
        console.log("tribunalesssssssssssssssssssss 333333333333333333333: " + this.tribunal3);

        if ((!this.listaTribunal[0] || !this.listaTribunal[1]) || (!this.listaTribunal[0] && !this.listaTribunal[1])) {

          this.warningMessage = 'Debe seleccionar los dos miembros del tribunal';
          this.showWarning = true;
          return;
        }


        // Verificar si son el mismo miembro
        if (this.listaTribunal[0].id === this.listaTribunal[1].id) {
          this.warningMessage = 'Los miembros del tribunal deben ser diferentes';
          this.showWarning = true;
          return;
        }

        // Si pasa todas las validaciones

        this.showConfirm = true;
      } catch (error) {
        console.log('Error al enviar las calificaciones:', error);
      }

    },

    validarFechaDefensa() {
      if (!this.datosVistaDefensa.fechaDefensa) {
        this.warningMessage = 'Por favor, ingrese la fecha de defensa';
        this.showWarning = true;
        return;
      }
      this.showConfirm = true;
    },

    resetData() {
      Object.assign(this.$data, this.getDefaultData());
    },

    getDefaultData() {
      return {
        showWarning: false,
        showConfirm: false,
        showSuccess: false,

        showSuccessFecha: false,
        showSuccessGrade: false,
        showConfirmObservaciones: false,
        warningMessage: '',
        confirmMessage: '',
        puedeCalificar: true, // Cambiar según el rol del usuario
        accionConfirmada: false, // Estado para bloquear cambios después de confirmar
        selectedReporteStatus: '',
        documentacionAprobada: false,
        mostrarFormularioAprobacionDocumentacion: true,
        mostrarFormularioAsignacionTribunal: false,
        FechaDefensaAsignada: false,
        tribunalAsignado: false,
        calificacionEnviada: false,
        calificacionPromedioFinal: null,

        datosVistaDefensa: {
          responsable: 'Secretaría de Posgrado',
          fechaInicio: null,
          estado: null,
          urlDocumentacion: '',
          observaciones: '',
          calificacionTribunal1: null,
          calificacionTribunal2: null,
          tribunal1: '',
          tribunal2: '',
          tribunal3: '',
          tutorId: null,
          fechaDefensa: null,
          descripcionEstadoPaso: '',

          idResponsablePaso: null,
          nombreResponsable: null,
          apellidoResponsable: null,
          telefonoResponsable: null,
          correoResponsable: null
        },
        pasoActualCompletado: {
          fechaInicio: new Date(),
          estado: 'FINALIZADO',
          descripcionEstado: 'Completado',
        },
        pasoActualRechazado: {
          fechaInicio: new Date(),
          estado: 'PENDIENTE',
          descripcionEstado: 'Rechazado',
          observacion: '',
        },

        pasoAnteriorCorregir: {
          fechaInicio: new Date(),
          estado: 'EN_CURSO',
          descripcionEstado: 'Corrigiendo',
        },
        tribunal1: '',
        tribunal2: '',
        tribunal3: '',
        docentesDisponibles: [],
        listaTribunal: [null, null, null],
        calificaciones: [],
        nuevasCalificaciones: [
          { nota: null },
          { nota: null },
          { nota: null },
        ],
        logsProceso: [],
      };

    },
    esUrlValida(url) {
      const regex = /^(https?:\/\/)[^\s$.?#].[^\s]*$/;
      return regex.test(url);
    },
    validarNumero(event, index) {
      let valor = event.target.value;

      // Eliminar todo excepto números
      valor = valor.replace(/[^0-9]/g, '');

      // Eliminar ceros a la izquierda
      valor = valor.replace(/^0+/, '') || '0';

      // Limitar máximo a 20
      if (valor > 20) {
        valor = '20';
      }

      // Actualizar el modelo de datos usando el índice
      this.nuevasCalificaciones[index].nota = parseInt(valor);

      // Forzar actualización del valor en el input
      event.target.value = valor;
    },


    async comprobarMostrarSecciones() {
      if (await exiteUrlDocumento(pasoStore.getPasoId())) {
        this.mostrarFormularioAprobacionDocumentacion = false;
        this.mostrarFormularioAsignacionTribunal = true;
      }
    },

    calcularNotaFinal() {
      this.notaFinal = (this.calificaciones[0].nota + this.calificaciones[1].nota + this.calificaciones[2].nota) / 3;
    }

  }
};
</script>