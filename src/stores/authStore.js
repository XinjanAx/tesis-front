import { defineStore } from "pinia";
import keycloakService from "@/services/keycloak";
import { obtenerPersona } from "@/modules/users/helpers/personaCliente";
import { ROLES } from '@/constants/constants'

export const useAuthStore = defineStore('storeAuth', {
  state: () => ({
    user: {
      id: null,
      username: null,
      email: null,
      name: null,
      roles: [],
      token: null
    },
    isAuthenticated: false
  }),
  actions: {
    async initOauth(keycloak) {
      this.user.username = keycloak.idTokenParsed.preferred_username;
      this.user.idKeycloak = keycloak.idTokenParsed.sub;
      this.user.email = keycloak.idTokenParsed.email;
      this.user.name = keycloak.idTokenParsed.name;
      this.user.roles = keycloak.tokenParsed.resource_access[process.env.VUE_APP_KEYCLOAK_SPRING_CLIENT_ID]?.roles || [];
      this.user.token = keycloak.token;
      this.isAuthenticated = keycloak.authenticated;

       try {
        if (!this.user.roles.includes(ROLES.ADMINISTRADOR)) {
          this.user.id = await obtenerPersona(keycloak.idTokenParsed.sub).then(response => response.id);
        }
       } catch (error) {
         console.error("Error al obtener el id de la persona:" + error);
       }


      console.log("id keycloak: " + this.user.idKeycloak);
      console.log("user: " + this.user.name);
      console.log("email: " + this.user.email);
      console.log("roles: " + this.user.roles);
      //console.log("token: " + this.user.token);
      console.log("id: " + this.user.id);
    },

    logout() {
      try {
        this.$reset();  // Limpia completamente el store
        keycloakService.CallLogout(process.env.VUE_APP_KEYCLOAK_URL);
      } catch (error) {
        console.error("Logout error: " + error);
      }
    },

    async refreshUserToken() {
      try {
        const keycloak = await keycloakService.CallTokenRefresh();
        await this.initOauth(keycloak);
      } catch (error) {
        console.error(error);
      }
    },
    async validarResponsablePaso(idResponsablePaso) {

      const { id } = await obtenerPersona(this.user.idKeycloak);

      return id === idResponsablePaso;
    },

    esResponsablePaso(idResponsablePaso) {
      return idResponsablePaso === this.user.id;
    },


    /** Metodos para manejar la autenticación de los ROLES*/
    tieneRol(rol) {

      return this.user.roles.includes(rol);
    },

    tieneAlgunRol(roles) {
      return roles.some(rol => this.tieneRol(rol));
    }
  }
});
