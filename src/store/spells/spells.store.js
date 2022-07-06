function initialState() {
  return {
    learnedSpells: {
      cantrips: [],
      level1: [],
      level2: [],
      level3: [],
      level4: [],
      level5: [],
      level6: [],
      level7: [],
      level8: [],
      level9: [],
    },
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
    forgetSpell(state, args) {
      state.learnedSpells[args.level].splice(
        state.learnedSpells[args.level].indexOf(args.payload),
        1,
      );
    },
    learnSpell(state, args) {
      state.learnedSpells[args.level].push(args.payload);
    },
  },
};

export default auth;
