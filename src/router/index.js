import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    component: () => import('../layout/AppLayout.vue'),
    meta: { breadcrumb: 'App' },
    children: [
      // Inicio
      {
        path: '',
        name: 'Inicio',
        component: () => import('../components/Home.vue'),
        meta: { breadcrumb: 'Inicio' },
      },

      // Usuarios
      {
        path: 'users',
        name: 'Usuarios',
        component: () => import('../modules/users/pages/Users.vue'),
        meta: { breadcrumb: 'Gestión de Usuarios' },
      },

      // Procesos
      {
        path: 'proceso',
        name: 'Procesos',
        component: () => import('../modules/procesos/pages/Procesos.vue'),
        meta: { breadcrumb: 'Gestión de Procesos' },
      },

      // Inscripción
      {
        path: 'inscripcion',
        name: 'Inscripcion',
        component: () => import('../modules/disenio/pages/Inscripcion.vue'),
        meta: { breadcrumb: 'Inscripción' },
      },

      // ===============================
      // PASOS DEL PROCESO DE DISEÑO
      // ===============================

      // Paso 1
      {
        path: 'proceso/presentacion-perfil-cronograma',
        name: 'PerfilCronograma',
        component: () => import('../modules/disenio/pages/Paso1_perfil.vue'),
        meta: { breadcrumb: 'Perfil y Cronograma' },
      },

      // Paso 2
      {
        path: 'proceso/evaluacion-perfil-cronograma',
        name: 'EvaluacionPerfil',
        component: () => import('../modules/disenio/pages/Paso2_EvaluacionPerfil.vue'),
        meta: { breadcrumb: 'Evaluación del Perfil y Cronograma' },
      },
      {
        path: 'proceso/correccion-perfil',
        name: 'CorreccionPerfil',
        component: () => import('../modules/disenio/pages/Paso2CorreccionPerfil.vue'),
        meta: { breadcrumb: 'Corrección del Perfil' },
      },

      // Paso 3
      {
        path: 'proceso/desarrollo-programa-anexos',
        name: 'DesarrolloPrograma',
        component: () => import('../modules/disenio/pages/Paso3_DesarrolloPrograma.vue'),
        meta: { breadcrumb: 'Desarrollo del Programa y Anexos' },
      },

      // Paso 4
      {
        path: 'proceso/revision-documentacion',
        name: 'RevisionDocumentacion',
        component: () => import('../modules/disenio/pages/Paso4_RevisionPrograma.vue'),
        meta: { breadcrumb: 'Revisión de Documentación' },
      },
      {
        path: 'proceso/correccion-documentacion',
        name: 'CorreccionDocumentacion',
        component: () => import('../modules/disenio/pages/Paso4Correccion.vue'),
        meta: { breadcrumb: 'Corrección de Documentación' },
      },

      // Paso 5
      {
        path: 'proceso/revision-consejo',
        name: 'RevisionDecanato',
        component: () => import('../modules/disenio/pages/Paso5_RevisionConsejoDir.vue'),
        meta: { breadcrumb: 'Revisión del Decanato' },
      },
      {
        path: 'proceso/correccion-consejo',
        name: 'CorreccionDecanato',
        component: () => import('../modules/disenio/pages/Paso5Correccion.vue'),
        meta: { breadcrumb: 'Corrección del Decanato' },
      },

      // Paso 6
      {
        path: 'proceso/revision-unidad-posgrado',
        name: 'RevisionConsejo',
        component: () => import('../modules/disenio/pages/Paso6_UnidadPosgrado.vue'),
        meta: { breadcrumb: 'Revisión del Consejo Directivo' },
      },
      {
        path: 'proceso/correccion-unidad-posgrado',
        name: 'CorreccionConsejo',
        component: () => import('../modules/disenio/pages/Paso6Correccion.vue'),
        meta: { breadcrumb: 'Corrección del Consejo Directivo' },
      },

      // Paso 7
      {
        path: 'proceso/revision-direccion-general-academica',
        name: 'RevisionDirecciónGAcadémica ',
        component: () => import('../modules/disenio/pages/Paso7_RevisionDireccionAc.vue'),
        meta: { breadcrumb: 'Revisión de la Dirección general académica ' },
      },
      {
        path: 'proceso/correccion-direccion-general-academica',
        name: 'CorreccionUnidadGeneral',
        component: () => import('../modules/disenio/pages/Paso7Correccion.vue'),
        meta: { breadcrumb: 'Corrección de la Unidad de Posgrado' },
      },

      // Paso 8
      {
        path: 'proceso/revision-vicerrectorado',
        name: 'RevisionVicerrectorado',
        component: () => import('../modules/disenio/pages/Paso8_RevisionVicerrectorado.vue'),
        meta: { breadcrumb: 'Revisión del Vicerrectorado Académico' },
      },
      {
        path: 'proceso/correccion-vicerrectorado',
        name: 'CorreccionVicerrectorado',
        component: () => import('../modules/disenio/pages/Paso8Correccion.vue'),
        meta: { breadcrumb: 'Corrección del Vicerrectorado Académico' },
      },

      // Paso 9
      {
        path: 'proceso/revision-hcu',
        name: 'RevisionHCU',
        component: () => import('../modules/disenio/pages/Paso9_RevisionHCU.vue'),
        meta: { breadcrumb: 'Revisión del HCU' },
      },
      {
        path: 'proceso/correccion-hcu',
        name: 'CorreccionHCU',
        component: () => import('../modules/disenio/pages/Paso9Correccion.vue'),
        meta: { breadcrumb: 'Corrección del HCU' },
      },

      // Paso 10
      {
        path: 'proceso/revision-ces',
        name: 'RevisionCES',
        component: () => import('../modules/disenio/pages/Paso10_AprobacionCES.vue'),
        meta: { breadcrumb: 'Revisión del CES' },
      },
      {
        path: 'proceso/correccion-ces',
        name: 'CorreccionCES',
        component: () => import('../modules/disenio/pages/Paso10Correccion.vue'),
        meta: { breadcrumb: 'Corrección del CES' },
      },

      // Resumen
      {
        path: 'proceso/resumen',
        name: 'Resumen',
        component: () => import('../modules/disenio/pages/Resumen.vue'),
        meta: { breadcrumb: 'Resumen del Proceso' },
      },
    ],
  },
]

const initializeRouter = () => {
  return createRouter({
    history: createWebHistory('/'),
    routes,
  })
}

export { initializeRouter }   