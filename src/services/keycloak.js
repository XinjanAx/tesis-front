import Keycloak from 'keycloak-js';

const options = {
  url: process.env.VUE_APP_KEYCLOAK_URL,
  clientId: process.env.VUE_APP_KEYCLOAK_CLIENT_ID,
  realm: process.env.VUE_APP_KEYCLOAK_REALM,
  pkceMethod: 'S256'

}


const keycloak = new Keycloak(options);
let store = null;

async function init(onInitCallback) {
  try {
    const authenticated = await keycloak.init({ onLoad: 'login-required' ,checkLoginIframe: false});

    if (authenticated) {
      onInitCallback();

      //  Redirigir manualmente al home si es el primer login
      if (window.location.pathname === '/' || window.location.pathname === '/callback') {
        window.history.replaceState(null, '', '/'); // limpia parámetros de callback
      } else {
        // siempre ir a home al iniciar sesión:
        window.location.href = '/';
      }
    } else {
      console.error("No está autenticado");
    }
  } catch (error) {
    console.error("Keycloak init failed: ", error);
  }
}

async function initStore(storeInstance) {
  console.log("Redirect URI:", keycloak.authServerUrl);
  console.log("Client ID:", keycloak.clientId);
  console.log("Realm:", keycloak.realm);
  try {
    store = storeInstance
    store.initOauth(keycloak)
  } catch (error) {
    console.error("Keycloak init failed initStore: ", error)
  }
};

function logout(url) {
  keycloak.logout(url);
}

async function refreshToken() {
  try {
    await keycloak.updateToken(480);
    return keycloak;
  } catch (error) {
    console.error('Failed to refresh token: '.error);
  }
}

const keycloakService = {
  CallInit: init,
  CallInitStore: initStore,
  CallLogout: logout,
  CallTokenRefresh: refreshToken

};
export default keycloakService;