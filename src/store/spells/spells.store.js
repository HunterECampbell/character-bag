function initialState() {
  return {
    learnedSpells: [],
    spellSlots: {
      level1: {
        used: 0,
        total: 0,
      },
      level2: {
        used: 0,
        total: 0,
      },
      level3: {
        used: 0,
        total: 0,
      },
      level4: {
        used: 0,
        total: 0,
      },
      level5: {
        used: 0,
        total: 0,
      },
      level6: {
        used: 0,
        total: 0,
      },
      level7: {
        used: 0,
        total: 0,
      },
      level8: {
        used: 0,
        total: 0,
      },
      level9: {
        used: 0,
        total: 0,
      },
    },
  };
}

const auth = {
  namespaced: true,
  state: initialState,

  getters: {
    learnedSpells(state) {
      return state.learnedSpells;
    },
    spellSlots(state) {
      return state.spellSlots;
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
