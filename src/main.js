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

new Vue({
  router,
  store,
  i18n,
  componentLoader,
  render: (h) => h(App),
}).$mount("#app");
