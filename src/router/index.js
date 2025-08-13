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


      // Paso 1
      {
        path: 'proceso/documentos',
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
        meta: { breadcrumb: 'Corrección_2' },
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
        path: '/procesos/revision-lector1',
        name: 'Revisión Lector 1',
        component: () => import('../modules/titulacion/pages/RevisionLectorUno.vue'),
        meta: { breadcrumb: "Revisión Lector 1" },
      },
      {
        path: '/procesos/revision-lector2',
        name: 'Revisión Lector 2',
        component: () => import('../modules/titulacion/pages/RevisionLectorDos.vue'),
        meta: { breadcrumb: "Revisión Lector 2" },
      },
      // Paso 10
      {
        path: '/procesos/observacion-lectores',
        name: 'Observacion lectores',
        component: () => import('../modules/titulacion/pages/CorreccionObservacionLectores.vue'),
        meta: { breadcrumb: "Observacion lectores" },
      },
      // Paso 11
      {
        path: '/procesos/documentacion-defensa',
        name: 'Documentacion defensa',
        component: () => import('../modules/titulacion/pages/DocumentacionDefensa.vue'),
        meta: { breadcrumb: "Formulario CES" },
      },
      // Paso 12
      {
        path: '/procesos/defensa',
        name: 'Defensa',
        component: () => import('../modules/titulacion/pages/Defensa.vue'),
        meta: { breadcrumb: "Defensa" },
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
