import { shallowMount, createLocalVue } from "@vue/test-utils";
import Vuex from "vuex";

import CharacterBagEmpty from "@/components/characterBag/CharacterBagEmpty.vue";

const localVue = createLocalVue();
localVue.use(Vuex);

describe("Character Bag Empty Component", () => {
  let wrapper;
  let store;
  let getters;

  beforeEach(() => {
    getters = {
      username: () => {
        return "User";
      },
    };

    store = new Vuex.Store({
      modules: {
        users: {
          namespaced: true,
          getters,
        },
      },
    });

    wrapper = shallowMount(CharacterBagEmpty, {
      mocks: {
        $t: (msg) => msg,
      },
      localVue,
      store,
      propsData: {},
      stubs: [],
    });
  });

  it("Snapshot - Character Bag Empty", () => {
    expect(wrapper).toMatchSnapshot();
  });

  it("Header - Includes Username", () => {
    expect(
      wrapper.find("#empty-header-welcome").text().includes(getters.username())
    ).toBe(true);
  });
});
