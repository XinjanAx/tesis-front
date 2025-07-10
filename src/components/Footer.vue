<template>
    <footer class="bg-white dark:bg-gray-800 pt-20 mt-auto">
        <div class="container px-4 mx-auto xl:px-0">
            <div class="grid gap-x-6 gap-y-8 xl:grid-cols-5 xl:gap-x-12 grid-cols-3  max-sm:grid-cols-1">
                <div class="col-span-2 max-sm:hidden">
                    <a href="/" class="flex mr-4">
                        <img src="../assets/LogoCP_Color.svg" class="h-8 mr-3" alt="Flowbite Logo" />
                        <span class="self-center text-2xl font-semibold whitespace-nowrap dark:text-white">Misión</span>
                    </a>
                    <p class="max-w-lg mt-4 text-gray-500 dark:text-gray-400">Formar profesionales especializados de
                        cuarto nivel, en áreas relacionadas con Ingeniería y Ciencias, mediante programas académicos de
                        excelencia; que fomenten el conocimiento, la innovación, el liderazgo y la ética para enfrentar
                        los retos actuales y futuros, conservando la identidad institucional a nivel nacional.</p>
                </div>
                <div class="">
                    <h3 class="mb-6 text-sm text-center font-semibold text-gray-600 uppercase dark:text-white">Síguenos
                    </h3>
                    <div class="flex items-center justify-center">
                        <a href="https://www.facebook.com/posgradofica" target="_blank"
                            class="items-center justify-center text-gray-500 w-10 h-10 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-4 focus:ring-gray-200 dark:focus:ring-gray-700 rounded-lg text-sm p-2.5 mr-1">
                            <svg class="w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true"
                                xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor"
                                viewBox="0 0 24 24">
                                <path fill-rule="evenodd"
                                    d="M13.135 6H15V3h-1.865a4.147 4.147 0 0 0-4.142 4.142V9H7v3h2v9.938h3V12h2.021l.592-3H12V6.591A.6.6 0 0 1 12.592 6h.543Z"
                                    clip-rule="evenodd" />
                            </svg>

                            <span class="sr-only">Facebook</span>
                        </a>
                        <a href="https://www.instagram.com/posgradofica" target="_blank"
                            class="items-center justify-center text-gray-500 w-10 h-10 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-4 focus:ring-gray-200 dark:focus:ring-gray-700 rounded-lg text-sm p-2.5 mr-1">
                            <svg class="w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true"
                                xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none"
                                viewBox="0 0 24 24">
                                <path fill="currentColor" fill-rule="evenodd"
                                    d="M3 8a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8Zm5-3a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H8Zm7.597 2.214a1 1 0 0 1 1-1h.01a1 1 0 1 1 0 2h-.01a1 1 0 0 1-1-1ZM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm-5 3a5 5 0 1 1 10 0 5 5 0 0 1-10 0Z"
                                    clip-rule="evenodd" />
                            </svg>

                            <span class="sr-only">Instagram</span>
                        </a>
                        <a href="https://twitter.com/posgradofica" target="_blank"
                            class="items-center justify-center text-gray-500 w-10 h-10 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-4 focus:ring-gray-200 dark:focus:ring-gray-700 rounded-lg text-sm p-2.5 mr-1">
                            <svg class="w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true"
                                xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor"
                                viewBox="0 0 24 24">
                                <path
                                    d="M13.795 10.533 20.68 2h-3.073l-5.255 6.517L7.69 2H1l7.806 10.91L1.47 22h3.074l5.705-7.07L15.31 22H22l-8.205-11.467Zm-2.38 2.95L9.97 11.464 4.36 3.627h2.31l4.528 6.317 1.443 2.02 6.018 8.409h-2.31l-4.934-6.89Z" />
                            </svg>

                            <span class="sr-only">Twitter</span>
                        </a>
                        <a href="https://www.tiktok.com/@posgradofica" target="_blank"
                            class="items-center justify-center text-gray-500 w-10 h-10 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-4 focus:ring-gray-200 dark:focus:ring-gray-700 rounded-lg text-sm p-2.5 mr-1">
                            <svg class="w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true" width="24" height="24"
                                fill="currentColor" viewBox="0 0 34 34" version="1.1"
                                xmlns="http://www.w3.org/2000/svg">
                                <path
                                    d="M16.656 1.029c1.637-0.025 3.262-0.012 4.886-0.025 0.054 2.031 0.878 3.859 2.189 5.213l-0.002-0.002c1.411 1.271 3.247 2.095 5.271 2.235l0.028 0.002v5.036c-1.912-0.048-3.71-0.489-5.331-1.247l0.082 0.034c-0.784-0.377-1.447-0.764-2.077-1.196l0.052 0.034c-0.012 3.649 0.012 7.298-0.025 10.934-0.103 1.853-0.719 3.543-1.707 4.954l0.020-0.031c-1.652 2.366-4.328 3.919-7.371 4.011l-0.014 0c-0.123 0.006-0.268 0.009-0.414 0.009-1.73 0-3.347-0.482-4.725-1.319l0.040 0.023c-2.508-1.509-4.238-4.091-4.558-7.094l-0.004-0.041c-0.025-0.625-0.037-1.25-0.012-1.862 0.49-4.779 4.494-8.476 9.361-8.476 0.547 0 1.083 0.047 1.604 0.136l-0.056-0.008c0.025 1.849-0.050 3.699-0.050 5.548-0.423-0.153-0.911-0.242-1.42-0.242-1.868 0-3.457 1.194-4.045 2.861l-0.009 0.030c-0.133 0.427-0.21 0.918-0.21 1.426 0 0.206 0.013 0.41 0.037 0.61l-0.002-0.024c0.332 2.046 2.086 3.59 4.201 3.59 0.061 0 0.121-0.001 0.181-0.004l-0.009 0c1.463-0.044 2.733-0.831 3.451-1.994l0.010-0.018c0.267-0.372 0.45-0.822 0.511-1.311l0.001-0.014c0.125-2.237 0.075-4.461 0.087-6.698 0.012-5.036-0.012-10.060 0.025-15.083z">
                                </path>
                            </svg>

                            <span class="sr-only">Instagram</span>
                        </a>
                    </div>

                </div>
                <div class="col-span-2">
                    <h3 class="mb-6 text-sm font-semibold text-gray-600 uppercase dark:text-white">Contáctanos</h3>
                    <ul>
                        <li class="mb-4">
                            <!-- <a href="https://github.com/themesberg/flowbite-admin-dashboard" target="_blank" rel="noreferrer" class="font-normal text-gray-600 hover:underline dark:text-gray-400">GitHub Repository</a> -->
                            <p class="max-w-lg mt-4 text-gray-500 dark:text-gray-400">
                                Av. América y Av. Universitaria, 4to piso del edificio de aulas de la Facultad de
                                Ingeniería y Ciencias Aplicadas.

                                Atención de: Lunes a Viernes de 08h00 - 13h00 y 14h00 - 16h00
                            </p>
                        </li>
                    </ul>
                </div>
                <div class="xl:col-span-full">
                    <div class="flex flex-col items-center justify-center">
                        <h3 class="mb-6 text-sm font-semibold text-gray-600 uppercase dark:text-white">Recursos</h3>

                        <ul>
                            <li class="mb-4">
                                <a href="https://www.uce.edu.ec/web/posgrado" target="_blank" rel="noreferrer"
                                    class="font-normal text-gray-600 hover:underline dark:text-gray-400">Consejo de
                                    Posgrado</a>
                            </li>
                        </ul>
                    </div>

                </div>



                <!-- <div>
                    <h3 class="mb-6 text-sm font-semibold text-gray-600 uppercase dark:text-white">Legal</h3>
                    <ul>
                        <li class="mb-4">
                            <a href="https://flowbite.com/privacy-policy/" target="_blank" rel="noreferrer"
                                class="font-normal text-gray-600 hover:underline dark:text-gray-400">Privacy Policy</a>
                        </li>
                    </ul>
                </div> -->
            </div>
            <hr class="border-gray-200 dark:border-gray-700">
            <span class="block text-center text-gray-600 dark:text-gray-400 my-8 lg:my-12">© 2025 Posgrado APP Todos los
                derechos
                reservados
                <!-- <a href="https://flowbite.com" target="_blank" rel="noreferrer">Posgrado APP</a>. All Rights Reserved. -->
            </span>
        </div>
    </footer>
</template>

<script>
export default {
    name: 'Footer'
}
</script>