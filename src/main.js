import Vue from "vue";
import App from "./App.vue";
import router from "./router/router";
import store from "./store/store";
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

Vue.GoogleAuth.then((auth2) => {
  // console.log(auth2.isSignedIn.get());
  const userInfo = auth2.currentUser.get();
  store.commit("auth/setEmail", userInfo.su.ev);
  store.commit("auth/setUsername", userInfo.su.qf);
});

Vue.config.productionTip = false;

new Vue({
  router,
  store,
  i18n,
  render: (h) => h(App),
}).$mount("#app");
