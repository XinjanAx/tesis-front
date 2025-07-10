<template>
  <div class="min-h-screen dark:bg-gray-800 dark:border-gray-700">
    <div
      class="max-w-full mx-auto rounded-lg shadow-md p-10 text-gray-900 dark:text-whitep-10 dark:bg-gray-800 dark:border-gray-700">

      <h1 class="text-4xl font-bold text-center mb-4">Proceso de titulación</h1>
      <div class="overflow-hidden relative mb-8">
        <BarraProgreso :currentStep="6" class="w-full" />
      </div>
      <h2 class="text-2xl font-medium mb-4">Paso 6. Reporte anti plagio
        <BotonRecargarDatos @click="recargarDatos" />
      </h2>
      <div class="md:grid grid-cols-2 md:gap-12 flex flex-wrap gap-4">
        <div class="mb-4">

          <p class="text-gray-900 dark:text-white">Responsable: {{ datosVistaReporteAntiPlagio.responsable }}</p>
          <p class="text-gray-900 dark:text-white">Fecha inicial etapa: {{
            formatFecha(datosVistaReporteAntiPlagio.fechaInicio) }}</p>
        </div>
        <!-- Instrucciones para la secretaría -->
        <div class="mb-2">
          <h2 class="mb-2 text-lg font-medium text-gray-900 dark:text-white">Instrucciones</h2>
          <ul class="max-w-full space-y-1 text-gray-500 list-disc list-inside dark:text-gray-400">
            <li class="text-sm">
              Adjunte el reporte generado por el sistema anti plagio de la Biblioteca General.
            </li>
            <li class="text-sm">
              Incluya el conjunto de documentos previamente entregados por el estudiante.
            </li>
            <li class="text-sm">
              Suba un solo link que contenga ambos archivos.
            </li>
          </ul>
        </div>
      </div>



      <div v-if="validarResponsablePaso(datosVistaReporteAntiPlagio.idResponsablePaso)">



        <!-- link de la documentación del estudiante para la secretaría -->
        <div class="mb-8">
          <label for="helper-text" class="block mb-6 text-sm font-medium text-gray-900 dark:text-white">
            1. Link del trabajo final y documentos adjuntos enviados por el estudiante
          </label>
          <a v-if="esUrlValida(datosVistaReporteAntiPlagio.urlDcocumentosProyecto)"
            :href="datosVistaReporteAntiPlagio.urlDcocumentosProyecto" target="_blank"
            class="text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300">
            {{ datosVistaReporteAntiPlagio.urlDcocumentosProyecto }}
          </a>
          <span v-else class="text-sm text-gray-500 dark:text-gray-400">Sin link válido</span>
        </div>

        <!-- Campo de observaciones Desde Direccion de posgrado -->
        <div v-if="datosVistaReporteAntiPlagio.descripcionEstado === 'Corrigiendo'">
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
          <div class="space-y-2 mb-6">
            <label class="block text-base text-gray-500 border border-yellow-300 bg-yellow-50  p-2 rounded-lg">
              {{ datosVistaReporteAntiPlagio.observaciones }}
            </label>
          </div>

          <!-- Campo para subir el link con las correcciones -->
          <div class="mb-8">
            <label for="link-informe-aprobacion" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              2. Link corregido del reporte anti plagio y documentos
            </label>
            <input v-model="datosVistaReporteAntiPlagio.urlReporteAntiPlagio" type="url" id="link-informe-aprobacion"
              :disabled="accionConfirmada"
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              placeholder="https://onedrive.com/ejemplo/carpeta/reporte-ant-plagio-corregido" />
          </div>


          <!-- Botón para aprobar y notificar -->
          <div class="mb-8 flex justify-center">
            <button @click="enviarReporteCorrecion"
              :disabled="!datosVistaReporteAntiPlagio.urlReporteAntiPlagio || accionConfirmada"
              class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline disabled:bg-gray-400 disabled:cursor-not-allowed">
              Enviar
            </button>
          </div>
        </div>

        <div v-if="mostrarFormularioEnvio && datosVistaReporteAntiPlagio.descripcionEstado === 'En curso'">

          <!-- Radio buttons -->
          <div v-if="datosVistaReporteAntiPlagio.descripcionEstado === 'En curso'" class="mb-8">
            <label class="block mb-6 text-sm font-medium text-gray-900 dark:text-white">2. Marque una opción,
              dependiendo
              si
              cumple o no con los requisitos de la documentación</label>
            <div class="flex flex-wrap gap-4">
              <label class="flex items-center">
                <input type="radio" v-model="selectedReporteStatus" value="linkAprobado"
                  class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600">
                <span class="ml-2 text-base ">Aprobar documentación</span>
              </label>
              <label class="flex items-center">
                <input type="radio" v-model="selectedReporteStatus" value="linkRechazado"
                  class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600">
                <span class="ml-2 text-base">Rechazar documentación</span>
              </label>
            </div>
          </div>

          <!-- Sección de observaciones -->
          <div v-if="selectedReporteStatus === 'linkRechazado'" class="mt-4">
            <label class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              Observaciones de la documentación (máximo 250 caracteres)
            </label>
            <textarea v-model="datosVistaReporteAntiPlagio.observaciones" rows="4"
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              placeholder="Describa los inconvenientes encontrados...">
          </textarea>
            <button @click="validarObservaciones"
              class="mt-2 bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline">
              Enviar Observaciones
            </button>
          </div>

          <div
            v-if="selectedReporteStatus === 'linkAprobado' || datosVistaReporteAntiPlagio.descripcionEstado === 'Corrigiendo'">
            <!-- Campo para subir el link del informe de aprobación -->
            <div class="mb-8">
              <label for="link-informe-aprobacion" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                3. Link del reporte anti plagio y documentos
              </label>
              <input v-model="datosVistaReporteAntiPlagio.urlReporteAntiPlagio" type="url" id="link-informe-aprobacion"
                :disabled="accionConfirmada"
                class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                placeholder="https://onedrive.com/ejemplo/carpeta/reporte-ant-plagio" />
            </div>


            <!-- Botón para aprobar y notificar -->
            <div class="mb-8 flex justify-center">
              <button @click="validarAprobacion"
                :disabled="!datosVistaReporteAntiPlagio.urlReporteAntiPlagio || accionConfirmada"
                class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline disabled:bg-gray-400 disabled:cursor-not-allowed">
                Enviar reporte
              </button>
            </div>
          </div>

        </div>
        <div v-if="!mostrarFormularioEnvio && datosVistaReporteAntiPlagio.descripcionEstado === 'Completado'"
          class="mb-8 p-4 bg-green-100 rounded-lg dark:bg-green-800">
          <p class="text-green-700 dark:text-green-200">
            ✔️ Se ha procesado la petición correctamente.
          </p>
        </div>

        <!-- Modal confirmación envío -->
        <Modal :showConfirmacion="showConfirmarEnvio" :mensajeConfirmacion="mensajeConfirmacion"
          @cerrar-modal="showConfirmarEnvio = false" @confirmar-accion=" confirmarEnvio()" />

        <!-- Modal éxito envío -->
        <Modal :showExito="showSuccessEnvio"
          :mensajeExito="'El plan de titulación ha sido aprobado y notificado correctamente.'"
          @cerrar-modal="showSuccessEnvio = false" />

        <!-- Modal de Advertencia -->
        <Modal :showWarning="showWarning" :tituloAdvertencia="'Advertencia'" :mensajeAdvertencia="mensajeError"
          @cerrar-modal="showWarning = false" />
      </div>
      <div v-else>
        <InformacionResponsable :nombre="datosVistaReporteAntiPlagio.nombreResponsable"
          :apellido="datosVistaReporteAntiPlagio.apellidoResponsable"
          :correo="datosVistaReporteAntiPlagio.correoResponsable"
          :telefono="datosVistaReporteAntiPlagio.telefonoResponsable"
          :responsable="datosVistaReporteAntiPlagio.responsable" />
      </div>

      <div v-if="validarRol('secretaria')">
        <TablaSeguimientoProcesoTitulacion :logsProcesoTitulacion="logsProcesados" />
      </div>

    </div>
  </div>
</template>

<script>

/*------------------------------------------------------------------*/
/************************************************************** */
/*ESTE COMPONENTE ES MUY SIMILAR A APROBAR PLAN DE TITULACION*----------------------------------------------------------------------/
/*SE DEBE REVISAR SI HACER UN COMPONENTE COMUN*
/************************************************************** */
/*------------------------------------------------------------------*/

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
import { insertarCarpetaDocumento, actualizarUrlDocumentoPaso, obtenerUrlDocumentoPaso, exiteUrlDocumento } from '@/modules/procesos/helpers/carpetaDocumentoCliente';
import { asignarResponsablePaso, actualizarPaso, buscarPaso } from '../../procesos/helpers/pasosProcesoCliente';


const pasoStore = usePasoProcesoStore();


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
      showWarning: false,
      showConfirmarEnvio: false,
      showSuccessEnvio: false,
      accionConfirmada: false, // Estado para bloquear cambios después de confirmar
      selectedReporteStatus: '',
      mostrarFormularioEnvio: false,
      mensajeConfirmacion: '',
      mensajeError: null,

      // Datos del paso
      datosVistaReporteAntiPlagio: {
        responsable: 'Secretaría de Posgrado',
        fechaInicio: null,
        estado: null,
        descripcionEstado: '',
        urlDcocumentosProyecto: '',
        urlReporteAntiPlagio: '',
        observaciones: '',

        idResponsablePaso: null,
        nombreResponsable: null,
        apellidoResponsable: null,
        telefonoResponsable: null,
        correoResponsable: null
      },


      pasoActualAprobado: {
        fechaInicio: new Date(),
        estado: 'FINALIZADO',
        descripcionEstado: 'Completado',
        observacion: '',
      },
      pasoSiguiente: {
        fechaInicio: new Date(),
        estado: 'EN_CURSO',
        descripcionEstado: 'En curso',

      },
      pasoActualRechazado: {
        estado: 'PENDIENTE',
        descripcionEstado: 'Rechazado',
        observacion: '',
      },
      pasoAnterior: {
        fechaInicio: new Date(),
        estado: 'EN_CURSO',
        descripcionEstado: 'Corrigiendo',
      },

      ID_DIRECTOR: 2,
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
      } catch (e) {
        console.log("Error al recargar los datos", e)
      }

    },

    //funcion para inicializar los datos de la vista
    async inicializarDatos() {
      try {
        this.datosVistaReporteAntiPlagio.fechaInicio = pasoStore.getFechaInicio();
        this.datosVistaReporteAntiPlagio.urlDcocumentosProyecto = await this.obtenerUrlDocPaso();
        this.datosVistaReporteAntiPlagio.descripcionEstado = pasoStore.getDescripcionEstado();
        if (this.datosVistaReporteAntiPlagio.descripcionEstado === 'Corrigiendo') {
          const { observacion } = await buscarPaso(pasoStore.getPasoId() + 1)
          this.datosVistaReporteAntiPlagio.observaciones = observacion;
        }

        this.datosVistaReporteAntiPlagio.idResponsablePaso = pasoStore.getResponsableIdPaso();
        this.datosVistaReporteAntiPlagio.apellidoResponsable = pasoStore.getApellidoResponsable();
        this.datosVistaReporteAntiPlagio.nombreResponsable = pasoStore.getNombreResponsable();
        this.datosVistaReporteAntiPlagio.telefonoResponsable = pasoStore.getTelefonoResponsable();
        this.datosVistaReporteAntiPlagio.correoResponsable = pasoStore.getCorreoResponsable();
        if (this.validarRol('secretaria')) {
          this.logsProceso = await obtenerLogTitulacionFiltrado(pasoStore.getProcesoId());
        }
        this.comprobarMostrarInput();
      } catch (error) {
        console.error('Error al inicializar los datos de la vista:', error);
      }

    },



    async obtenerUrlDocPaso() {
      try {
        const { url } = await obtenerUrlDocumentoPaso(pasoStore.getPasoId() - 1);
        return url;  // Retorna directamente el atributo url
      } catch (error) {
        console.error('Error al obtener la URL del documento:', error);
      }

    },

    // Método para confirmar la aprobación
    async confirmarEnvio() {
      try {

        if (this.selectedReporteStatus === 'linkAprobado') { //solo debde guardar un url cuando se envia al siguiente paso
          this.guardarUrlDocumento();
          await this.actualizarPasosAvanzar(pasoStore.getPasoId());
        } else {
          await this.actualizarPasosRegresar(pasoStore.getPasoId());
        }
        //this.actualizarPasosProceso(pasoStore.getPasoId());
        this.logsProceso = await obtenerLogTitulacionFiltrado(pasoStore.getProcesoId());

      }
      catch (error) {
        console.error('Error al en el envio del plan de tesis:', error);
      }
      this.showConfirmarEnvio = false;
      this.accionConfirmada = true; // Bloquear cambios después de confirmar
      this.showSuccessEnvio = true;
      this.mostrarFormularioEnvio = false

    },



    async guardarUrlDocumento() {

      const documento = {
        pasoId: pasoStore.getPasoId(),
        procesoId: pasoStore.getProcesoId(),
        url: this.datosVistaReporteAntiPlagio.urlReporteAntiPlagio,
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



    async actualizarPasosAvanzar(pasoId) {
      try {
        const responsePasoActualizado = await actualizarPaso(pasoId, this.pasoActualAprobado);

        if (this.datosVistaReporteAntiPlagio.descripcionEstado === 'En curso') {
          await asignarResponsablePaso(pasoId + 1, this.ID_DIRECTOR);
        }

        this.datosVistaReporteAntiPlagio.descripcionEstado = responsePasoActualizado.descripcionEstado;
        await actualizarPaso(pasoId + 1, this.pasoSiguiente);
        console.log("Pasos hacia adelante actualizados correctamente.");
      } catch (error) {
        console.error("Error al actualizar los pasos siguientes:", error);
      }
    },

    async actualizarPasosRegresar(pasoId) {
      try {
        this.pasoActualRechazado.observacion = this.datosVistaReporteAntiPlagio.observaciones
        const responsePasoActualizado = await actualizarPaso(pasoId, this.pasoActualRechazado);
        pasoStore.setDescripcionEstado(responsePasoActualizado.descripcionEstado);

        await actualizarPaso(pasoId - 1, this.pasoAnterior)

        console.log("Pasos hacia a ATRAS actualizados correctamente.");
      } catch (error) {
        console.error("Error al actualizar los pasos anteriores:", error);
      }
    },

    // Método para validar la aprobación
    validarAprobacion() {
      if (!this.esUrlValida(this.datosVistaReporteAntiPlagio.urlReporteAntiPlagio)) {
        this.mostrarError('Por favor, ingrese un enlace válido');
        return;
      }
      this.mensajeConfirmacion = '¿Está seguro que desea enviar este reporte anti-plagio?';
      this.showConfirmarEnvio = true;
    },

    enviarReporteCorrecion() {
      this.selectedReporteStatus = 'linkAprobado';
      this.validarAprobacion();
    },


    validarObservaciones() {

      if (this.datosVistaReporteAntiPlagio.observaciones.trim() === '') {
        this.mostrarError('Por favor ingrese observaciones.');
        return
      }
      this.mensajeConfirmacion = '¿Está seguro que desea enviar estas observaciones?';
      this.showConfirmarEnvio = true;
    },
    mostrarError(mensaje) {
      this.mensajeError = mensaje;
      this.showWarning = true;
    },


    resetData() {
      Object.assign(this.$data, this.getDefaultData());
    },

    getDefaultData() {
      return {
        showWarning: false,
        showConfirmarEnvio: false,
        showSuccessEnvio: false,
        accionConfirmada: false, // Estado para bloquear cambios después de confirmar
        selectedReporteStatus: '',
        mostrarFormularioEnvio: false,
        mensajeConfirmacion: '',
        mensajeError: null,

        // Datos del paso
        datosVistaReporteAntiPlagio: {
          responsable: 'Secretaría de Posgrado',
          fechaInicio: null,
          estado: null,
          descripcionEstado: '',
          urlDcocumentosProyecto: '',
          urlReporteAntiPlagio: '',
          observaciones: '',

          idResponsablePaso: null,
          nombreResponsable: null,
          apellidoResponsable: null,
          telefonoResponsable: null,
          correoResponsable: null
        },


        pasoActualAprobado: {
          fechaInicio: new Date(),
          estado: 'FINALIZADO',
          descripcionEstado: 'Completado',
          observacion: '',
        },
        pasoSiguiente: {
          fechaInicio: new Date(),
          estado: 'EN_CURSO',
          descripcionEstado: 'En curso',

        },
        pasoActualRechazado: {
          estado: 'PENDIENTE',
          descripcionEstado: 'Rechazado',
          observacion: '',
        },
        pasoAnterior: {
          fechaInicio: new Date(),
          estado: 'EN_CURSO',
          descripcionEstado: 'Corrigiendo',
        },

        ID_DIRECTOR: 2,
        logsProceso: [],

      }
    },

    esUrlValida(url) {
      const regex = /^(https?:\/\/)[^\s$.?#].[^\s]*$/;
      return regex.test(url);
    },
    comprobarMostrarInput() {

      return pasoStore.getDescripcionEstado() === 'En curso' || pasoStore.getDescripcionEstado() === 'Corrigiendo' ? this.mostrarFormularioEnvio = true : this.mostrarFormularioEnvio = false;
    },

    // Método para cerrar modales
    cerrarModal() {
      this.showWarningEmptyUrl = false;
      this.showConfirmarEnvio = false;
      this.showSuccessEnvio = false;
    }
  },
};
</script>