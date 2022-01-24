function initialState() {
  return {
    characters: [
      {
        uuid: "1",
        name: "Ragnar the Wise",
        color: "jasper",
        class: "Barbarian",
        race: "Goliath",
      },
    ],
  };
}

const characters = {
  namespaced: true,
  state: initialState,

  getters: {
    characters(state) {
      return state.characters;
    },
  },
};

export default characters;
