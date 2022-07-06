import usersApi from '@/store/users/users.api';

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
      return Object.entries(state.userData).length > 0;
    },
    username(state) {
      return state.userData.username;
    },
  },

  mutations: {
    setUserData(state, payload) {
      state.userData = payload;
    },
  },

  actions: {
    async submitUser(ctx, payload) {
      try {
        const response = await usersApi.submitUser(payload);
        return response.uuid;
      } catch (err) {
        console.error('Error Submitting User.', err);
      }
    },
  },
};

export default auth;
