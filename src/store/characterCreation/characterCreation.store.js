function initialState() {
  return {
    selectedAbilities: {},
    selectedClass: {},
    selectedDescriptions: {},
    selectedRace: {},
  };
}

const characterCreation = {
  namespaced: true,
  state: initialState,

  getters: {
    selectedAbilities(state) {
      return state.selectedAbilities;
    },
    selectedClass(state) {
      return state.selectedClass;
    },
    selectedRace(state) {
      return state.selectedRace;
    },
  },

  mutations: {
    setSelectedAbilities(state, payload) {
      state.selectedAbilities = payload;
      console.log('ab', state.selectedAbilities);
    },
    setSelectedClass(state, payload) {
      state.selectedClass = payload;
    },
    setSelectedRace(state, payload) {
      state.selectedRace = payload;
    },
  },
};

export default characterCreation;
