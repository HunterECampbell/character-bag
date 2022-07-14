function initialState() {
  return {
    selectedAbilities: {},
    selectedClass: {},
    selectedDescription: {},
    selectedRace: {},
    startingGold: 0,
  };
}

const characterCreation = {
  namespaced: true,
  state: initialState,

  getters: {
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
    },
    setSelectedClass(state, payload) {
      state.selectedClass = payload;
    },
    setSelectedDescription(state, payload) {
      state.selectedDescription = payload;
    },
    setSelectedRace(state, payload) {
      state.selectedRace = payload;
    },
    setStartingGold(state, value) {
      state.startingGold = value;
      console.log('store', state.startingGold);
    },
  },
};

export default characterCreation;
