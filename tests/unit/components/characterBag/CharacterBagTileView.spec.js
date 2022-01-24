import { shallowMount, createLocalVue } from "@vue/test-utils";
import Vuex from "vuex";

import CharacterBagTileView from "@/components/characterBag/CharacterBagTileView.vue";

const localVue = createLocalVue();
localVue.use(Vuex);

describe("Character Bag Tile View Component", () => {
  let wrapper;
  let store;
  let state;
  let getters;
  let mutations;

  beforeEach(() => {
    state = {
      characters: [
        {
          uuid: "1",
          name: "Ragnar the Wise",
          color: "jasper",
          class: "Barbarian",
          race: "Aarakocra",
        },
        {
          uuid: "2",
          name: "Pickle Dragoo",
          color: "ruby",
          class: "Sorcerer",
          race: "Dragonborn",
        },
        {
          uuid: "3",
          name: "Pickle Dragoo",
          color: "amber",
          class: "Sorcerer",
          race: "Dwarf",
        },
      ],
      dragging: false,
    };

    getters = {
      characters: () => {
        return state.characters;
      },
      dragging: () => {
        return state.dragging;
      },
    };

    mutations = {
      setElementBackgroundColor: jest.fn(),
    };

    store = new Vuex.Store({
      modules: {
        characters: {
          namespaced: true,
          state,
          getters,
          mutations,
        },
        general: {
          namespaced: true,
          mutations,
        },
      },
    });

    wrapper = shallowMount(CharacterBagTileView, {
      mocks: {
        $t: (msg) => msg,
      },
      localVue,
      store,
      stubs: ["Aarakocra", "Dragonborn", "Dwarf"],
    });
  });

  it("Snapshot - Character Bag Tile View", () => {
    expect(wrapper).toMatchSnapshot();
  });

  it("Characters - Displays all 3", () => {
    expect(wrapper.findAll(".character-card").length).toBe(
      wrapper.vm.characters.length
    );
  });

  // TODO: Open Character Tests
});
