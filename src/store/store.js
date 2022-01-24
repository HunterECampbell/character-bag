import Vue from "vue";
import Vuex from "vuex";

import characters from "@/store/characters/characters.store";
import general from "@/store/general/general.store";
import users from "@/store/users/users.store";

Vue.use(Vuex);

/* eslint-disable no-new */
const store = new Vuex.Store({
  modules: {
    characters,
    general,
    users,
  },
});

export default store;
