import { shallowMount, createLocalVue } from "@vue/test-utils";
import VueRouter from "vue-router";
import Vuex from "vuex";

import Header from "@/components/general/Header.vue";

import Login from "@/views/Login.vue";
import Armor from "@/views/Armor.vue";
import CharacterBag from "@/views/CharacterBag.vue";
import CharacterCreation from "@/views/CharacterCreation.vue";
import DefeatedCreatures from "@/views/DefeatedCreatures.vue";
import FeaturesAndTraits from "@/views/FeaturesAndTraits.vue";
import Inventory from "@/views/Inventory.vue";
import Journal from "@/views/Journal.vue";
import Notes from "@/views/Notes.vue";
import Settings from "@/views/Settings.vue";
import SpellLibrary from "@/views/SpellLibrary.vue";
import Spells from "@/views/Spells.vue";
import Stats from "@/views/Stats.vue";
import Treasure from "@/views/Treasure.vue";
import Weapons from "@/views/Weapons.vue";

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
      path: "/Armor",
      name: "Armor",
      component: Armor,
    },
    {
      path: "/CharacterBag",
      name: "CharacterBag",
      component: CharacterBag,
    },
    {
      path: "/CharacterCreation",
      name: "CharacterCreation",
      component: CharacterCreation,
    },
    {
      path: "/DefeatedCreatures",
      name: "DefeatedCreatures",
      component: DefeatedCreatures,
    },
    {
      path: "/FeaturesAndTraits",
      name: "FeaturesAndTraits",
      component: FeaturesAndTraits,
    },
    {
      path: "/Inventory",
      name: "Inventory",
      component: Inventory,
    },
    {
      path: "/Journal",
      name: "Journal",
      component: Journal,
    },
    {
      path: "/Notes",
      name: "Notes",
      component: Notes,
    },
    {
      path: "/Settings",
      name: "Settings",
      component: Settings,
    },
    {
      path: "/SpellLibrary",
      name: "SpellLibrary",
      component: SpellLibrary,
    },
    {
      path: "/Spells",
      name: "Spells",
      component: Spells,
    },
    {
      path: "/Stats",
      name: "Stats",
      component: Stats,
    },
    {
      path: "/Treasure",
      name: "Treasure",
      component: Treasure,
    },
    {
      path: "/Weapons",
      name: "Weapons",
      component: Weapons,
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
      stubs: ["BagLogoIcon", "mdicon"],
    });
  });

  it("Snapshot - Header on Login Page", () => {
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Armor Page", async () => {
    await router.push({ name: "Armor" });
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Character Bag Page", async () => {
    await router.push({ name: "CharacterBag" });
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Character Creation Page", async () => {
    await router.push({ name: "CharacterCreation" });
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Defeated Creatures Page", async () => {
    await router.push({ name: "DefeatedCreatures" });
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Features & Traits Page", async () => {
    await router.push({ name: "FeaturesAndTraits" });
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Inventory Page", async () => {
    await router.push({ name: "Inventory" });
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Journal Page", async () => {
    await router.push({ name: "Journal" });
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Notes Page", async () => {
    await router.push({ name: "Notes" });
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Settings Page", async () => {
    await router.push({ name: "Settings" });
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Spell Library Page", async () => {
    await router.push({ name: "SpellLibrary" });
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Spells Page", async () => {
    await router.push({ name: "Spells" });
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Stats Page", async () => {
    await router.push({ name: "Stats" });
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Treasure Page", async () => {
    await router.push({ name: "Treasure" });
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Weapons Page", async () => {
    await router.push({ name: "Weapons" });
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Nav Button - Toggles Nav Menu", async () => {
    expect(wrapper.vm.showNavMenu).toBe(false);

    wrapper.find("#nav-menu-button").trigger("click");
    await wrapper.vm.$nextTick();
    expect(wrapper.find("#nav-menu-modal").exists()).toBe(true);
    expect(wrapper.vm.showNavMenu).toBe(true);

    wrapper.find("#nav-menu-button").trigger("click");
    await wrapper.vm.$nextTick();
    expect(wrapper.find("#nav-menu-modal").exists()).toBe(false);
    expect(wrapper.vm.showNavMenu).toBe(false);
  });

  it("Home Button - Navigates to Character Bag Page", async () => {
    await router.push({ name: "Stats" });
    await wrapper.vm.$nextTick();
    expect(router.history.current.name).toBe("Stats");

    wrapper.find("#header-logo-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(router.history.current.name).toBe("CharacterBag");
  });
});
