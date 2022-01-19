import Vue from "vue";
import Vuex from "vuex";

import general from "@/store/general/general.store";
import users from "@/store/users/users.store";

Vue.use(Vuex);

/* eslint-disable no-new */
const store = new Vuex.Store({
  modules: {
    general,
    users,
  },
});

export default store;
