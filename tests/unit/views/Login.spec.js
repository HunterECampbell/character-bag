import { shallowMount, createLocalVue } from "@vue/test-utils";
import Vuex from "vuex";

import Login from "@/views/Login.vue";

const localVue = createLocalVue();
localVue.use(Vuex);

describe("Login Page", () => {
  let wrapper;
  let store;
  let state;
  let getters;
  let mutations;

  beforeEach(() => {
    state = {
      isLoading: false,
    };

    getters = {
      isLoading: () => {
        return state.isLoading;
      },
    };

    mutations = {
      setUserData: jest.fn(),
      showAlertError: jest.fn(),
    };

    store = new Vuex.Store({
      modules: {
        general: {
          namespaced: true,
          state,
          getters,
          mutations,
        },
        users: {
          namespaced: true,
          mutations,
        },
      },
    });

    wrapper = shallowMount(Login, {
      mocks: {
        $t: (msg) => msg,
      },
      localVue,
      store,
      stubs: ["mdicon", "BagLoginIcon"],
    });
  });

  it("Snapshot - Login Page", () => {
    expect(wrapper).toMatchSnapshot();
  });
});
