<template>
  <div>
    <div v-if="procesos.length">
      <Datatable ref="dataTableComponent" :procesos="processedProcesos" @showDeleteModal="openDeleteModal"
        @row-clicked="handleRowClick" />
    </div>
    <div v-else class="text-center mb-28 md:mb-52">
      <MensajeNoExisteProcesos />
    </div>
  </div>




</template>

<script>
import { FwbButton, FwbModal } from 'flowbite-vue'
import Datatable from '../components/Datatable'
import apiClient from '../helpers/apiClient'
import BotonRecargarDatos from '@/modules/procesos/components/BotonRecargarDatos.vue';
import { obtenerPersona } from "@/modules/users/helpers/personaCliente"
import { usePasoProcesoStore } from '@/stores/pasoStore';
import MensajeNoExisteProcesos from '@/modules/disenio/components/MensajeNoExisteProcesos.vue';
import { MAP_PASOS_RUTAS } from '@/constants/constants';
import { validarStoreNoNull } from '@/utils/dataValidationUtils';


const pasoStore = usePasoProcesoStore();

export default {
  name: 'Procesos',
  components: {
    FwbModal, FwbButton,
    Datatable,
    MensajeNoExisteProcesos,
    BotonRecargarDatos
  },
  data() {
    return {

      showDeleteModal: false,
      procesoSelected: {
        procesoId: '',
        fechaInicio: '',
        tipoProceso: '',
        requirienteId: '',
        requirienteCedula: '',
        estadoGeneral: false,
        pasoNombre: '',
        responsablePasoId: '',
        responsablePasoCedula: ''

      },
      currentPage: 1,
      itemsPerPage: 3,
      searchInput: '',
      procesos: [],
      }
  },

  async created() {

  },
  computed: {
    processedProcesos() {
      return this.procesos.map(proceso => ({
        procesoId: proceso.procesoId,
        fechaInicio: proceso.fechaInicio,
        tipoProceso: proceso.tipoProceso,
        requirienteNombre: proceso.requirienteNombre,
        requirienteApellido: proceso.requirienteApellido,
        responsablePasoId: proceso.responsablePasoId,
        requirienteId: proceso.requirienteId,
        estado: proceso.pasoDescripcionEstado,
        pasoActual: proceso.pasoNombre
      }));
    }
  },
  methods: {
    validarStoreNoNull,
    openDeleteModal(id) {

      this.procesoSelected.procesoId = id;

      this.showDeleteModal = true;
      this.deleteProcess();
    },

    async inicializarDatos() {
      try {

        //obtengo el id del usuario para cargar los procesos del usuario
        const response = await apiClient.get('/persona/' + this.$authStore.user.id + '/mis-procesos');
        console.log('Procesos sss obtenidos', response);

        this.procesos = response.data;

      } catch (error) {
        
        console.error('Error al cargar los procesos:', error);
      }
    },

    async deleteProcess() {

      if (this.procesoSelected.procesoId) {
        try {
          const { id } = await obtenerPersona(this.$authStore.user.idKeycloak)
          await apiClient.delete(`/proceso/${this.procesoSelected.procesoId}`);

          const response = await apiClient.get(`/persona/${id}/mis-procesos`);
          this.procesos = response.data;
        } catch (error) {
          console.error('Error al eliminar proceso:', error);
        }
      }
      this.cleanProcess();
      this.showDeleteModal = false;
    },
    cleanProcess() {
      this.procesoSelected = {
        procesoId: null,
        fechaInicio: String | Date,
        tipoProceso: '',
        requirienteId: '',
        requirienteCedula: '',
        estadoGeneral: false,
        pasoNombre: '',
        responsablePasoId: '',
        responsablePasoCedula: ''


      }
    },


    // Función para redirigir a la vista del paso actual al hacer clic en la fila 
    async handleRowClick(processId, pasoActualTabla) {


      try {
        const responsePasosProceso = await apiClient.get(`/proceso/${processId}/pasos`)

        console.log("--------- proseso id",processId);
        
        console.log(responsePasosProceso.data);
        
        console.log(pasoActualTabla);
        
        const pasoActualObtenido = this.filtrarNombrePasoActual(responsePasosProceso.data, pasoActualTabla)
        
        if (pasoActualObtenido === null) {
          if (responsePasosProceso.data !== null) {
            pasoStore.setProcesoId(processId);
            this.redirigirVistaPorRol('resumen');
            return;
          }
          alert('Se produjo un error en la carga de los pasos del proceso, actualice la página');
          
          this.inicializarDatos();   
          return;
        }
        
        this.guardarPasoStore(pasoActualObtenido);
        
        //REDIRIGe SIN IMPORTAR EL ROL (SE DEBE RESTRINGIR LAS ACCIONES AQUIENES NO SEAN RESPONSABLES DEL PASO ACTUAL)
        this.redirigirVistaPorRol(pasoActualObtenido.pasoNombre);
        
        //REDIRIGIR SOLO SI TIENE EL ROL
        //this.redirigirVistaPorRol(pasoActualObtenido.pasoNombre, pasoActualObtenido.rol);

      } catch (error) {
        console.error('Error obteniendo pasos:', error)

      }



    },


    filtrarNombrePasoActual(listaPasos, pasoActualTabla) {
      const pasoActualObtenido = listaPasos.find(paso => paso.pasoNombre === pasoActualTabla) || null;

      // Retorna el nombre del paso encontrado o null
      return pasoActualObtenido;
    },


    redirigirVistaPorRol(nombreDelPaso) {
      const rutaPaso = MAP_PASOS_RUTAS[nombreDelPaso];
      this.$router.push(rutaPaso);

    },



    guardarPasoStore(pasoActual) {
      console.log('PASO SELECCIONADO API:', JSON.stringify(pasoActual, null, 2));

      pasoStore.setPasoId(pasoActual.pasoId);
      pasoStore.setProcesoId(pasoActual.procesoId);
      pasoStore.setEstado(pasoActual.pasoEstado);
      pasoStore.setPasoNombre(pasoActual.pasoNombre);
      pasoStore.setDescripcionEstado(pasoActual.descripcionEstado)
      pasoStore.setObservacion(pasoActual.observacion)
      pasoStore.setFechaInicio(pasoActual.pasoFechaInicio)
      pasoStore.setRol(pasoActual.rol);
      pasoStore.setResponsableIdPaso(pasoActual.responsableId);
      pasoStore.setCorreoResponsable(pasoActual.responsableCorreo);
      pasoStore.setApellidoResponsable(pasoActual.responsableApellido);
      pasoStore.setNombreResponsable(pasoActual.responsableNombre);
      pasoStore.setTelefonoResponsable(pasoActual.responsableTelefono);

      //console.log('Datos paso Store:', JSON.stringify(pasoStore.paso, null, 2));
    },

    mounted() {
    },

  },
  watch: {
    '$route.query.forceReload': function (nuevo, viejo) {
      console.log('Cambio detectado:', nuevo);
      this.inicializarDatos();
    },
    '$authStore.user.id': {
      immediate: true,
      handler: async function (newId) {
        if (newId) {
          await this.inicializarDatos();
        }
      },
    },



  }
}
</script>
<style></style>