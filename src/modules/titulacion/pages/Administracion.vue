<template>
    <div class="min-h-screen bg-gray-100 p-8">
        <div class="max-w-full mx-auto bg-white p-6 rounded-lg shadow-md">
            <h1 class="text-2xl font-bold text-center mb-4">Procesos de Titulación</h1>

            <div class="overflow-x-auto">
                <table class="min-w-full bg-white border border-gray-200">
                    <thead>
                        <tr>
                            <th class="py-2 px-4 border-b">Estudiante</th>
                            <th class="py-2 px-4 border-b">Correo</th>
                            <th class="py-2 px-4 border-b">Tutor</th>
                            <th class="py-2 px-4 border-b">Lectores</th>
                            <th class="py-2 px-4 border-b">Fecha inicial</th>
                            <th class="py-2 px-4 border-b">Fecha final</th>
                            <th class="py-2 px-4 border-b">Etapa</th>
                            <th class="py-2 px-4 border-b">Estado</th>
                            <th class="py-2 px-4 border-b">Nota lector</th>
                            <th class="py-2 px-4 border-b">Nota final</th>
                            <th class="py-2 px-4 border-b">Modificar</th>
                            <th class="py-2 px-4 border-b">Eliminar</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="(row, index) in procesosTitulacion" :key="index">
                            <!-- Campos editables -->
                            <td class="text-xs py-2 px-4 border-b text-center">
                                <input v-if="row.editing" v-model="row.estudiante"
                                    class="shadow appearance-none border rounded w-full py-1 px-2 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" />
                                <span v-else>{{ row.estudiante }}</span>
                            </td>
                            <td class="text-xs py-2 px-4 border-b text-center">
                                <input v-if="row.editing" v-model="row.correo"
                                    class="shadow appearance-none border rounded w-full py-1 px-2 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" />
                                <span v-else>{{ row.correo }}</span>
                            </td>
                            <td class="text-xs py-2 px-4 border-b text-center">
                                <input v-if="row.editing" v-model="row.tutor"
                                    class="shadow appearance-none border rounded w-full py-1 px-2 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" />
                                <span v-else>{{ row.tutor }}</span>
                            </td>
                            <td class="text-xs py-2 px-4 border-b text-center align-top">
                                <div class="space-y-1">
                                    <div v-for="(lector, lectorIndex) in row.lectores" :key="lectorIndex"
                                        :class="{ 'border-b': lectorIndex !== row.lectores.length - 1, 'pb-1': lectorIndex !== row.lectores.length - 1 }">
                                        <input v-if="row.editing" v-model="row.lectores[lectorIndex]"
                                            class="shadow appearance-none border rounded w-full py-1 px-2 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" />
                                        <span v-else>{{ lector }}</span>
                                    </div>
                                </div>
                            </td>
                            <td class="text-xs py-2 px-4 border-b text-center">
                                <input v-if="row.editing" v-model="row.fechaInicial"
                                    class="shadow appearance-none border rounded w-full py-1 px-2 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" />
                                <span v-else>{{ row.fechaInicial }}</span>
                            </td>
                            <td class="text-xs py-2 px-4 border-b text-center">
                                <input v-if="row.editing" v-model="row.fechaFinal"
                                    class="shadow appearance-none border rounded w-full py-1 px-2 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" />
                                <span v-else>{{ row.fechaFinal }}</span>
                            </td>
                            <td class="text-xs py-2 px-4 border-b text-center">
                                <input v-if="row.editing" v-model="row.etapa"
                                    class="shadow appearance-none border rounded w-full py-1 px-2 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" />
                                <span v-else>{{ row.etapa }}</span>
                            </td>
                            <td class="text-xs py-2 px-4 border-b text-center">
                                <input v-if="row.editing" v-model="row.estado"
                                    class="shadow appearance-none border rounded w-full py-1 px-2 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" />
                                <span v-else>{{ row.estado }}</span>
                            </td>
                            <td class="text-xs py-2 px-4 border-b text-center align-top">
                                <div class="space-y-1">
                                    <div v-for="(nota, notaIndex) in row.notaLector" :key="notaIndex"
                                        :class="{ 'border-b': notaIndex !== row.notaLector.length - 1, 'pb-1': notaIndex !== row.notaLector.length - 1 }">
                                        <input v-if="row.editing" v-model="row.notaLector[notaIndex]"
                                            class="shadow appearance-none border rounded w-full py-1 px-2 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" />
                                        <span v-else>{{ nota }}</span>
                                    </div>
                                </div>
                            </td>
                            <td class="text-xs py-2 px-4 border-b text-center">
                                <input v-if="row.editing" v-model="row.notaFinal"
                                    class="shadow appearance-none border rounded w-full py-1 px-2 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" />
                                <span v-else>{{ row.notaFinal }}</span>
                            </td>

                            <!-- Botón Modificar/Aceptar -->
                            <td class="py-2 px-4 border-b text-center">
                                <button @click="toggleEdit(index)" :class="{
                                    'bg-blue-500 hover:bg-blue-700': !row.editing,
                                    'bg-green-500 hover:bg-green-700': row.editing,
                                }"
                                    class="text-white font-bold py-1 px-3 rounded focus:outline-none focus:shadow-outline">
                                    {{ row.editing ? 'Aceptar' : 'Modificar' }}
                                </button>
                            </td>

                            <!-- Botón Eliminar -->
                            <td class="py-2 px-4 border-b text-center">
                                <button @click="confirmDelete(index)"
                                    class="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-3 rounded focus:outline-none focus:shadow-outline">
                                    Eliminar
                                </button>
                            </td>

                        </tr>


                    </tbody>
                </table>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: 'TitulationProcess',
    data() {
        return {
            procesosTitulacion: [
                {
                    estudiante: 'Nombre Apellido',
                    correo: 'correo@gmail.com',
                    tutor: 'nombre tutor',
                    lectores: {
                        'nombre Lector 1': '- nombre Lector 1',
                        'nombre Lector 2': '- nombre Lector 2',
                    },
                    fechaInicial: 'DD/MM/AAAAA',
                    fechaFinal: 'DD/MM/AAAAA',
                    etapa: 'xxxxxxxxxx',
                    estado: 'xxxxxxxxxx',
                    notaLector: {
                        'nombre Lector 1': '- nota Lector 1',
                        'nombre Lector 2': '- nota Lector 2',
                    },
                    notaFinal: 'xx',
                    editing: false, // Estado para controlar si la fila está en modo edición
                },
                {
                    estudiante: 'Nombre Apellido',
                    correo: 'correo@gmail.com',
                    tutor: 'nombre tutor',
                    lectores: {
                        'nombre Lector 1': '- nombre Lector 1',
                        'nombre Lector 2': '- nombre Lector 2',
                    },
                    fechaInicial: 'DD/MM/AAAAA',
                    fechaFinal: 'DD/MM/AAAAA',
                    etapa: 'xxxxxxxxxx',
                    estado: 'xxxxxxxxxx',
                    notaLector: {
                        'nombre Lector 1': '- nota Lector 1',
                        'nombre Lector 2': '- nota Lector 2',
                    },
                    notaFinal: 'xx',
                    editing: false, // Estado para controlar si la fila está en modo edición
                },
                {
                    estudiante: 'Nombre Apellido',
                    correo: 'correo@gmail.com',
                    tutor: 'nombre tutor',
                    lectores: {
                        'nombre Lector 1': '- nombre Lector 1',
                        'nombre Lector 2': '- nombre Lector 2',
                    },
                    fechaInicial: 'DD/MM/AAAAA',
                    fechaFinal: 'DD/MM/AAAAA',
                    etapa: 'xxxxxxxxxx',
                    estado: 'xxxxxxxxxx',
                    notaLector: {
                        'nombre Lector 1': '- nota Lector 1',
                        'nombre Lector 2': '- nota Lector 2',
                    },
                    notaFinal: 'xx',
                    editing: false, // Estado para controlar si la fila está en modo edición
                },
                {
                    estudiante: 'Nombre Apellido',
                    correo: 'correo@gmail.com',
                    tutor: 'nombre tutor',
                    lectores: {
                        'nombre Lector 1': '- nombre Lector 1',
                        'nombre Lector 2': '- nombre Lector 2',
                    },
                    fechaInicial: 'DD/MM/AAAAA',
                    fechaFinal: 'DD/MM/AAAAA',
                    etapa: 'xxxxxxxxxx',
                    estado: 'xxxxxxxxxx',
                    notaLector: {
                        'nombre Lector 1': '- nota Lector 1',
                        'nombre Lector 2': '- nota Lector 2',
                    },
                    notaFinal: 'xx',
                    editing: false, // Estado para controlar si la fila está en modo edición
                },
                {
                    estudiante: 'Nombre Apellido',
                    correo: 'correo@gmail.com',
                    tutor: 'nombre tutor',
                    lectores: {
                        'nombre Lector 1': '- nombre Lector 1',
                        'nombre Lector 2': '- nombre Lector 2',
                    },
                    fechaInicial: 'DD/MM/AAAAA',
                    fechaFinal: 'DD/MM/AAAAA',
                    etapa: 'xxxxxxxxxx',
                    estado: 'xxxxxxxxxx',
                    notaLector: {
                        'nombre Lector 1': '- nota Lector 1',
                        'nombre Lector 2': '- nota Lector 2',
                    },
                    notaFinal: 'xx',
                    editing: false, // Estado para controlar si la fila está en modo edición
                },
                // Puedes agregar más filas aquí
            ],
        };
    },
    methods: {
        // Función para alternar entre modo edición y modo normal
        toggleEdit(index) {
            this.procesosTitulacion[index].editing = !this.procesosTitulacion[index].editing;
        },

        // Función para confirmar la eliminación de una fila
        confirmDelete(index) {
            if (confirm('¿Estás seguro de que deseas eliminar esta fila?')) {
                this.procesosTitulacion.splice(index, 1); // Elimina la fila del array
            }
        },
    },
};
</script>

<style>
/* Puedes agregar estilos personalizados aquí si es necesario */
</style>