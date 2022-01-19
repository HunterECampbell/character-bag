import { shallowMount, createLocalVue } from "@vue/test-utils";
import VueRouter from "vue-router";
import Vuex from "vuex";

import Header from "@/components/general/Header.vue";

import Login from "@/views/Login.vue";
import CharacterBag from "@/views/CharacterBag.vue";

const localVue = createLocalVue();
localVue.use(VueRouter);
localVue.use(Vuex);

const router = new VueRouter({
  routes: [
    {
      path: "/",
      name: "Login",
      component: Login,
    },
    {
      path: "/CharacterBag",
      name: "CharacterBag",
      component: CharacterBag,
    },
  ],
});

describe("Header Component", () => {
  let wrapper;
  let store;
  let getters;
  let mutations;

  beforeEach(() => {
    getters = {
      isSignedIn: () => {
        return true;
      },
    };

    mutations = {
      setUserData: jest.fn(),
      setBackgroundColor: jest.fn(),
    };

    store = new Vuex.Store({
      modules: {
        general: {
          namespaced: true,
          mutations,
        },
        users: {
          namespaced: true,
          getters,
          mutations,
        },
      },
    });

    wrapper = shallowMount(Header, {
      mocks: {
        $t: (msg) => msg,
      },
      localVue,
      router,
      store,
      stubs: ["BagLogoIcon"],
    });
  });

  it("Snapshot - Header on Login Page", () => {
    expect(wrapper).toMatchSnapshot();
  });
});
