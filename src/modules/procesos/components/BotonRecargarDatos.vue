<template>
    <div class="relative group inline-block">
        <button type="button" @click="$emit('click')"
            class="text-white bg-blue-500 hover:bg-pantone643 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-full text-sm p-2.5 text-center inline-flex items-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" focusable="false" viewBox="0 0 12 12">
                <path fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2"
                    d="M10 4c-.8-1.1-2-2.5-4.1-2.5-2.5 0-4.4 2-4.4 4.5s2 4.5 4.4 4.5c1.3 0 2.5-.6 3.3-1.5M11 1.5v3c0 .3-.2.5-.5.5h-3" />
            </svg>
        </button>

        <!-- Tooltip -->
        <div
            class="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 hidden group-hover:block bg-gray-800 text-white text-xs rounded py-1 px-2 z-10 whitespace-nowrap">
            Recargar
        </div>
    </div>
</template>


<script>
export default {

}
</script>

<style></style>