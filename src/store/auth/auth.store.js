// import authApi from "@/store/auth/auth.api";
// import router from "@/router/router";

function initialState() {
  return {
    loggedIn: false,
    userData: {},
  };
}

const auth = {
  namespaced: true,
  state: initialState,

  mutations: {
    setLoggedIn(state, value) {
      state.loggedIn = value;
    },
    setUserData(state, payload) {
      state.userData = payload;
    },
  },

  actions: {
    // async checkIsAuthenticated({ commit }) {
    //   const response = await authApi.checkToken();
    //   if (response >= 200) {
    //     commit("setLoggedIn", true);
    //   } else {
    //     commit("setLoggedIn", false);
    //     if (router.history.current.name !== "Login")
    //       router.push({ name: "Login" });
    //   }
    // },
  },
};

export default auth;
