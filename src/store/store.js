import Vue from 'vue';
import Vuex from 'vuex';

import characterCreation from '@/store/characterCreation/characterCreation.store';
import characters from '@/store/characters/characters.store';
import general from '@/store/general/general.store';
import spells from '@/store/spells/spells.store';
import users from '@/store/users/users.store';

Vue.use(Vuex);

/* eslint-disable no-new */
const store = new Vuex.Store({
  modules: {
    characterCreation,
    characters,
    general,
    spells,
    users,
  },
});

export default store;
