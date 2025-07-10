
/* Función para formatear la fecha*/

export function formatFecha(fecha) {
    if (!fecha) return ''; // Manejo de casos cuando la fecha es null o undefined
    const fechaObj = new Date(fecha);
    return fechaObj.toLocaleString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
    });
}


export function formatNombreCompleto(nombre, apellido) {
    return `${nombre} ${apellido}`.trim();
}