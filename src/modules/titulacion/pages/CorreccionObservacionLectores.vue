<template>
  <div class="min-h-screen  dark:bg-gray-800 dark:border-gray-700">
    <div
      class="max-w-full mx-auto rounded-lg shadow-md text-gray-900 dark:text-white p-10 dark:bg-gray-800 dark:border-gray-700">
      <h1 class="text-4xl font-bold text-center mb-4">Proceso de titulación</h1>
      <div class="overflow-hidden relative mb-8">
        <BarraProgreso :currentStep="9" class="w-full" />
      </div>

      <div class="mb-8">
        <h2 class="text-2xl font-medium mb-4">Paso 9. Corrección observación lectores
          <BotonRecargarDatos @click="recargarDatos" />
        </h2>
        <p class="text-gray-900 dark:text-white">Responsable: {{ datosVistaCorreccionObsLector.responsable }}
          {{ datosVistaCorreccionObsLector.nombreResponsable }} {{ datosVistaCorreccionObsLector.apellidoResponsable }}
        </p>
        <p class="text-gray-900 dark:text-white">Fecha inicial etapa: {{
          formatFecha(datosVistaCorreccionObsLector.fechaInicio) }}</p>
      </div>

      <div v-if="validarResponsablePaso(datosVistaCorreccionObsLector.idResponsablePaso)">
        <div class="mb-4">
          <label class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
            1. Links de informes emitidos por los lectores
          </label>
        </div>


        <div class="mb-8"
          v-if="datosVistaCorreccionObsLector.urlInformeLector1 || datosVistaCorreccionObsLector.urlInformeLector2">
          <!-- Link del informe con observaciones enviado por los lectores -->
          <div class="mb-3 mx-2">
            <label for="helper-text" class="block text-sm text-gray-900 dark:text-white">
              {{ datosVistaCorreccionObsLector.nombreLector1 }}: <a
                v-if="datosVistaCorreccionObsLector.urlInformeLector1" :href="datosVistaCorreccionObsLector
                  .urlInformeLector1" target="_blank"
                class="text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300">
                {{ datosVistaCorreccionObsLector
                  .urlInformeLector1 }}
              </a>
              <span v-else class="text-sm text-gray-500 dark:text-gray-400">ún no ha enviado el informe de
                lectoria</span>
            </label>
          </div>
          <!-- Link del informe con observaciones enviado por los lectores -->
          <div class="mx-2">
            <label for="helper-text" class="block text-sm  text-gray-900 dark:text-white">
              {{ datosVistaCorreccionObsLector.nombreLector2 }}: <a
                v-if="datosVistaCorreccionObsLector.urlInformeLector2" :href="datosVistaCorreccionObsLector
                  .urlInformeLector2" target="_blank"
                class="text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300">
                {{ datosVistaCorreccionObsLector
                  .urlInformeLector2 }}
              </a>
              <span v-else class="text-sm text-gray-500 dark:text-gray-400"> Aún no ha enviado el informe de
                lectoria</span>

            </label>
          </div>

        </div>
        <div v-else>
          <p class="mb-8 text-lg font-bold text-gray-500 dark:text-gray-400">Esperando informes emitidos por los
            lectores
          </p>
        </div>

        <div v-if="mostrarSeccionEnvio">
          <div>
            <label class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              2. Observaciones emitidas por los lectores
            </label>
          </div>
          <div class="md:grid md:grid-cols-2 gap-6 flex flex-wrap">
            <div>
              <div class="md:flex md:grid-cols-2 gap-2 flex flex-wrap">
                <p class="block mb-2 text-sm text-gray-900 dark:text-white">Observaciones Lector: </p>
                <p class="text-sm font-semibold text-gray-900 dark:text-white">{{
                  datosVistaCorreccionObsLector.nombreLector1 }}</p>
              </div>

              <div class=" mb-2 border p-4 rounded-lg text-xs">
                {{ !datosVistaCorreccionObsLector.observacionLector1 ? ' Sin observaciones' :
                  datosVistaCorreccionObsLector.observacionLector1 }}
              </div>
              <div class="flex justify-center">
                <p class="block mb-8 text-base font-semibold text-gray-900 dark:text-white"
                  :class="{ 'text-red-500': !datosVistaCorreccionObsLector.calificacionLector1, 'text-green-500': datosVistaCorreccionObsLector.calificacionLector1 }">
                  {{
                    !datosVistaCorreccionObsLector.calificacionLector1 ? '(Rechazado) Sin calificación' :
                      mostrarCalificacionAprobada(datosVistaCorreccionObsLector.calificacionLector1) }}
                </p>
              </div>
            </div>

            <div>
              <div class="md:flex md:grid-cols-2 gap-2 flex flex-wrap">
                <p class="block mb-2 text-sm text-gray-900 dark:text-white">Observaciones Lector: </p>
                <p class="text-sm font-semibold text-gray-900 dark:text-white">{{
                  datosVistaCorreccionObsLector.nombreLector2 }}</p>
              </div>
              <div class="mb-2 border p-4 rounded-lg text-xs">
                {{ !datosVistaCorreccionObsLector.observacionLector2 ? ' Sin observaciones' :
                  datosVistaCorreccionObsLector.observacionLector2 }}
              </div>
              <div class="flex justify-center">
                <p class="block mb-8 text-base font-semibold text-gray-900 dark:text-white"
                  :class="{ 'text-red-500': !datosVistaCorreccionObsLector.calificacionLector2, 'text-green-500': datosVistaCorreccionObsLector.calificacionLector2 }">
                  {{

                    !datosVistaCorreccionObsLector.calificacionLector2 ? '(Rechazado) Sin calificación' :
                      mostrarCalificacionAprobada(datosVistaCorreccionObsLector.calificacionLector2) }}
                </p>
              </div>
            </div>
          </div>

          <div v-if="mostrarFormularioEnvio">
            <div>
              <!-- Campo para subir el archivo con correcciones    v-if="mostrarCampoEnviarCorrecciones" -->
              <div class="mb-8">
                <label for="link-correcciones" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                  3. Inserte el link del archivo con las correcciones
                </label>
                <input v-model="datosVistaCorreccionObsLector.urlTrabajoCorreccion" type="url" id="link-correcciones"
                  class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                  placeholder="https://onedrive.com/ejemplo/carpeta/correcciones">
              </div>

              <!-- Botón para enviar correcciones a los lectores -->
              <div class="mb-8">
                <button @click="enviarCorrecciones"
                  class="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline">
                  Enviar correcciones
                </button>
              </div>
            </div>
          </div>
          <!-- Mensaje informativo  v-if="!datosVistaCorreccionObsLector.urlInformeLector1 || !datosVistaCorreccionObsLector.urlInformeLector2" -->
          <div v-else class="mb-8 p-4">
            <div class="mb-8 p-4 bg-green-100 rounded-lg dark:bg-green-800">
              <p class="text-green-700 dark:text-green-200">
                ✔️ Los lectores han aprobado el trabajo de titulación satisfactoriamente
              </p>
            </div>
            <div class="max-w-full flex justify-center">
              <button @click="avanzarSiguientePaso"
                class="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline">
                Continuar Proceso
              </button>
            </div>

          </div>


        </div>
        <!-- Mensaje correcciones enviado   v-if="correccionTrabajoEnviado"-->
        <div v-else class="mb-8 p-4 bg-green-100 rounded-lg dark:bg-green-800">
          <p class="text-green-700 dark:text-green-200">
            ✔️ Las correcciones fueron enviadas a los lectores correctamente, por favor espere la
            aprobación
          </p>
        </div>

        <!-- Modal de Advertencia -->
        <Modal :showWarning="showWarningEmptyUrl" :tituloAdvertencia="'URL requerido'"
          :mensajeAdvertencia="warningMessage" @cerrar-modal="showWarningEmptyUrl = false" />

        <!-- Modal confirmación envío de correcciones -->
        <Modal :showConfirmacion="showConfirmCorrecciones"
          :mensajeConfirmacion="'¿Está seguro de enviar las correcciones a los lectores?'"
          @cerrar-modal="showConfirmCorrecciones = false" @confirmar-accion="confirmarEnvioCorreccion" />

        <!-- Modal éxito envío de correcciones -->
        <Modal :showExito="showSuccessCorrecciones"
          :mensajeExito="'Las correcciones han sido enviadas a los lectores correctamente.'"
          @cerrar-modal="showSuccessCorrecciones = false" />
      </div>

      <div v-else>
        <InformacionResponsable :nombre="datosVistaCorreccionObsLector.nombreResponsable"
          :apellido="datosVistaCorreccionObsLector.apellidoResponsable"
          :correo="datosVistaCorreccionObsLector.correoResponsable"
          :telefono="datosVistaCorreccionObsLector.telefonoResponsable"
          :responsable="datosVistaCorreccionObsLector.responsable" />
      </div>

      <div v-if="validarRoles([ROL_SECRETARIA, ROL_ADMINISTRADOR])">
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
import { recargarDatosPasos } from '@/utils/recargarDatosUtils'
import { obtenerLogTitulacionFiltrado } from '@/modules/procesos/helpers/logsProcesoCliente'
import { formatFecha } from '@/utils/dateUtils.js';
import { useAuthStore } from "@/stores/authStore";
import { usePasoProcesoStore } from '@/stores/pasoStore';
import { useProcesoStore } from '@/stores/procesoStore'
import { ROLES } from '@/constants/constants';
import { insertarCarpetaDocumento, actualizarUrlDocumentoPaso, obtenerUrlDocumentoPaso, exiteUrlDocumento } from '@/modules/procesos/helpers/carpetaDocumentoCliente';
import { asignarResponsablePaso, actualizarPaso, buscarPaso } from '../../procesos/helpers/pasosProcesoCliente';
import { obtenerDatosResponsablePaso } from '../helpers/TitulacionCliente';
import { validarStoreNoNull } from '@/utils/dataValidationUtils';

const pasoStore = usePasoProcesoStore();
const procesoStore = useProcesoStore();

export default {
  components: {
    BarraProgreso,
    Modal,
    InformacionResponsable,
    TablaSeguimientoProcesoTitulacion,
    BotonRecargarDatos
  },

  data() {
    return {
      // Variables para control de vistas
      showConfirmCorrecciones: false,
      showWarningEmptyUrl: false,
      showSuccessCorrecciones: false,
      mensajeConfirmacion: '',
      mensajeExito: '',
      warningMessage: '',
      lector1Aprobado: false,
      lector2Aprobado: false,

      correccionTrabajoEnviado: false,
      urlInformesLectoresCompletos: true,
      lectoriaAprobada: false,
      mostrarCampoEnviarCorrecciones: false,

      //
      mostrarFormularioEnvio: false,
      mostrarSeccionEnvio: false,

      // Datos del paso
      datosVistaCorreccionObsLector: {
        responsable: 'Estudiante',
        fechaInicio: null,
        estado: null,
        urlInformeLector1: null,
        urlInformeLector2: null,
        observacionLector1: '',
        observacionLector2: '',
        nombreLector1: '',
        nombreLector2: '',
        calificacionLector1: null,
        calificacionLector2: null,
        urlTrabajoCorreccion: '',

        idResponsablePaso: null,
        nombreResponsable: null,
        apellidoResponsable: null,
        telefonoResponsable: null,
        correoResponsable: null,
      },
      pasoAnterior: {
        fechaInicio: new Date(),
        estado: 'EN_CURSO',
        descripcionEstado: 'En curso',
      },

      pasoActualCompletado: {
        fechaInicio: new Date(),
        estado: 'FINALIZADO',
        descripcionEstado: 'Completado',
      },
      pasoSiguiente: {
        fechaInicio: new Date(),
        estado: 'EN_CURSO',
        descripcionEstado: 'En curso',
      },

      NOMBRE_PASO_LECTOR_1: 'revision_lector_1',
      NOMBRE_PASO_LECTOR_2: 'revision_lector_2',
      ROL_SECRETARIA: ROLES.SECRETARIA,
      ROL_ADMINISTRADOR: ROLES.ADMINISTRADOR,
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
      try {
        this.datosVistaCorreccionObsLector.fechaInicio = pasoStore.getFechaInicio();
        this.datosVistaCorreccionObsLector.urlInformeLector1 = await this.obtenerUrlDocPaso(pasoStore.getPasoId() - 2);
        this.datosVistaCorreccionObsLector.urlInformeLector2 = await this.obtenerUrlDocPaso(pasoStore.getPasoId() - 1);

        const responseLector1 = await obtenerDatosResponsablePaso(pasoStore.getProcesoId(), this.NOMBRE_PASO_LECTOR_1);
        this.datosVistaCorreccionObsLector.observacionLector1 = responseLector1.observacion;
        this.datosVistaCorreccionObsLector.nombreLector1 = responseLector1.responsableCalificacion;
        this.datosVistaCorreccionObsLector.calificacionLector1 = responseLector1.calificacionPaso;
        const responseLector2 = await obtenerDatosResponsablePaso(pasoStore.getProcesoId(), this.NOMBRE_PASO_LECTOR_2);
        this.datosVistaCorreccionObsLector.observacionLector2 = responseLector2.observacion;
        this.datosVistaCorreccionObsLector.nombreLector2 = responseLector2.responsableCalificacion;
        this.datosVistaCorreccionObsLector.calificacionLector2 = responseLector2.calificacionPaso;

        this.datosVistaCorreccionObsLector.idResponsablePaso = pasoStore.getResponsableIdPaso();
        this.datosVistaCorreccionObsLector.apellidoResponsable = pasoStore.getApellidoResponsable();
        this.datosVistaCorreccionObsLector.nombreResponsable = pasoStore.getNombreResponsable();
        this.datosVistaCorreccionObsLector.telefonoResponsable = pasoStore.getTelefonoResponsable();
        this.datosVistaCorreccionObsLector.correoResponsable = pasoStore.getCorreoResponsable();
        if (this.validarRoles([ROLES.SECRETARIA, ROLES.ADMINISTRADOR])) {
          this.logsProceso = await obtenerLogTitulacionFiltrado(pasoStore.getProcesoId());
        }
        this.mostrarComponentes();
      } catch (error) {
        console.error("Error al inicializar los datos de la vista:", error);
      }

    },

    async obtenerUrlDocPaso(pasoId) {
      try {
        if (await exiteUrlDocumento(pasoId)) {
          const { url } = await obtenerUrlDocumentoPaso(pasoId);
          return url;  // Retorna directamente el atributo url 
        } else {
          return null;
        }

      } catch (error) {
        console.error("Error al obtener la URL del documento:", error);
      }

    },

    // Método para enviar correcciones
    enviarCorrecciones() {
      if (!this.validarUrl(this.datosVistaCorreccionObsLector.urlTrabajoCorreccion)) {
        this.warningMessage = 'Por favor, ingrese un URL válido';
        this.showWarningEmptyUrl = true;
        return;
      }
      this.showConfirmCorrecciones = true;
    },

    // Método para confirmar el envío de correcciones
    async confirmarEnvioCorreccion() {

      try {

        this.guardarUrlDocumento();

        const pasoId = pasoStore.getPasoId();
        const responsePasoActualizado = await actualizarPaso(pasoId, this.pasoActualCompletado)
        pasoStore.setDescripcionEstado(responsePasoActualizado.descripcionEstado);
        if (this.datosVistaCorreccionObsLector.calificacionLector1 != null) this.lector1Aprobado = true;
        if (this.datosVistaCorreccionObsLector.calificacionLector2 != null) this.lector2Aprobado = true;

        if (!this.lector1Aprobado && !this.lector2Aprobado) {
          console.log("ambos lectores reprobaron");
          await actualizarPaso(pasoId - 2, this.pasoAnterior)
          await actualizarPaso(pasoId - 1, this.pasoAnterior)


        } else if (!this.lector1Aprobado) {
          console.log("lector 1 reprobo");
          await actualizarPaso(pasoId - 2, this.pasoAnterior)
        } else if (!this.lector2Aprobado) {
          console.log("lector 2 reprobo");
          await actualizarPaso(pasoId - 1, this.pasoAnterior)
        }

      } catch (error) {
        console.error('Error al enviar la correccion:', error);
      }

      this.showConfirmCorrecciones = false;
      this.showSuccessCorrecciones = true;
      this.mostrarSeccionEnvio = false
      //this.correccionTrabajoEnviado = true;
    },



    async guardarUrlDocumento() {
      //GREGAR EL METODO EXIST PARA SABER SI DE DEBE ACUTLIZAR O INSERTAR UN NEUVO
      const documento = {
        pasoId: pasoStore.getPasoId(),
        procesoId: pasoStore.getProcesoId(),
        url: this.datosVistaCorreccionObsLector.urlTrabajoCorreccion
      }
      try {

        if (await exiteUrlDocumento(documento.pasoId)) {
          await actualizarUrlDocumentoPaso(documento)
        } else {
          await insertarCarpetaDocumento(documento)
        }
      } catch (error) {
        console.error('Error al enviar la documentación:', error);
      }

    },

    async avanzarSiguientePaso() {
      try {
        await actualizarPaso(pasoStore.getPasoId(), this.pasoActualCompletado);
        const pasoActualizado = await actualizarPaso(pasoStore.getPasoId() + 1, this.pasoSiguiente);
        await asignarResponsablePaso(pasoStore.getPasoId() + 1, procesoStore.getRequirienteId());
        //pasoStore.limpiarPasoStore();

        pasoStore.setFechaInicio(pasoActualizado.fechaInicio);
        pasoStore.setDescripcionEstado(pasoActualizado.descripcionEstado);
        pasoStore.setPasoId(pasoActualizado.id);
        pasoStore.setResponsableIdPaso(procesoStore.getRequirienteId());
        this.$router.push('/procesos/documentacion-defensa');
      } catch (error) {
        console.error('Error al avanzar al siguiente paso:', error);
      }

    },

    resetData() {
      Object.assign(this.$data, this.getDefaultData());
    },

    getDefaultData() {
      return {
        // Variables para control de vistas
        showConfirmCorrecciones: false,
        showWarningEmptyUrl: false,
        showSuccessCorrecciones: false,
        mensajeConfirmacion: '',
        mensajeExito: '',
        warningMessage: '',
        lector1Aprobado: false,
        lector2Aprobado: false,

        correccionTrabajoEnviado: false,
        urlInformesLectoresCompletos: true,
        lectoriaAprobada: false,
        mostrarCampoEnviarCorrecciones: false,

        //
        mostrarFormularioEnvio: false,
        mostrarSeccionEnvio: false,

        // Datos del paso
        datosVistaCorreccionObsLector: {
          responsable: 'Estudiante',
          fechaInicio: null,
          estado: null,
          urlInformeLector1: null,
          urlInformeLector2: null,
          observacionLector1: '',
          observacionLector2: '',
          nombreLector1: '',
          nombreLector2: '',
          calificacionLector1: null,
          calificacionLector2: null,
          urlTrabajoCorreccion: '',

          idResponsablePaso: null,
          nombreResponsable: null,
          apellidoResponsable: null,
          telefonoResponsable: null,
          correoResponsable: null,
        },
        pasoAnterior: {
          fechaInicio: new Date(),
          estado: 'EN_CURSO',
          descripcionEstado: 'En curso',
        },

        pasoActualCompletado: {
          fechaInicio: new Date(),
          estado: 'FINALIZADO',
          descripcionEstado: 'Completado',
        },
        pasoSiguiente: {
          fechaInicio: new Date(),
          estado: 'EN_CURSO',
          descripcionEstado: 'En curso',
        },

        NOMBRE_PASO_LECTOR_1: 'revision_lector_1',
        NOMBRE_PASO_LECTOR_2: 'revision_lector_2',
        ROL_SECRETARIA: ROLES.SECRETARIA,
        ROL_ADMINISTRADOR: ROLES.ADMINISTRADOR,
        logsProceso: [],
      };
    },
    // Método para validar el URL
    validarUrl(url) {
      const regex = /^(https?:\/\/)[^\s$.?#].[^\s]*$/;
      return regex.test(url);
    }
    ,
    mostrarCalificacionAprobada(calificacion) {
      const califiacaionFormat = '(Aprobado) Calificación: ' + calificacion + '/20'
      return califiacaionFormat;
    }
    ,
    async mostrarComponentes() {

      const responsePasoLecto1 = await buscarPaso(pasoStore.getPasoId() - 2);
      const responsePasoLecto2 = await buscarPaso(pasoStore.getPasoId() - 1);


      if (pasoStore.getDescripcionEstado() === 'En curso' || pasoStore.getDescripcionEstado() === 'Corrigiendo') {
        this.mostrarSeccionEnvio = true

        if ((responsePasoLecto1.estado != 'EN_CURSO' && responsePasoLecto2.estado != 'EN_CURSO') && (this.datosVistaCorreccionObsLector.calificacionLector1 === null || this.datosVistaCorreccionObsLector.calificacionLector2 === null)) {
          console.log('trueeeeeeeeeeeeeeee')
          this.mostrarFormularioEnvio = true
          //this.mostrarSeccionAvanzar = true
        } else {
          console.log('FALSEEEEEEEEEEEE')
          this.mostrarFormularioEnvio = false

        }

      } else {
        //this.mostrarFormularioEnvio = false
        this.mostrarSeccionEnvio = false
      }

    },
  },
};
</script>

<style>
/* Puedes agregar estilos personalizados aquí si es necesario */
</style>
