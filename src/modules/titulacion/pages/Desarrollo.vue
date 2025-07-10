<template>
  <div class="min-h-screen  dark:bg-gray-800 dark:border-gray-700">
    <div
      class="max-w-full mx-auto rounded-lg shadow-md text-gray-900 dark:text-white  p-10 dark:bg-gray-800 dark:border-gray-700">
      <h1 class="text-4xl font-bold text-center mb-4">Proceso de titulación</h1>
      <div class="overflow-hidden relative mb-8">
        <BarraProgreso :currentStep="5" class="w-full" />
      </div>

      <div class="mb-8">
        <h2 class="text-2xl font-medium mb-4">Paso 5. Desarrollo del proyecto
          <BotonRecargarDatos @click="recargarDatos" />
        </h2>
        <p class="text-gray-900 dark:text-white">Responsable: {{ datosVistaDesarrolloProyecto.responsable }}</p>
        <p class="text-gray-900 dark:text-white">Fecha inicial etapa: {{
          formatFecha(datosVistaDesarrolloProyecto.fechaInicio) }}</p>
        <p class="text-gray-900 dark:text-white">Tiempo transcurrido: {{
          calcularTiempoTranscurrido().meses }} meses, {{ calcularTiempoTranscurrido().dias }} días
        </p>
      </div>

      <div v-if="validarResponsablePaso(datosVistaDesarrolloProyecto.idResponsablePaso)">
        <!-- Instrucciones para el estudiante -->
        <div class="grid grid-cols-2 gap-12 mb-8">
          <!-- Documentos requeridos -->
          <div>
            <div class="mb-8">
              <h2 class="mb-2 text-lg font-medium text-gray-900 dark:text-white">
                Detalle documentos a enviar:
              </h2>
              <ul class="max-w-full space-y-1 text-gray-500 list-disc list-inside dark:text-gray-400">
                <li class="text-sm">Documento de Tesis o Artículo finalizado</li>
                <li class="text-sm">Oficio de Lectoria (TT017)</li>
                <li class="text-sm">Documento SP028 o TT...</li>
                <li class="text-sm">Derecho General</li>
              </ul>
            </div>
          </div>

          <!-- Instrucciones -->
          <div>
            <div class="mb-8">
              <h2 class="mb-2 text-lg font-medium text-gray-900 dark:text-white">
                Instrucciones
              </h2>
              <ul class="max-w-full space-y-1 text-gray-500 list-disc list-inside dark:text-gray-400">
                <li class="text-sm">
                  Organice los documentos en una carpeta con un nombre claro y
                  relacionado con su trámite.
                </li>
                <li class="text-sm">
                  Asegúrese de que los documentos sean legibles y estén completos.
                </li>
                <li class="text-sm">
                  No modifique ni elimine la carpeta o los archivos después de
                  subirlos.
                </li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Campo para subir el link del trabajo de titulación -->
        <div v-if="mostrarFormularioEnvio">
          <div class="mb-8">
            <label for="link-trabajo-final" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              Link del trabajo de titulación terminado
            </label>
            <input v-model="datosVistaDesarrolloProyecto.urlDocumentosProyectoFinal" type="url" id="link-trabajo-final"
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              placeholder="https://onedrive.com/ejemplo/carpeta/trabajo-final" :disabled="!mostrarFormularioEnvio" />
          </div>

          <!-- Botón para enviar el trabajo -->
          <button @click="validarEnvioTrabajoFinal"
            class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800"
            :disabled="!mostrarFormularioEnvio">
            Enviar trabajo
          </button>
        </div>

        <div v-else class="mb-8 p-4 bg-green-100 rounded-lg dark:bg-green-800">
          <p class="text-green-700 dark:text-green-200">
            ✔️ Documentos enviados correctamente. Por favor espere la revisión de sus documentos.
          </p>
        </div>

        <!-- Modal de Advertencia -->
        <Modal v-if="showWarningEmptyUrl" :showWarning="showWarningEmptyUrl" :tituloAdvertencia="'URL requerido'"
          :mensajeAdvertencia="warningMessage" @cerrar-modal="showWarningEmptyUrl = false" />

        <!-- Modal de Confirmación -->
        <Modal v-if="showConfirmarEnvio" :showConfirmacion="showConfirmarEnvio"
          :mensajeConfirmacion="'¿Está seguro de enviar los documentos a Secretaría de Posgrado?'"
          @cerrar-modal="showConfirmarEnvio = false" @confirmar-accion="confirmarEnvioTrabajoFinal" />

        <!-- Modal de Éxito -->
        <Modal v-if="showSuccessEnvio" :showExito="showSuccessEnvio"
          :mensajeExito="'¡Los documentos se han enviado a Secretaría de Posgrado correctamente!'"
          @cerrar-modal="showSuccessEnvio = false" />

        <!-- Estado del proceso -->
        <div class="flex justify-center">
          <div class="relative overflow-x-auto">
            <h2 class="text-xl font-semibold mb-4 text-center">Estado proceso</h2>
            <table class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
              <thead class="text-xs text-gray-700 uppercase bg-gray-100 dark:bg-gray-700 dark:text-gray-400">
                <tr>
                  <th scope="col" class="px-6 py-3 text-center">
                    Estado paso: Desarrollo del proyecto
                  </th>
                  <th scope="col" class="px-6 py-3 text-center">Observaciones</th>
                  <th scope="col" class="px-6 py-3 text-center">Tutor</th>
                </tr>
              </thead>
              <tbody>
                <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
                  <td class="px-6 py-4 text-center">
                    {{ datosVistaDesarrolloProyecto.descripcionEstado }}
                  </td>
                  <td class="px-6 py-4 w-80 text-center whitespace-pre-line">
                    {{ datosVistaDesarrolloProyecto.observaciones === null ? "Sin observaciones" :
                      datosVistaDesarrolloProyecto.observaciones }}
                  </td>
                  <td class="px-6 py-4 text-center">
                    {{ datosVistaDesarrolloProyecto.tutor != null ? datosVistaDesarrolloProyecto.tutor : "Sin asignar"
                    }}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <div v-else>
        <InformacionResponsable :nombre="datosVistaDesarrolloProyecto.nombreResponsable"
          :apellido="datosVistaDesarrolloProyecto.apellidoResponsable"
          :correo="datosVistaDesarrolloProyecto.correoResponsable"
          :telefono="datosVistaDesarrolloProyecto.telefonoResponsable"
          :responsable="datosVistaDesarrolloProyecto.responsable" />
      </div>

      <div v-if="validarRol('secretaria')">
        <TablaSeguimientoProcesoTitulacion :logsProcesoTitulacion="logsProcesados" />
      </div>

      <!-- Estado del proceso 
      <TablaProceso :nombre-paso="estadoPropuesta.paso" :datos="estadoPropuesta" />-->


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

import { insertarCarpetaDocumento, actualizarUrlDocumentoPaso, obtenerUrlDocumentoPaso, exiteUrlDocumento } from '@/modules/procesos/helpers/carpetaDocumentoCliente';
import { asignarResponsablePaso, actualizarPaso } from '../../procesos/helpers/pasosProcesoCliente';
import { obtenerTutorTitulacion } from '../helpers/TitulacionCliente';
import { buscarPaso } from '../../procesos/helpers/pasosProcesoCliente'
import TablaProceso from '../components/TablaProceso.vue';

const pasoStore = usePasoProcesoStore();
const procesoStore = useProcesoStore();


export default {
  components: {
    BarraProgreso,
    Modal,
    InformacionResponsable,
    TablaProceso,
    TablaSeguimientoProcesoTitulacion,
    BotonRecargarDatos
  },

  data() {
    return {
      documentosEnviados: false,
      showConfirmarEnvio: false,
      showSuccessEnvio: false,
      showWarningEmptyUrl: false,
      warningMessage: "",
      mostrarFormularioEnvio: false,


      linkTrabajoFinal: "", // Link del trabajo de titulación terminado
      trabajoEnviado: false, // Estado para confirmar si el trabajo se ha enviado
      estadoPropuesta: {
        paso: 'Desarrollo del proyecto',
        descripcionEstado: '',
        observacion: null,
        tutor: null,
        pasoId: "",
        procesoId: null,
        estado: null,
        rol: null,
        responsableIdPaso: null,
        fecha: new Date(),
        score: null,
      },


      datosVistaDesarrolloProyecto: {
        responsable: 'Estudiante',
        fechaInicio: null,
        urlDocumentosProyectoFinal: '',
        descripcionEstado: '',
        estado: null,
        observaciones: String,
        tutor: '',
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
      },
      pasoAnterior: {
        fechaInicio: new Date(),
        estado: 'EN_CURSO',
        descripcionEstado: 'Corrigiendo',
        observacion: '',

      },
      ID_SECRETARIA: 1,
      logsProceso: [],
    };
  },

  created() {
    if (this.validarStoreNoNull(pasoStore.getResponsableIdPaso(), pasoStore.getPasoId())) {

      this.inicializarDatos();

    }
    this.comprobarMostrarInput();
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

    //funcion para inicializar los datos de la vista
    async inicializarDatos() {


      this.datosVistaDesarrolloProyecto.fechaInicio = pasoStore.getFechaInicio();
      this.datosVistaDesarrolloProyecto.estado = pasoStore.getEstado();
      this.datosVistaDesarrolloProyecto.descripcionEstado = pasoStore.getDescripcionEstado();
      await buscarPaso(pasoStore.getPasoId() + 1).then(({ observacion }) => this.datosVistaDesarrolloProyecto.observaciones = observacion);
      //      this.datosVistaDesarrolloProyecto.observaciones = pasoStore.getObservacion();

      const { nombre } = await obtenerTutorTitulacion(pasoStore.getProcesoId());
      this.datosVistaDesarrolloProyecto.tutor = nombre;

      this.datosVistaDesarrolloProyecto.idResponsablePaso = pasoStore.getResponsableIdPaso();
      this.datosVistaDesarrolloProyecto.apellidoResponsable = pasoStore.getApellidoResponsable();
      this.datosVistaDesarrolloProyecto.nombreResponsable = pasoStore.getNombreResponsable();
      this.datosVistaDesarrolloProyecto.telefonoResponsable = pasoStore.getTelefonoResponsable();
      this.datosVistaDesarrolloProyecto.correoResponsable = pasoStore.getCorreoResponsable();
      if (this.validarRol('secretaria')) {
        this.logsProceso = await obtenerLogTitulacionFiltrado(pasoStore.getProcesoId());
      }
      this.comprobarMostrarInput();
    },

    // Método para confirmar el envio del trabajo final
    async confirmarEnvioTrabajoFinal() {
      try {
        this.guardarUrlDocumento();
        const responsePasoActualizado = await this.actualizarPasosAvanzar(pasoStore.getPasoId());
        pasoStore.setDescripcionEstado(responsePasoActualizado.descripcionEstado);
        this.datosVistaDesarrolloProyecto.descripcionEstado = pasoStore.getDescripcionEstado();
      } catch (error) {
        console.error('Error al confirmar el envio del trabajo final', error);
      }
      this.showConfirmarEnvio = false; // Cerrar el modal de confirmación
      this.showSuccessEnvio = true; // Mostrar el modal de éxito
      this.mostrarFormularioEnvio = false;
    },


    async guardarUrlDocumento() {
      const documento = {
        pasoId: pasoStore.getPasoId(),
        procesoId: pasoStore.getProcesoId(),
        url: this.datosVistaDesarrolloProyecto.urlDocumentosProyectoFinal,
      }
      if (await exiteUrlDocumento(documento.pasoId)) {
        await actualizarUrlDocumentoPaso(documento)
      } else {
        await insertarCarpetaDocumento(documento)
      }
    },


    async actualizarPasosAvanzar(pasoId) {
      try {
        const responsePasoActualActualizado = await actualizarPaso(pasoId, this.pasoActualCompletado);

        if (this.datosVistaDesarrolloProyecto.descripcionEstado === 'En curso') {
          await asignarResponsablePaso(pasoId + 1, this.ID_SECRETARIA);
        }
        await actualizarPaso(pasoId + 1, this.pasoSiguiente);
        return responsePasoActualActualizado

      } catch (error) {
        console.error("Error al actualizar los pasos:", error);
        return null;
      }
    },


    // Método para validar el trabajo al tutor
    validarEnvioTrabajoFinal() {
      if (!this.validarUrl(this.datosVistaDesarrolloProyecto.urlDocumentosProyectoFinal)) {
        this.warningMessage = "Por favor, ingrese un enlace válido";
        this.showWarningEmptyUrl = true;
      } else {
        this.showConfirmarEnvio = true;
      }
    },

    resetData() {
      Object.assign(this.$data, this.getDefaultData());
    },

    getDefaultData() {
      return {
        documentosEnviados: false,
        showConfirmarEnvio: false,
        showSuccessEnvio: false,
        showWarningEmptyUrl: false,
        warningMessage: "",
        mostrarFormularioEnvio: false,


        linkTrabajoFinal: "", // Link del trabajo de titulación terminado
        trabajoEnviado: false, // Estado para confirmar si el trabajo se ha enviado
        estadoPropuesta: {
          paso: 'Desarrollo del proyecto',
          descripcionEstado: '',
          observacion: null,
          tutor: null,
          pasoId: "",
          procesoId: null,
          estado: null,
          rol: null,
          responsableIdPaso: null,
          fecha: new Date(),
          score: null,
        },


        datosVistaDesarrolloProyecto: {
          responsable: 'Estudiante',
          fechaInicio: null,
          urlDocumentosProyectoFinal: '',
          descripcionEstado: '',
          estado: null,
          observaciones: String,
          tutor: '',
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
        },
        pasoAnterior: {
          fechaInicio: new Date(),
          estado: 'EN_CURSO',
          descripcionEstado: 'Corrigiendo',
          observacion: '',

        },
        ID_SECRETARIA: 1,
        logsProceso: [],
      };
    },


    validarUrl(url) {
      const regex = /^(https?:\/\/)[^\s$.?#].[^\s]*$/;
      return regex.test(url);
    },

    //Metodo para calcular dias Transcurridos
    calcularTiempoTranscurrido() {
      const hoy = new Date();
      const fechaInicio = new Date(this.datosVistaDesarrolloProyecto.fechaInicio);

      if (isNaN(fechaInicio)) {
        console.error("Fecha de inicio inválida:", this.datosVistaDesarrolloProyecto.fechaInicio);
        return { meses: 0, dias: 0 };
      }

      let meses = (hoy.getFullYear() - fechaInicio.getFullYear()) * 12 + (hoy.getMonth() - fechaInicio.getMonth());
      let dias = hoy.getDate() - fechaInicio.getDate();

      // Ajustar si los días son negativos
      if (dias < 0) {
        meses--;
        dias += new Date(hoy.getFullYear(), hoy.getMonth(), 0).getDate();
      }

      return { meses, dias };
    },

    comprobarMostrarInput() {
      return pasoStore.getDescripcionEstado() === 'En curso' || pasoStore.getDescripcionEstado() === 'Corrigiendo' ? this.mostrarFormularioEnvio = true : this.mostrarFormularioEnvio = false;
    },

  },
};
</script>