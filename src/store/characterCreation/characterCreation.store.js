function initialState() {
  return {
    selectedAbilities: {
      charisma: '',
      constitution: '',
      dexterity: '',
      intelligence: '',
      strength: '',
      wisdom: '',
    },
    selectedClass: {},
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
