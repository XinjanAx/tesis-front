import { createApp } from 'vue'
import App from './App.vue'

import { initializeRouter } from './router'
import { createPinia } from 'pinia'

import AuthStorePlugin from './plugins/authStore';
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate';
import keycloakService from './services/keycloak';
import './assets/tailwind.css'
import './main.css'

import { vOnClickOutside } from '@vueuse/components'

//keycloak y pinia
const pinia = createPinia();
pinia.use(piniaPluginPersistedstate);

const app = createApp(App);
//app.directive('on-click-outside', vOnClickOutside)
const renderApp = () => {

  app.use(AuthStorePlugin, { pinia });
  app.use(pinia);
  app.use(initializeRouter());
  app.mount('#app');
}

keycloakService.CallInit(renderApp);
