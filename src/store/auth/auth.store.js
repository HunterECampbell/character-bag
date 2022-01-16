// import authApi from "@/store/auth/auth.api";

function initialState() {
  return {
    userData: {},
  };
}

const auth = {
  namespaced: true,
  state: initialState,

  mutations: {
    setUserData(state, payload) {
      state.userData = payload;
    },
  },
};

export default auth;
