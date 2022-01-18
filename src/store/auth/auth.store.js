// import authApi from "@/store/auth/auth.api";

function initialState() {
  return {
    userData: {},
  };
}

const auth = {
  namespaced: true,
  state: initialState,

  getters: {
    isSignedIn(state) {
      return state.userData.isSignedIn;
    },
  },

  mutations: {
    setUserData(state, payload) {
      state.userData = payload;
    },
  },
};

export default auth;
