import Vue from "vue";
import App from "./App.vue";
import router from "./router/router";
import store from "./store/store";
import i18n from "./i18n";
import mdiVue from "mdi-vue/v2";
import * as mdijs from "@mdi/js";

Vue.use(mdiVue, {
  icons: mdijs,
});

Vue.config.productionTip = false;

new Vue({
  router,
  store,
  i18n,
  render: (h) => h(App),
}).$mount("#app");
