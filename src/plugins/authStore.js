import { useAuthStore } from "@/stores/authStore.js";
import keycloakService from "@/services/keycloak";

// Setup auth store as a plugin so it can be accessed globally in our FE
const authStorePlugin = {
  install(app, option) {
    const store = useAuthStore(option.pinia);
    app.config.globalProperties.$authStore = store;
    keycloakService.CallInitStore(store);
  }
}

export default authStorePlugin;