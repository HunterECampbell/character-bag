import Vue from "vue";
import App from "./App.vue";
import router from "./router/router";
import store from "./store/store";
import axios from "axios";
import i18n from "./i18n";
import componentLoader from "./componentLoader";
import VueGapi from "vue-gapi";
import mdiVue from "mdi-vue/v2";
import mdiUsedIcons from "./assets/icons/mdiUsedIcons";
import { LoaderPlugin } from "vue-google-login";

Vue.use(mdiVue, {
  icons: mdiUsedIcons,
});
Vue.use(LoaderPlugin, {
  client_id: process.env.VUE_APP_GOOGLE_CLIENT_ID,
});
Vue.use(VueGapi, {
  apiKey: process.env.VUE_APP_GOOGLE_API_KEY,
  clientId: process.env.VUE_APP_GOOGLE_CLIENT_ID,
  discoveryDocs: [],
  scope: "",
});

Vue.config.productionTip = false;

axios.defaults.baseURL = process.env.VUE_APP_API_BASE_URL;
axios.defaults.withCredentials = true;

axios.interceptors.request.use((config) => {
  const updatedConfig = config;
  updatedConfig.headers.Authorization = `Bearer ${store.state.users.userData.token}`;
  updatedConfig.headers["Content-Type"] = "application/json";
  return updatedConfig;
});

// Check if user is already authenticated
// store.state.general.isLoading = true;
// Vue.GoogleAuth.then(async (auth2) => {
//   const userInfo = auth2.currentUser.get();

//   if (userInfo.su && userInfo.vc) {
//     let payload = {
//       email: userInfo.su.ev,
//       username: userInfo.su.qf,
//     };

//     const userUUID = await store.dispatch("users/submitUser", payload);

//     payload.uuid = userUUID;
//     payload.token = userInfo.vc.id_token;
//     localStorage.setItem("isSignedIn", true);

//     store.commit("users/setUserData", payload);
//   } else store.commit("users/setUserData", {});

//   store.state.general.isLoading = false;
// });

new Vue({
  router,
  store,
  i18n,
  componentLoader,
  render: (h) => h(App),
}).$mount("#app");
