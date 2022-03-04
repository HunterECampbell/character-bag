function initialState() {
  return {
    learnedSpells: [],
  };
}

const auth = {
  namespaced: true,
  state: initialState,

  getters: {
    learnedSpells(state) {
      return state.learnedSpells;
    },
  },

  mutations: {
    forgetSpell(state, payload) {
      state.learnedSpells.splice(state.learnedSpells.indexOf(payload), 1);
    },
    learnSpell(state, payload) {
      state.learnedSpells.push(payload);
    },
  },
};

export default auth;
