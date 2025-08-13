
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
    "generacion_documentacion": "/proceso/documentos",
    "revision_secretaria": "/proceso/revision-documentacion",
        "correccion_sec": "/proceso/correccion-secretaria",
    "revision_direccion_p": "/proceso/revision-direccion",
        "correccion_direccion_p": "/proceso/correccion-direccion",
    "revision_consejo_p": "/proceso/revision-consejo",
        "correccion_consejo_p": "/proceso/correccion-consejo",
    "revision_consejo_fac": "/proceso/revision-facultad",
        "correccion_fac": "/proceso/correccion-facultad",
    "revision_direccion_gen": "/proceso/revision-general",
        "correccion_direccion_gen": "/proceso/correccion-general",
    "revision_vicerrectorado": "/proceso/revision-vicerrectorado",
        "correccion_dir_gen": "/proceso/correccion-vicerrectorado",
    "revision_consejo_vice": "/proceso/revision-consejo-vicerrectorado",
        "correccion_cons_vice": "/proceso/correccion-consejo-vicerrectorado",
    "revision_HCU": "/procesos/revision-HCU",
    "revision_CES": "/procesos/revision-CES",
};
export const MAP_DOCUMENTO_RUTAS = {
    "formulario_ces": "DocumentoCES",
    "anexo_convenios": "Convenios",
    "anexo_bibliografico": "bibliografico",
    "anexo_peritaje": "Peritaje",
    "anexos": "Anexos",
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
