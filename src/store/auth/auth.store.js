function initialState() {
  return {
    email: "",
    username: "",
  };
}

const auth = {
  namespaced: true,
  state: initialState,

  mutations: {
    setEmail(state, value) {
      state.email = value;
    },
    setUsername(state, value) {
      state.username = value;
    },
  },
};

export default auth;
