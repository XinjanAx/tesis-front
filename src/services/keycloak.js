import Keycloak from 'keycloak-js';

const keycloak = new Keycloak({
  url: process.env.VUE_APP_KEYCLOAK_URL,
  realm: process.env.VUE_APP_KEYCLOAK_REALM,
  clientId: process.env.VUE_APP_KEYCLOAK_CLIENT_ID
});

let store = null;

async function init(onInitCallback) {
  try {
    const authenticated = await keycloak.init({
      onLoad: 'login-required',
      pkceMethod: 'S256',
      checkLoginIframe: false,
      redirectUri: window.location.origin
    });

    if (authenticated) {
      onInitCallback();

      // Limpiar parámetros OAuth SOLO una vez
      if (window.location.search || window.location.hash) {
        window.history.replaceState(null, '', window.location.origin + '/');
      }
    }
  } catch (error) {
    console.error('Keycloak init failed:', error);
  }
}

function initStore(storeInstance) {
  store = storeInstance;
  store.initOauth(keycloak);
}

function logout() {
  keycloak.logout({
    redirectUri: window.location.origin
  });
}

async function refreshToken() {
  try {
    await keycloak.updateToken(60);
    return keycloak;
  } catch (error) {
    console.error('Failed to refresh token:', error);
  }
}

export default {
  CallInit: init,
  CallInitStore: initStore,
  CallLogout: logout,
  CallTokenRefresh: refreshToken
};
