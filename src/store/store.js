import Vue from "vue";
import Vuex from "vuex";

import auth from "@/store/auth/auth.store";
import general from "@/store/general/general.store";

Vue.use(Vuex);

/* eslint-disable no-new */
const store = new Vuex.Store({
  modules: {
    auth,
    general,
  },
});

export default store;
