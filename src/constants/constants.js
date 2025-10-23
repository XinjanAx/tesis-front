
export const ESTADOS_USUARIO = {
    ACTIVO: 'Activo',
    INACTIVO: 'Inactivo',
};

export const ROLES = {
    PROPONENTE: 'proponente',
    ADMINISTRADOR: 'administrador',
    DIRECTOR: 'director',
    SECRETARIA: 'secretaria',
};

export const ESTADOS_PASO = {
    EN_CURSO: 'EN_CURSO',
    FINALIZADO: 'FINALIZADO',

};

export const MAP_PASOS_RUTAS = {
  // Paso 1
  "Presentar perfil y cronograma": "/proceso/presentacion-perfil-cronograma",

  // Paso 2
  "Evaluación del perfil y cronograma": "/proceso/evaluacion-perfil-cronograma",
  "Corrección del perfil/cronograma": "/proceso/correccion-perfil",

  // Paso 3
  "Desarrollar programa y anexos": "/proceso/desarrollo-programa-anexos",

  // Paso 4
  "Revisión de documentación": "/proceso/revision-documentacion",
  "Corrección de documentación": "/proceso/correccion-documentacion",

  // Paso 5
  "Revisión de Decanato de Facultad": "/proceso/revision-decanato",
  "Corrección solicitada por el Decanato de Facultad": "/proceso/correccion-decanato",

  // Paso 6
  "Revisión del Consejo Directivo de Facultad": "/proceso/revision-consejo",
  "Corrección solicitada por el Consejo de Facultad": "/proceso/correccion-consejo",

  // Paso 7
  "Participación de la Unidad de Posgrado": "/proceso/revision-unidad-posgrado",
  "Corrección solicitada por la Unidad de Posgrado": "/proceso/correccion-unidad-posgrado",

  // Paso 8
  "Revisión del Vicerrectorado Académico": "/proceso/revision-vicerrectorado",
  "Corrección solicitada por el Vicerrectorado": "/proceso/correccion-vicerrectorado",

  // Paso 9
  "Revisión HCU": "/proceso/revision-hcu",
  "Corrección HCU": "/proceso/correccion-hcu",

  // Paso 10
  "Revisión CES": "/proceso/revision-ces",
  "Corrección CES": "/proceso/correccion-ces",

  // Resumen final
  "Resumen": "/proceso/resumen",
};



export const PASO_NOMBRE = {
    REGISTRO_PROYECTO: "registro_propuesta",
    REVISION_DOCUMENTACION: "revision_documentacion",
    REVISION_IDONEIDAD: "revision_idoneidad",
    APROBACION_PLAN_TITULACION: "aprobacion_plan_titulacion",
    DESARROLLO_PROYECTO: "desarrollo_proyecto",
    GENERACION_REPORTE_ANTI_PLAGIO: "generacion_reporte_anti_plagio",
    DESIGNACION_LECTORES: "designacion_lectores",
    REVISION_LECTOR_1: "revision_lector_1",
    REVISION_LECTOR_2: "revision_lector_2",
    CORRECCION_OBSERVACION_LECTORES: "correccion_observacion_lectores",
    DOCUMENTACION_DEFENSA: "documentacion_defensa",
    DEFENSA: "defensa"

};

export const PASOS_TITULACION = {
    REGISTRO_PROYECTO: "Registro propuesta",
    REVISION_DOCUMENTACION: "Revisión documentación",
    REVISION_IDONEIDAD: "Revisión idoneidad",
    APROBACION_PLAN_TITULACION: "Aprobación plan titulación",
    DESARROLLO_PROYECTO: "Desarrollo proyecto",
    GENERACION_REPORTE_ANTI_PLAGIO: "Generación reporte anti plagio",
    DESIGNACION_LECTORES: "Designación lectores",
    REVISION_LECTOR_1: "Revision lector 1",
    REVISION_LECTOR_2: "Revision lector 2",
    CORRECCION_OBSERVACION_LECTORES: "Corrección observación lectores",
    DOCUMENTACION_DEFENSA: "Documentación defensa",
    DEFENSA: "Defensa",
}
