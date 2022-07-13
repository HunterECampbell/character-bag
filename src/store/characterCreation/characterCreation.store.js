function initialState() {
  return {
    selectedAbilities: {},
    selectedClass: {},
    selectedDescription: {},
    selectedRace: {},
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
      console.log('here', state.selectedDescription);
    },
    setSelectedRace(state, payload) {
      state.selectedRace = payload;
    },
  },
};

export default characterCreation;
