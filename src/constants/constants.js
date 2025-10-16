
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
  "Presentar perfil y cronograma": "/proceso/presentacion-perfil-cronograma",

  "Evaluación del perfil y cronograma": "/proceso/evaluacion-perfil-cronograma",
  "Corrección del perfil/cronograma": "/proceso/correccion-perfil",
  
  "Asesoría de la Unidad de Posgrado": "/proceso/asesoria-unidad-posgrado",

  "Desarrollar programa y anexos": "/proceso/desarrollo-programa-anexos",

  "Revisión de documentación": "/proceso/revision-documentacion",
  "Corrección solicitada por Secretaría": "/proceso/correccion-secretaria",

  "Revisión de Dirección de Posgrado": "/proceso/revision-direccion",
  "Corrección solicitada por Dirección de Posgrado": "/proceso/correccion-direccion",

  "Revisión del Consejo de Posgrado": "/proceso/revision-consejo",
  "Corrección solicitada por el Consejo de Posgrado": "/proceso/correccion-consejo",

  "Revisión del Consejo de Facultad": "/proceso/revision-facultad",
  "Corrección solicitada por el Consejo de Facultad": "/proceso/correccion-facultad",

  "Revisión de la Dirección General de Posgrado": "/proceso/revision-general",
  "Corrección solicitada por la Dirección General": "/proceso/correccion-general",

  "Revisión del Vicerrectorado Académico": "/proceso/revision-vicerrectorado",
  "Corrección solicitada por el Vicerrectorado": "/proceso/correccion-vicerrectorado",

  "Revisión del Consejo de Vicerrectorado": "/proceso/revision-consejo-vicerrectorado",
  "Corrección solicitada por el Consejo de Vicerrectorado": "/proceso/correccion-consejo-vicerrectorado",

  "Revisión HCU": "/proceso/revision-HCU",
  "Corrección HCU": "/proceso/correccion-HCU",

  "Revisión CES": "/proceso/revision-CES",
  "Corrección CES": "/proceso/correccion-CES",

  "resumen": "/proceso/resumen",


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
