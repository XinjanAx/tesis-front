<template>
  <div id="app" class="bg-white dark:bg-gray-800">
    <LoadingOverlay />
    <router-view />
  </div>
</template>


<script>
import { mapActions } from 'pinia';
import { useDarkModeStore } from '@/stores/store';
import LoadingOverlay from './components/LoadingOverlay.vue';

export default {
  name: "App",
  components: {
    LoadingOverlay
  },
  methods: {
    ...mapActions(useDarkModeStore, ['applyDarkMode']),
  },
  mounted() {
    this.applyDarkMode();
  }
};
</script>

<style>
#app {

  /* -webkit-font-smoothing: antialiased; */
  /* -moz-osx-font-smoothing: grayscale; */
}
</style>
