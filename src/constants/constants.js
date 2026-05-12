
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
  "Revisión del programa": "/proceso/revision-documentacion",
  "Corrección de documentación": "/proceso/correccion-documentacion",

  // Paso 5
  "Revisión del Consejo Directivo de Facultad": "/proceso/revision-consejo",
  "Corrección solicitada por el Consejo de Facultad": "/proceso/correccion-consejo",

  // Paso 6
  "Participación de la Unidad de Posgrado": "/proceso/revision-unidad-posgrado",
  "Corrección solicitada por la Unidad de Posgrado": "/proceso/correccion-unidad-posgrado",

  // Paso 7
  "Revisión de Dirección general académica": "/proceso/revision-direccion-general-academica",
  "Corrección solicitada por la Dirección general académica": "/proceso/correccion-direccion-general-academica",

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
  '': "/proceso/resumen",
};

