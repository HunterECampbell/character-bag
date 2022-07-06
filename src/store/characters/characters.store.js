function initialState() {
  return {
    characters: [
      {
        id: 'leonin',
        name: 'Ragnar the Wise',
        color: 'jasper',
        class: 'Barbarian',
        race: 'Leonin',
        icon: 'LeoninIcon',
      },
      {
        id: 'lizardfolk',
        name: 'Ragnar the Wise II',
        color: 'onyx',
        class: 'Barbarian',
        race: 'Lizardfolk',
        icon: 'LizardfolkIcon',
      },
    ],
    dragging: false,
  };
}

const characters = {
  namespaced: true,
  state: initialState,

  getters: {
    characters(state) {
      return state.characters;
    },
    dragging(state) {
      return state.dragging;
    },
  },

  mutations: {
    setCharacters(state, payload) {
      state.characters = payload;
    },
    setDragging(state, value) {
      state.dragging = value;
    },
  },
};

export default characters;
