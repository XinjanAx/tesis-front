import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    component: () => import('../layout/AppLayout.vue'),
    meta: { breadcrumb: "App" },
    children: [
      {
        path: '/',
        name: 'Inicio',
        component: () => import('../components/Home.vue'),
        meta: { breadcrumb: "Inicio" },
      },
      {
        path: 'users',
        name: 'Usuarios',
        component: () => import('../modules/users/pages/Users.vue'),
        meta: { breadcrumb: 'Gestión de Usuarios' }
      },
      {
        path: 'proceso',
        name: 'Procesos',
        component: () => import('../modules/procesos/pages/Procesos.vue'),
        meta: { breadcrumb: 'Gestión de Procesos' },
      },

      {
        path: 'Inscripcion',
        name: 'incripcion',
        component: () => import('../modules/disenio/pages/Inscripcion.vue'),
        meta: { breadcrumb: 'Inscripción' },
      },

// Paso 0.1
      {
        path: 'proceso/presentacion-perfil-cronograma',
        name: 'perfil',
        component: () => import('../modules/disenio/pages/Apaso1_perfil.vue'),
        meta: { breadcrumb: 'Perfil y Cronograma' },
      },
// Paso 0.2
      {       
        path: 'proceso/evaluacion-perfil-cronograma',
        name: 'Evalucaión de perfil',
        component: () => import('../modules/disenio/pages/APaso2_RevisionPerfil.vue'),
        meta: { breadcrumb: 'Perfil y Cronograma' },
      },
            //  |correccion
      {
        path: 'proceso/correccion-perfil',
        name: 'correccion perfil',
        component: () => import('../modules/disenio/pages/APaso2Correccion.vue'),
        meta: { breadcrumb: 'Corrección_2' },
      },
// Paso 0.3
      {
        path: 'proceso/asesoria-unidad-posgrado',
        name: 'AsesoriaUnidadPosgrado',
        component: () => import('../modules/disenio/pages/APaso3_AsesoriaDir.vue'),
        meta: { breadcrumb: 'Perfil y Cronograma' },
      },


      // Paso 1
      {
        path: 'proceso/desarrollo-programa-anexos',
        name: 'documentacion',
        component: () => import('../modules/disenio/pages/Paso1Propuesta.vue'),
        meta: { breadcrumb: 'Documentación' },
      },
      


      // Paso 2
      {
        path: '/proceso/revision-documentacion',
        name: 'RevisionSec',
        component: () => import('../modules/disenio/pages/Paso2RevisionDocumentacion.vue'),
        meta: { breadcrumb: "Revision Documentacion" },
      },
      //  |correccion
      {
        path: '/proceso/correccion-secretaria',
        name: 'correccionSec',
        component: () => import('../modules/disenio/pages/Paso2_Correccion.vue'),
        meta: { breadcrumb: 'Corrección_3' },
      },



      // Paso 3
      {
        path: '/proceso/revision-direccion',
        name: 'RevDirPos',
        component: () => import('../modules/disenio/pages/Paso3RevisionDireccion.vue'),
        meta: { breadcrumb: "Revisión de Dirrección de posgrado" },
      },
      //  |Correccion
      {
        path: '/proceso/correccion-direccion',
        name: 'CorreccionDir',
        component: () => import('../modules/disenio/pages/Paso3_Correccion.vue'),
        meta: { breadcrumb: "Correccion" },
      },



      // Paso 4
      {
        path: '/proceso/revision-consejo',
        name: 'RevisionConsP',
        component: () => import('../modules/disenio/pages/Paso4RevisionConsejoP.vue'),
        meta: { breadcrumb: "Revisión de Dirrección de posgrado" },
      },
      //  |Correccion
      {
        path: '/proceso/correccion-consejo',
        name: 'CorreccionConsP',
        component: () => import('../modules/disenio/pages/Paso4_Correccion.vue'),
        meta: { breadcrumb: "Correccion" },
      },


      // Paso 5
      {
        path: '/proceso/revision-facultad',
        name: 'RevisionFac',
        component: () => import('../modules/disenio/pages/Paso5RevisionConsejoFac.vue'),
        meta: { breadcrumb: "Revisión del Consejo directivo de facultad" },
      },
      //  |Correccion
      {
        path: '/proceso/correccion-facultad',
        name: 'CorreccionFac',
        component: () => import('../modules/disenio/pages/Paso5_Correccion.vue'),
        meta: { breadcrumb: "Correccion" },
      },



      // Paso 6
      {
        path: '/proceso/revision-general',
        name: 'RevisionDirG',
        component: () => import('../modules/disenio/pages/Paso6RevisionDireccionGen.vue'),
        meta: { breadcrumb: "Revisión de Dirrección general de posgrado" },
      },
      //  |Correccion
      {
        path: '/proceso/correccion-general',
        name: 'CorreccionDirGen',
        component: () => import('../modules/disenio/pages/Paso6_Correccion.vue'),
        meta: { breadcrumb: "Correccion" },
      },


      // Paso 7
      {
        path: '/proceso/revision-vicerrectorado',
        name: 'RevisionVice',
        component: () => import('../modules/disenio/pages/Paso7RevisionVicerrectorado.vue'),
        meta: { breadcrumb: "Revisión de Vicerrectorado académico" },
      },
      //  |Correccion
      {
        path: '/proceso/correccion-vicerrectorado',
        name: 'CorreccionVice',
        component: () => import('../modules/disenio/pages/Paso7_Correccion.vue'),
        meta: { breadcrumb: "Correccion" },
      },


      // Paso 8
      {
        path: '/proceso/revision-consejo-vicerrectorado',
        name: 'RevisioConsVice',
        component: () => import('../modules/disenio/pages/Paso8RevisionConsejoVice.vue'),
        meta: { breadcrumb: "Revisión del Consejo de Vicerrectorado académico" },
      },
      //  |Correccion
      {
        path: '/proceso/correccion-consejo-vicerrectorado',
        name: 'CorreccionVice',
        component: () => import('../modules/disenio/pages/Paso8_Correccion.vue'),
        meta: { breadcrumb: "Correccion" },
      },


      // Paso 9
      {
        path: '/proceso/revision-HCU',
        name: 'Revisión HCU',
        component: () => import('../modules/disenio/pages/Paso9AprovacionHCU.vue'),
        meta: { breadcrumb: "Revisión HCU" },
      },
            //  |Correccion
      {
        path: '/proceso/correccion-HCU',
        name: 'CorreccionHCU',
        component: () => import('../modules/disenio/pages/Paso9_Correccion.vue'),
        meta: { breadcrumb: "Correccion" },
      },

      // Paso 10
      {
        path: '/proceso/revision-CES',
        name: 'Revisión CES',
        component: () => import('../modules/disenio/pages/Paso10AprovacionCES.vue'),
        meta: { breadcrumb: "Revisión HCU" },
      },

            //  |Correccion
      {
        path: '/proceso/correccion-HCU',
        name: 'CorreccionCES',
        component: () => import('../modules/disenio/pages/Paso10_Correccion.vue'),
        meta: { breadcrumb: "Correccion" },
      },

      //Resumen
      {
        path: '/proceso/resumen',
        name: 'Resumen',
        component: () => import('../modules/disenio/pages/Resumen.vue'),
        meta: { breadcrumb: "resumen" },
      },
    ]
  },

]

const initializeRouter = () => {
  return createRouter({
    history: createWebHistory('/'),
    //history: createWebHistory(import.meta.env.BASE_URL),
    routes
  });
};


export { initializeRouter }
