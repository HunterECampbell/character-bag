import { shallowMount, createLocalVue } from "@vue/test-utils";
import Vuex from "vuex";
import { cloneDeep } from "lodash";

import Level9Spells from "@/components/spellLibrary/Level9Spells.vue";
import level9JSON from "@/dataJSON/spellsJSON/level9JSON";
import spells from "@/store/spells/spells.store";

const localVue = createLocalVue();
localVue.use(Vuex);

describe("Spell Library - Level 9 Spells Component", () => {
  let wrapper;
  let store;
  let state;

  beforeEach(() => {
    state = {
      learnedSpells: {
        level9: [],
      },
      spellSlots: {
        level9: {
          total: 0,
        },
      },
    };

    // Get real store methods, but mock the state
    let spells_store = cloneDeep(spells);
    spells_store.state = state;

    store = new Vuex.Store({
      modules: {
        spells: spells_store,
      },
    });

    wrapper = shallowMount(Level9Spells, {
      mocks: {
        $t: (msg) => msg,
      },
      localVue,
      store,
      stubs: ["mdicon"],
    });
  });

  it("Snapshot - Default", () => {
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Show Spell Data", async () => {
    wrapper.find("#astral-projection-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Learn Spell", async () => {
    wrapper.find("#astral-projection-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.find("#learn-level-9-button").exists()).toBeTruthy();
    expect(wrapper.find("#unlearn-level-9-button").exists()).toBeFalsy();

    wrapper.find("#learn-level-9-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(state.learnedSpells.level9).toEqual([level9JSON[0]]);
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Unlearn Spell", async () => {
    wrapper.find("#astral-projection-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.find("#learn-level-9-button").exists()).toBeTruthy();
    expect(wrapper.find("#unlearn-level-9-button").exists()).toBeFalsy();

    wrapper.find("#learn-level-9-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(state.learnedSpells.level9).toEqual([level9JSON[0]]);

    wrapper.find("#astral-projection-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.find("#learn-level-9-button").exists()).toBeFalsy();
    expect(wrapper.find("#unlearn-level-9-button").exists()).toBeTruthy();

    wrapper.find("#unlearn-level-9-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(state.learnedSpells.level9).toEqual([]);
    expect(wrapper).toMatchSnapshot();
  });

  it("Spell Data Modal - Closes", async () => {
    expect(wrapper.find("#spell-data-modal").exists()).toBeFalsy();

    wrapper.find("#astral-projection-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.find("#spell-data-modal").exists()).toBeTruthy();

    wrapper.find(".close-modal-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.find("#spell-data-modal").exists()).toBeFalsy();
  });

  it("Spell Slots - Displays Total Available Slots", async () => {
    expect(state.spellSlots.level9.total).toBe(0);
    expect(wrapper.find("#library-level-9-slots").text()).toBe(
      "0 general_labels.spell_slots"
    );

    state.spellSlots.level9.total = 1;
    await wrapper.vm.$nextTick();

    expect(state.spellSlots.level9.total).toBe(1);
    expect(wrapper.find("#library-level-9-slots").text()).toBe(
      "1 general_labels.spell_slots"
    );
  });
});
