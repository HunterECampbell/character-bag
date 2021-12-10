import Vue from "vue";
import Vuex from "vuex";
import createPersistedState from "vuex-persistedstate";

import general from "@/store/general/general.store";

Vue.use(Vuex);

/* eslint-disable no-new */
const store = new Vuex.Store({
  plugins: [createPersistedState()],
  modules: {
    general,
  },
});

export default store;
