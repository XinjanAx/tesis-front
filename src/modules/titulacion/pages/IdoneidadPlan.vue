<template>
  <div class="min-h-scree dark:bg-gray-800 dark:border-gray-700">
    <div
      class="max-w-full mx-auto rounded-lg shadow-md text-gray-900 dark:text-white p-10 dark:bg-gray-800 dark:border-gray-700">
      <h1 class="text-4xl font-bold text-center mb-4">Proceso de titulación</h1>
      <div class="overflow-hidden relative mb-8">
        <BarraProgreso :currentStep="3" class="w-full" />
      </div>

      <h2 class="text-2xl font-medium mb-4">Paso 3. Revisión de idoneidad
        <BotonRecargarDatos @click="recargarDatos" />
      </h2>

      <div class="gap-12">
        <div class="mb-1">

          <p class="text-gray-900 dark:text-white">Responsable: {{ datosVistaRevIdoneidad.responsable }}</p>
          <p class="text-gray-900 dark:text-white">Fecha inicial etapa: {{
            formatFecha(datosVistaRevIdoneidad.fechaInicio) }}</p>
        </div>
      </div>


      <div v-if="validarResponsablePaso(datosVistaRevIdoneidad.idResponsablePaso)">
        <div class="flex grid-cols-2 my-10 xl:-mt-14  xl:grid ">
          <div></div>
          <InstruccionesDocenteRevisor />
        </div>
        <div class="mb-8">
          <div class="mb-6">
            <label for="link-documentacion" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              Enlace de la documentación aprobada por secretaria de posgrado
            </label>
            <a :href="datosVistaRevIdoneidad.urlDocumentacionSecretaria" target="_blank"
              class=" text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300">
              {{ datosVistaRevIdoneidad.urlDocumentacionSecretaria === '' ? 'Sin link' :
                datosVistaRevIdoneidad.urlDocumentacionSecretaria
              }}
            </a>
          </div>
          <div
            v-if="datosVistaRevIdoneidad.descripcionEstado === 'En curso' && datosVistaRevIdoneidad.observacion !== null">
            <label for="link-documentacion" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              Enlace del plan de titulación enviado por el estudiante
            </label>
            <a :href="datosVistaRevIdoneidad.urlPlanTitulacionEstudiante" target="_blank"
              class="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300">
              {{ datosVistaRevIdoneidad.urlPlanTitulacionEstudiante === '' ? 'Sin link' :
                datosVistaRevIdoneidad.urlPlanTitulacionEstudiante
              }}
            </a>
          </div>

        </div>

        <!-- Campo de observaciones Desde Direccion de posgrado -->
        <div v-if="datosVistaRevIdoneidad.descripcionEstado === 'Corrigiendo'">
          <div class="flex items-center mb-2">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 mr-1 text-yellow-500 dark:text-yellow-300 "
              fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round"
              stroke-linejoin="round">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 6v6m0 4h.01" />
            </svg>
            <label class="block text-sm font-bold text-yellow-500 dark:text-yellow-300 ">
              Observaciones desde la Direccion de Posgrado
            </label>
          </div>
          <div class="space-y-2 mb-4">
            <label class="block text-base text-gray-500 border border-yellow-300 bg-yellow-50  p-2 rounded-lg">
              {{ datosVistaRevIdoneidad.observacion }}
            </label>
          </div>
        </div>

        <div v-if="mostrarFormularioEnvio">

          <div class="mb-8">
            <label for="link-informe" class="block mb-4 text-sm font-medium text-gray-900 dark:text-white">
              1. Ingrese el enlace del informe de idoneidad correspondiente a la rúbrica de evaluación.
            </label>
            <input v-model="datosVistaRevIdoneidad.urlInforme" type="url" id="link-informe"
              aria-describedby="link-informe-explanation"
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              placeholder="https://onedrive.com/ejemplo/carpeta/informe">
          </div>

          <div v-if="datosVistaRevIdoneidad.descripcionEstado === 'En curso'">
            <!--Radio button para elegir si aprueba el plan o no-->
            <div class="mb-8">
              <label class="block mb-4 text-sm font-medium text-gray-900 dark:text-white">
                2. Marque una opción, dependiendo si cumple o no con los requisitos de la documentación
              </label>
              <div class="space-y-2 mb-4">
                <label v-for="(texto, clave) in acciones" :key="clave" class="block text-base">
                  <input type="radio" :value="clave" v-model="accionSeleccionada"> {{ texto }}
                </label>
              </div>
            </div>

            <!-- Campo de observaciones (solo si envia informe con observaciones) -->
            <div v-if="accionSeleccionada === 'CORREGIR'" class="mb-8">
              <label class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                Escriba las observaciones correspondientes a los documentos (máximo 250 caracteres)
              </label>
              <label for="datosVistaRevIdoneidad.observacion"
                class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                Observaciones
              </label>
              <textarea v-model="datosVistaRevIdoneidad.observacionTextArea" id="observacion" rows="3" maxlength="250"
                class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                placeholder="Ingrese las observaciones"></textarea>
            </div>

            <!-- Botón para enviar el informe -->
            <div class="mb-8">
              <button @click="validarEnvio"
                :class="accionSeleccionada === 'APROBAR' ? 'bg-blue-500' : accionSeleccionada === 'CORREGIR' ? 'bg-red-500' : accionSeleccionada === 'RECHAZAR' ? 'bg-red-500' : ''"
                class="bg-blue-500  text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline">
                ENVIAR
              </button>
            </div>
          </div>
          <div v-else>
            <button @click="validarEnvioCorreccion"
              class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline">
              Enviar
            </button>
          </div>

        </div>
        <div v-else class="mb-8 p-4 bg-green-100 rounded-lg dark:bg-green-800">
          <p class="text-green-700 dark:text-green-200">
            ✔️ Se ha procesado la petición correctamente.
          </p>
        </div>
        <!-- Modal de Advertencia -->
        <Modal :showWarning="showWarningEmptyUrl" :tituloAdvertencia="'URL requerido'"
          :mensajeAdvertencia="warningMessage" @cerrar-modal="showWarningEmptyUrl = false" />

        <!-- Modal confirmación envío -->
        <Modal :showConfirmacion="showConfirmarEnvio" :mensajeConfirmacion="'¿Está seguro de enviar el informe'"
          @cerrar-modal="showConfirmarEnvio = false" @confirmar-accion="enviarinforme" />

        <Modal :showConfirmacion="showConfirmarEnvioCorregir"
          :mensajeConfirmacion="'¿Está seguro de enviar las correcciones del informe?'"
          @cerrar-modal="showConfirmarEnvioCorregir = false" @confirmar-accion="confirmarEnviarAprobar" />

        <!-- Modal éxito envío -->
        <Modal :showExito="showSuccessEnvio" :mensajeExito="'El informe ha sido enviado a secretaría correctamente.'"
          @cerrar-modal="showSuccessEnvio = false" />
      </div>
      <div v-else>
        <InformacionResponsable :nombre="datosVistaRevIdoneidad.nombreResponsable"
          :apellido="datosVistaRevIdoneidad.apellidoResponsable" :correo="datosVistaRevIdoneidad.correoResponsable"
          :telefono="datosVistaRevIdoneidad.telefonoResponsable" :responsable="datosVistaRevIdoneidad.responsable" />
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
import InstruccionesDocenteRevisor from '../components/InstruccionesDocenteRevisor.vue';
import BotonRecargarDatos from '@/modules/procesos/components/BotonRecargarDatos.vue';

import { formatFecha } from '@/utils/dateUtils.js';
import { validarStoreNoNull } from '@/utils/dataValidationUtils';
import { actualizarPasoStore, obtenerRutaPaso } from '@/utils/recargarDatosUtils';
import { usePasoProcesoStore } from '@/stores/pasoStore';
import { useProcesoStore } from '@/stores/procesoStore'
import { useAuthStore } from "@/stores/authStore";
import TablaSeguimientoProcesoTitulacion from '@/modules/procesos/components/TablaSeguimientoLogs.vue'
import { obtenerLogTitulacionFiltrado } from '@/modules/procesos/helpers/logsProcesoCliente'

import { insertarCalificacionPasoEspecifico } from '../helpers/TitulacionCliente'
import { insertarCarpetaDocumento, actualizarUrlDocumentoPaso, obtenerUrlDocumentoPaso, exiteUrlDocumento } from '@/modules/procesos/helpers/carpetaDocumentoCliente';
import { asignarResponsablePaso, actualizarPaso, buscarPaso } from '../../procesos/helpers/pasosProcesoCliente';

const pasoStore = usePasoProcesoStore();
const procesoStore = useProcesoStore();

export default {
  components: {
    BarraProgreso,
    Modal,
    InformacionResponsable,
    TablaSeguimientoProcesoTitulacion,
    InstruccionesDocenteRevisor,
    BotonRecargarDatos
  },

  data() {
    return {
      // Variables para control de vistas
      showConfirmarEnvio: false,
      showSuccessEnvio: false,
      showConfirmarEnvioCorregir: false,
      showWarningEmptyUrl: false,
      warningMessage: '',
      mostrarFormularioEnvio: false,


      accionSeleccionada: null,
      acciones: {
        APROBAR: 'Aprobar el plan como se presenta',
        CORREGIR: 'Realizar las correcciones sustanciales y enviar para nueva revisión',
        RECHAZAR: 'Rechazar el plan'
      },
      datosVistaRevIdoneidad: {
        responsable: 'Docente revisor',
        fechaInicio: null,
        urlDocumentacionSecretaria: '',
        urlPlanTitulacionEstudiante: '',
        urlInforme: '',
        observacion: '',
        observacionTextArea: '',
        descripcionEstado: '',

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
      pasoSiguientePendiente: {
        fechaInicio: new Date(),
        estado: 'EN_CURSO',
        descripcionEstado: 'En curso',

      },
      pasoActualRechazado: {
        estado: 'PENDIENTE',
        descripcionEstado: 'Rechazado',
        observacion: '',
      },
      pasoAnteriorCorregir: {
        fechaInicio: new Date(),
        estado: 'EN_CURSO',
        descripcionEstado: 'Corrigiendo',
        observacion: '',

      },
      // Datos del paso / proceso
      ID_DIRECTOR: 2,
      logsProceso: [],
    };
  },

  watch: {

  },
  created() {


  },

  mounted() {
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
    }

  },

  methods: {


    formatFecha,
    validarStoreNoNull,
    // Acceso al store de autenticación para validar roles
    validarRol(rol) {
      return this.authStore.tieneRol(rol);
    },
    validarRoles(roles) {
      return this.authStore.tieneAlgunRol(roles);
    },
    validarResponsablePaso(idResponsable) {
      return this.authStore.esResponsablePaso(idResponsable);
    },

    async recargarDatos() {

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
    },


    async inicializarDatos() {
      this.datosVistaRevIdoneidad.urlDocumentacionSecretaria = await this.obtenerUrlDocumentoPaso();

      this.datosVistaRevIdoneidad.fechaInicio = pasoStore.getFechaInicio();
      this.datosVistaRevIdoneidad.descripcionEstado = pasoStore.getDescripcionEstado();

      if (this.datosVistaRevIdoneidad.descripcionEstado === 'Corrigiendo') {
        const { observacion } = await buscarPaso(pasoStore.getPasoId() + 1)
        this.datosVistaRevIdoneidad.observacion = observacion;
      } else {
        this.datosVistaRevIdoneidad.observacion = pasoStore.getObservacion();
      }

      if (this.validarRol('secretaria')) {
        this.logsProceso = await obtenerLogTitulacionFiltrado(pasoStore.getProcesoId());
      }
      this.datosVistaRevIdoneidad.idResponsablePaso = pasoStore.getResponsableIdPaso();
      this.datosVistaRevIdoneidad.apellidoResponsable = pasoStore.getApellidoResponsable();
      this.datosVistaRevIdoneidad.nombreResponsable = pasoStore.getNombreResponsable();
      this.datosVistaRevIdoneidad.telefonoResponsable = pasoStore.getTelefonoResponsable();
      this.datosVistaRevIdoneidad.correoResponsable = pasoStore.getCorreoResponsable();
      this.comprobarMostrarInput();

    },

    //obteine el url del paso anterior
    async obtenerUrlDocumentoPaso() {
      try {
        // Intentar obtener la URL del paso (CORRECCION_PLAN)
        const pasoId = pasoStore.getPasoId();
        if (await exiteUrlDocumento(pasoId + 1)) {
          const responseCorrecion = await obtenerUrlDocumentoPaso(pasoId + 1);
          return responseCorrecion.url;
        }
        // Si no se encontró la url en el paso (CORRECCION_PLAN), obtiene la url del paso (propuesta_titulacion)
        const responsePropuesta = await obtenerUrlDocumentoPaso(pasoId - 1);
        const responsePlan = await obtenerUrlDocumentoPaso(pasoId - 2);
        this.datosVistaRevIdoneidad.urlPlanTitulacionEstudiante = responsePlan.url
        return responsePropuesta.url;

      } catch (error) {
        console.error('Error al obtener la URL del documento:', error);
        //return '';  // Retornar un valor seguro en caso de error
      }
    },


    enviarinforme() {

      const accionesRadioButtons = {
        APROBAR: this.confirmarEnviarAprobar,
        CORREGIR: this.confirmarEnviarCorregir,
        RECHAZAR: this.confirmarEnviarRechazar
      };
      const accionEjecutar = accionesRadioButtons[this.accionSeleccionada];
      if (accionEjecutar) accionEjecutar(); // Llama al método correspondiente
    },



    confirmarEnviarAprobar() {
      try {
        this.guardarUrlDocumento();

        this.actualizarPasosProceso(pasoStore.getPasoId());
      } catch (error) {
        console.error('Error al enviar el informe:', error);
      }
      this.showConfirmarEnvio = false;
      this.showConfirmarEnvioCorregir = false
      this.showSuccessEnvio = true;
      this.mostrarFormularioEnvio = false

    },



    confirmarEnviarCorregir() {
      try {
        this.guardarUrlDocumento();

        this.actualizarPasosProceso(pasoStore.getPasoId());
      }
      catch (error) {
        console.error('Error al enviar el informe:', error);
      }
      this.showConfirmarEnvio = false;
      this.showSuccessEnvio = true;
      this.mostrarFormularioEnvio = false
    },

    confirmarEnviarRechazar() {
      try {
        this.guardarUrlDocumento();
        this.actualizarPasosProceso(pasoStore.getPasoId());
      } catch (error) {
        console.error('Error al enviar el informe:', error);
      }
      this.showConfirmarEnvio = false;
      this.showSuccessEnvio = true;
      this.mostrarFormularioEnvio = false
    },


    async guardarUrlDocumento() {
      const documento = {
        pasoId: pasoStore.getPasoId(),
        procesoId: pasoStore.getProcesoId(),
        url: this.datosVistaRevIdoneidad.urlInforme,
      }
      if (await exiteUrlDocumento(documento.pasoId)) {
        await actualizarUrlDocumentoPaso(documento)
      } else {
        await insertarCarpetaDocumento(documento)
      }
    },

    async actualizarPasosProceso(pasoId) {
      try {
        if (this.accionSeleccionada === 'APROBAR') {
          await this.actualizarPasosAvanzar(pasoId);
        } else {
          await this.actualizarPasosCorregir(pasoId);
        }
      } catch (error) {
        console.error('Error al actualizar el informe:', error);
      }
    },

    async actualizarPasosCorregir(pasoId) {
      try {
        if (this.datosVistaRevIdoneidad.observacionTextArea === '' || this.datosVistaRevIdoneidad.observacionTextArea === undefined || this.datosVistaRevIdoneidad.observacionTextArea === null) {
          this.pasoActualRechazado.observacion = 'plan de titulación rechazado'
        } else {
          this.pasoActualRechazado.observacion = this.datosVistaRevIdoneidad.observacionTextArea
        }


        const responsePasoActualizado = await actualizarPaso(pasoId, this.pasoActualRechazado);
        pasoStore.setDescripcionEstado(responsePasoActualizado.descripcionEstado);
        this.pasoActualRechazado.descripcionEstado = responsePasoActualizado.descripcionEstado

        await actualizarPaso(pasoId - 1, this.pasoAnteriorCorregir);

        console.log("Paso Corregir Plan activado - correctamente.");
      } catch (error) {
        console.error("Error al actualizar los pasos:", error);
      }
      console.log('actualizarPasosCorregir' + pasoId);
    },

    async actualizarPasosAvanzar(pasoId) {
      try {

        this.pasoActualCompletado.observacion = this.datosVistaRevIdoneidad.descripcionEstado === 'En curso' ? this.datosVistaRevIdoneidad.observacion : '';
        this.datosVistaRevIdoneidad.observacion = this.datosVistaRevIdoneidad.observacion ? this.datosVistaRevIdoneidad.observacion : '';
        const responsePasoActualizado = await actualizarPaso(pasoId, this.pasoActualCompletado);


        if (this.datosVistaRevIdoneidad.descripcionEstado === 'En curso') {
          await asignarResponsablePaso(pasoId + 1, this.ID_DIRECTOR);
        }
        await actualizarPaso(pasoId + 1, this.pasoSiguientePendiente);

        pasoStore.setDescripcionEstado(responsePasoActualizado.descripcionEstado);

        console.log("Flujo actualizado hacia ADELANTE - correcto.");
      } catch (error) {
        console.error("Error al actualizar los pasos:", error);
      }



    },


    // valida que se haya insertado un URL y se haya seleccionado una accion
    validarEnvio() {
      if (!this.validarUrl(this.datosVistaRevIdoneidad.urlInforme)) {
        this.warningMessage = 'Por favor, ingrese el enlace del informe';
        this.showWarningEmptyUrl = true;
        return;
      }
      if (!this.accionSeleccionada) {
        this.warningMessage = 'Por favor, seleccione una acción';
        this.showWarningEmptyUrl = true;
        return;
      }

      if (this.accionSeleccionada === 'CORREGIR' && this.datosVistaRevIdoneidad.observacion === '') {
        this.warningMessage = 'Por favor, llene el campo de observaciones';
        this.showWarningEmptyUrl = true;
        return;
      }

      this.showConfirmarEnvio = true;

    },

    validarEnvioCorreccion() {
      if (!this.validarUrl(this.datosVistaRevIdoneidad.urlInforme)) {
        this.warningMessage = 'Por favor, ingrese el URL del informe';
        this.showWarningEmptyUrl = true;
        return;
      }
      this.accionSeleccionada = 'APROBAR';
      this.showConfirmarEnvioCorregir = true;

    },

    resetData() {
      Object.assign(this.$data, this.getDefaultData());
    },

    getDefaultData() {
      return {
        showConfirmarEnvio: false,
        showSuccessEnvio: false,
        showConfirmarEnvioCorregir: false,
        showWarningEmptyUrl: false,
        warningMessage: '',
        mostrarFormularioEnvio: false,


        accionSeleccionada: null,
        acciones: {
          APROBAR: 'Aprobar el plan como se presenta',
          CORREGIR: 'Realizar las correcciones sustanciales y enviar para nueva revisión',
          RECHAZAR: 'Rechazar el plan'
        },
        datosVistaRevIdoneidad: {
          responsable: 'Docente revisor',
          fechaInicio: null,
          urlDocumentacionSecretaria: '',
          urlPlanTitulacionEstudiante: '',
          urlInforme: '',
          observacion: '',
          observacionTextArea: '',
          descripcionEstado: '',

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
        pasoSiguientePendiente: {
          fechaInicio: new Date(),
          estado: 'EN_CURSO',
          descripcionEstado: 'En curso',

        },
        pasoActualRechazado: {
          estado: 'PENDIENTE',
          descripcionEstado: 'Rechazado',
          observacion: '',
        },
        pasoAnteriorCorregir: {
          fechaInicio: new Date(),
          estado: 'EN_CURSO',
          descripcionEstado: 'Corrigiendo',
          observacion: '',

        },
        // Datos del paso / proceso
        ID_DIRECTOR: 2,
        logsProceso: [],
      };
    },

    // Valida si el URL está vacío
    validarUrl(url) {
      const regex = /^(https?:\/\/)[^\s$.?#].[^\s]*$/;
      return regex.test(url);
    },

    // Limpia las observaciones cuando se cambia la acción
    clearObservations() {
      this.datosVistaRevIdoneidad.observacion = ''
    },

    comprobarMostrarInput() {

      return pasoStore.getDescripcionEstado() === 'En curso' || pasoStore.getDescripcionEstado() === 'Corrigiendo' ? this.mostrarFormularioEnvio = true : this.mostrarFormularioEnvio = false;
    },

  },
};
</script>