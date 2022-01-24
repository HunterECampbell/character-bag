function initialState() {
  return {
    characters: [
      {
        uuid: "1",
        name: "Ragnar the Wise",
        color: "jasper",
        class: "Barbarian",
        race: "Leonine",
      },
      {
        uuid: "2",
        name: "Ragnar the Wise II",
        color: "onyx",
        class: "Barbarian",
        race: "Lizardfolk",
      },
      {
        uuid: "3",
        name: "Ragnar the Wise III",
        color: "brick",
        class: "Barbarian",
        race: "Minotaur",
      },
      {
        uuid: "4",
        name: "Ragnar the Wise IV",
        color: "jasper",
        class: "Barbarian",
        race: "Orc",
      },
      {
        uuid: "5",
        name: "Ragnar the Wise V",
        color: "onyx",
        class: "Barbarian",
        race: "Owlfolk",
      },
      {
        uuid: "6",
        name: "Ragnar the Wise VI",
        color: "brick",
        class: "Barbarian",
        race: "Rabbitfolk",
      },
      {
        uuid: "7",
        name: "Ragnar the Wise VII",
        color: "jasper",
        class: "Barbarian",
        race: "Satyr",
      },
      {
        uuid: "8",
        name: "Ragnar the Wise VIII",
        color: "onyx",
        class: "Barbarian",
        race: "Tiefling",
      },
      {
        uuid: "9",
        name: "Ragnar the Wise IX",
        color: "brick",
        class: "Barbarian",
        race: "Triton",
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
