import Vue from "vue";
import App from "./App.vue";
import router from "./router/router";
import store from "./store/store";
import axios from "axios";
import i18n from "./i18n";
import mdiVue from "mdi-vue/v2";
import * as mdijs from "@mdi/js";
import { LoaderPlugin } from "vue-google-login";

Vue.use(mdiVue, {
  icons: mdijs,
});
Vue.use(LoaderPlugin, {
  client_id: process.env.VUE_APP_GOOGLE_CLIENT_ID,
});

Vue.config.productionTip = false;

axios.defaults.baseURL = process.env.VUE_APP_API_BASE_URL;
axios.defaults.withCredentials = true;

axios.interceptors.request.use((config) => {
  console.log("axios", config, store.state.auth.userData.token);
  const updatedConfig = config;
  updatedConfig.headers.Authorization = `Bearer ${store.state.auth.userData.token}`;
  updatedConfig.headers["Content-Type"] = "application/json";
  return updatedConfig;
});

store.state.general.isLoading = true;
Vue.GoogleAuth.then((auth2) => {
  const userInfo = auth2.currentUser.get();

  if (userInfo.su && userInfo.vc) {
    const payload = {
      email: userInfo.su.ev,
      username: userInfo.su.qf,
      token: userInfo.vc.id_token,
    };
    localStorage.setItem("isSignedIn", true);
    store.commit("auth/setUserData", payload);
  } else store.commit("auth/setUserData", {});

  store.state.general.isLoading = false;
});

new Vue({
  router,
  store,
  i18n,
  render: (h) => h(App),
}).$mount("#app");
