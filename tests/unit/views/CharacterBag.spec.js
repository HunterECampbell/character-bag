import { shallowMount, createLocalVue } from "@vue/test-utils";
import Vuex from "vuex";

import CharacterBag from "@/views/CharacterBag.vue";

const localVue = createLocalVue();
localVue.use(Vuex);

describe("Character Bag View", () => {
  let wrapper;
  let store;
  let state;
  let getters;

  beforeEach(() => {
    state = {
      characters: [],
    };

    getters = {
      characters: () => {
        return state.characters;
      },
    };

    store = new Vuex.Store({
      modules: {
        characters: {
          namespaced: true,
          state,
          getters,
        },
      },
    });

    wrapper = shallowMount(CharacterBag, {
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

  it("Snapshot - Character Bag With Characters", async () => {
    state.characters.push({
      uuid: "1",
      name: "Ragnar the Wise",
      color: "jasper",
      class: "Barbarian",
      race: "Goliath",
    });
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });
});
