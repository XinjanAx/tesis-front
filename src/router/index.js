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
        path: 'procesos-Inscripcion',
        name: 'incripcion',
        component: () => import('../modules/disenio/pages/Inscripcion.vue'),
        meta: { breadcrumb: 'Inscripción' },
      },


      // Paso 1
      {
        path: 'proceso/documentos',
        name: 'documentacion',
        component: () => import('../modules/disenio/pages/Propuesta.vue'),
        meta: { breadcrumb: 'Documentación' },
      },
      


      // Paso 2
      {
        path: '/proceso/revision-documentacion',
        name: 'RevisionSec',
        component: () => import('../modules/disenio/pages/RevisionDocumentacion.vue'),
        meta: { breadcrumb: "Revision Documentacion" },
      },
          // correccion
      {
        path: '/procesos/disenio/correccion-secretaria',
        name: 'correccionSec',
        component: () => import('../modules/disenio/pages/Propuesta.vue'),
        meta: { breadcrumb: 'Corrección' },
      },





      // Paso 3
      {
        path: '/procesos/idoneidad',
        name: 'Idoneidad',
        component: () => import('../modules/titulacion/pages/IdoneidadPlan.vue'),
        meta: { breadcrumb: "Idoneidad" },
      },
      // Paso 3.1
      {
        path: '/procesos/correccion-plan',
        name: 'CorreccionPlan',
        component: () => import('../modules/titulacion/pages/CorreccionPlan.vue'),
        meta: { breadcrumb: "Correccion" },
      },

      // Paso 4
      {
        path: '/procesos/aprobacion-plan',
        name: 'AprobacionPlan',
        component: () => import('../modules/titulacion/pages/AprobacionPlan.vue'),
        meta: { breadcrumb: "Aprobacion" },
      },
      // Paso 5
      {
        path: '/procesos/desarrollo',
        name: 'Desarrollo',
        component: () => import('../modules/titulacion/pages/Desarrollo.vue'),
        meta: { breadcrumb: "Desarrollo" },
      },
      // Paso 7
      {
        path: '/procesos/reporte-anti-plagio',
        name: 'Reporte Anti Plagio',
        component: () => import('../modules/titulacion/pages/AntiPlagio.vue'),
        meta: { breadcrumb: "Reporte Anti Plagio" },
      },
      // Paso 8
      {
        path: '/procesos/designacion-lectores',
        name: 'Designacion Lectores',
        component: () => import('../modules/titulacion/pages/DesignacionLectores.vue'),
        meta: { breadcrumb: "Designacion Lectores" },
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
