import { validarUsuarioResponsablePaso } from "@/modules/procesos/helpers/pasosProcesoCliente";


export async function validarStoreNoNullDesdeBackend(idPaso, idPersona, rutaSegura = '/procesos') {


    const camposVacios = !idPaso || idPaso === '' || !idPersona || idPersona === '';

    if (camposVacios) {
        console.warn('ID de paso o persona están vacíos o nulos:', { idPaso, idPersona });
        this.$router.push(rutaSegura);
        return false;
    } else {
        try {
            const response = await validarUsuarioResponsablePaso(idPaso, idPersona);
            return response;

        } catch (error) {
            console.error('Error al validar el paso:', error);
            this.$router.push(rutaSegura);

        }
    }


}

export function validarStoreNoNull(valor, valor2, rutaSegura = '/procesos') {
    if (!valor || valor === '' || !valor2 || valor2 === '') {
        this.$router.push(rutaSegura);
        return false;
    }
    return true;

}
