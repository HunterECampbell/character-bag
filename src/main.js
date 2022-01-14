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
  client_id:
    "593569014044-bdc9pd165l34k0vtgc1qul36ttl7t8q5.apps.googleusercontent.com",
});

Vue.GoogleAuth.then((auth2) => {
  console.log(auth2.isSignedIn.get());
  console.log(auth2.currentUser.get());
});

Vue.config.productionTip = false;

new Vue({
  router,
  store,
  i18n,
  render: (h) => h(App),
}).$mount("#app");
