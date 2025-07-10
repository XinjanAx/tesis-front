<!-- InformacionResponsable.vue -->
<template>
    <div>

        <!-- Estado del proceso -->
        <div class="flex items-center p-4 mb-4 text-sm text-blue-800 rounded-lg bg-blue-50 dark:bg-gray-800 dark:text-blue-400"
            role="alert">
            <svg class="shrink-0 inline w-6 h-6 me-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"
                fill="currentColor" viewBox="0 0 20 20">
                <path
                    d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z" />
            </svg>
            <div>
                <span class=" text-lg font-semibold">Información!</span>
                <!-- {{ nombre }} {{ apellido }} "{{ responsable }}" . -->
            </div>
        </div>
        <!-- Información de contacto -->
        <div class="flex p-4 mb-4 text-sm text-blue-800 rounded-lg bg-blue-50 dark:bg-gray-800 dark:text-blue-400"
            role="alert">
            <div>
                <span class="font-medium">Información de la persona responsable:</span>
                <ul class="mt-1.5 list-disc list-inside">
                    <!-- <li>Nombre: {{ nombre }} {{ apellido }}</li> -->
                    <li>Correo: {{ correo }}</li>
                    <li>Teléfono: {{ telefono }}</li>
                </ul>
            </div>
        </div>


    </div>
</template>

<script>
export default {
    props: {
        nombre: String,
        apellido: String,
        correo: String,
        telefono: String,
        responsable: String
    }
}
</script>