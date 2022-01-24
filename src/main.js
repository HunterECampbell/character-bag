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

// Dynamically load components
const registerGlobalComponent = (context) => {
  context.keys().forEach((fileName) => {
    const componentConfig = context(fileName);
    const updatedFileName = fileName.replace(/^\.\//, "").replace(/\.\w+$/, "");

    // Register component globally
    Vue.component(updatedFileName, componentConfig.default || componentConfig);
  });
};
registerGlobalComponent(
  require.context("./assets/icons/AlignmentIcons", false, /[\w]+\.vue$/)
);
registerGlobalComponent(
  require.context("./assets/icons/BagIcons", false, /[\w]+\.vue$/)
);
registerGlobalComponent(
  require.context("./assets/icons/ClassIcons", false, /[\w]+\.vue$/)
);
registerGlobalComponent(
  require.context("./assets/icons/CoinIcons", false, /[\w]+\.vue$/)
);
registerGlobalComponent(
  require.context("./assets/icons/GeneralIcons", false, /[\w]+\.vue$/)
);
registerGlobalComponent(
  require.context("./assets/icons/NavMenuIcons", false, /[\w]+\.vue$/)
);
registerGlobalComponent(
  require.context("./assets/icons/RaceIcons", false, /[\w]+\.vue$/)
);
registerGlobalComponent(
  require.context("./assets/icons/StatsIcons", false, /[\w]+\.vue$/)
);
registerGlobalComponent(
  require.context("./assets/icons/ToolKitIcons", false, /[\w]+\.vue$/)
);

axios.defaults.baseURL = process.env.VUE_APP_API_BASE_URL;
axios.defaults.withCredentials = true;

axios.interceptors.request.use((config) => {
  const updatedConfig = config;
  updatedConfig.headers.Authorization = `Bearer ${store.state.users.userData.token}`;
  updatedConfig.headers["Content-Type"] = "application/json";
  return updatedConfig;
});

// Check if user is already authenticated
store.state.general.isLoading = true;
Vue.GoogleAuth.then(async (auth2) => {
  const userInfo = auth2.currentUser.get();

  if (userInfo.su && userInfo.vc) {
    let payload = {
      email: userInfo.su.ev,
      username: userInfo.su.qf,
    };

    const userUUID = await store.dispatch("users/submitUser", payload);

    payload.uuid = userUUID;
    payload.token = userInfo.vc.id_token;
    localStorage.setItem("isSignedIn", true);

    store.commit("users/setUserData", payload);
  } else store.commit("users/setUserData", {});

  store.state.general.isLoading = false;
});

new Vue({
  router,
  store,
  i18n,
  render: (h) => h(App),
}).$mount("#app");
