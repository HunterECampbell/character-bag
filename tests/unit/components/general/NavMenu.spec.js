import { shallowMount, createLocalVue } from '@vue/test-utils';
import VueRouter from 'vue-router';
import Vuex from 'vuex';

import NavMenu from '@/components/general/NavMenu.vue';

import Armor from '@/views/Armor.vue';
import CharacterBag from '@/views/CharacterBag.vue';
import DefeatedCreatures from '@/views/DefeatedCreatures.vue';
import FeaturesAndTraits from '@/views/FeaturesAndTraits.vue';
import Inventory from '@/views/Inventory.vue';
import Journal from '@/views/Journal.vue';
import Notes from '@/views/Notes.vue';
import Settings from '@/views/Settings.vue';
import SpellLibrary from '@/views/SpellLibrary.vue';
import Spells from '@/views/Spells.vue';
import Stats from '@/views/Stats.vue';
import Treasure from '@/views/Treasure.vue';
import Weapons from '@/views/Weapons.vue';

const localVue = createLocalVue();
localVue.use(VueRouter);
localVue.use(Vuex);

const router = new VueRouter({
  routes: [
    {
      path: '/Armor',
      name: 'Armor',
      component: Armor,
    },
    {
      path: '/CharacterBag',
      name: 'CharacterBag',
      component: CharacterBag,
    },
    {
      path: '/DefeatedCreatures',
      name: 'DefeatedCreatures',
      component: DefeatedCreatures,
    },
    {
      path: '/FeaturesAndTraits',
      name: 'FeaturesAndTraits',
      component: FeaturesAndTraits,
    },
    {
      path: '/Inventory',
      name: 'Inventory',
      component: Inventory,
    },
    {
      path: '/Journal',
      name: 'Journal',
      component: Journal,
    },
    {
      path: '/Notes',
      name: 'Notes',
      component: Notes,
    },
    {
      path: '/Settings',
      name: 'Settings',
      component: Settings,
    },
    {
      path: '/SpellLibrary',
      name: 'SpellLibrary',
      component: SpellLibrary,
    },
    {
      path: '/Spells',
      name: 'Spells',
      component: Spells,
    },
    {
      path: '/Stats',
      name: 'Stats',
      component: Stats,
    },
    {
      path: '/Treasure',
      name: 'Treasure',
      component: Treasure,
    },
    {
      path: '/Weapons',
      name: 'Weapons',
      component: Weapons,
    },
  ],
});

describe('Nav Menu Component', () => {
  let wrapper;
  let store;
  let getters;

  beforeEach(() => {
    getters = {
      isSignedIn: () => {
        return true;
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

    wrapper = shallowMount(NavMenu, {
      mocks: {
        $t: (msg) => msg,
      },
      localVue,
      router,
      store,
      stubs: [
        'ArmorIcon',
        'BagLogoIcon',
        'DefeatedCreaturesIcon',
        'FeaturesAndTraitsIcon',
        'InventoryIcon',
        'JournalIcon',
        'mdicon',
        'NotesIcon',
        'SpellLibraryIcon',
        'SpellsIcon',
        'StatsIcon',
        'TreasureIcon',
        'WeaponsIcon',
      ],
    });
  });

  it('Snapshot - Nav Menu Component', () => {
    expect(wrapper).toMatchSnapshot();
  });

  it('Navigation - Navigates to the Armor Page', async () => {
    expect(router.history.current.name).not.toBe('Armor');
    wrapper.find('#armor-button').trigger('click');
    await wrapper.vm.$nextTick();
    expect(router.history.current.name).toBe('Armor');
  });

  it('Navigation - Navigates to the Character Bag Page', async () => {
    expect(router.history.current.name).not.toBe('CharacterBag');
    wrapper.find('#character-bag-button').trigger('click');
    await wrapper.vm.$nextTick();
    expect(router.history.current.name).toBe('CharacterBag');
  });

  it('Navigation - Navigates to the Defeated Creatures Page', async () => {
    expect(router.history.current.name).not.toBe('DefeatedCreatures');
    wrapper.find('#defeated-creatures-button').trigger('click');
    await wrapper.vm.$nextTick();
    expect(router.history.current.name).toBe('DefeatedCreatures');
  });

  it('Navigation - Navigates to the Features & Traits Page', async () => {
    expect(router.history.current.name).not.toBe('FeaturesAndTraits');
    wrapper.find('#features-and-traits-button').trigger('click');
    await wrapper.vm.$nextTick();
    expect(router.history.current.name).toBe('FeaturesAndTraits');
  });

  it('Navigation - Navigates to the Inventory Page', async () => {
    expect(router.history.current.name).not.toBe('Inventory');
    wrapper.find('#inventory-button').trigger('click');
    await wrapper.vm.$nextTick();
    expect(router.history.current.name).toBe('Inventory');
  });

  it('Navigation - Navigates to the Journal Page', async () => {
    expect(router.history.current.name).not.toBe('Journal');
    wrapper.find('#journal-button').trigger('click');
    await wrapper.vm.$nextTick();
    expect(router.history.current.name).toBe('Journal');
  });

  it('Navigation - Navigates to the Notes Page', async () => {
    expect(router.history.current.name).not.toBe('Notes');
    wrapper.find('#notes-button').trigger('click');
    await wrapper.vm.$nextTick();
    expect(router.history.current.name).toBe('Notes');
  });

  it('Navigation - Navigates to the Settings Page', async () => {
    expect(router.history.current.name).not.toBe('Settings');
    wrapper.find('#settings-button').trigger('click');
    await wrapper.vm.$nextTick();
    expect(router.history.current.name).toBe('Settings');
  });

  it('Navigation - Navigates to the Spell Library Page', async () => {
    expect(router.history.current.name).not.toBe('SpellLibrary');
    wrapper.find('#spell-library-button').trigger('click');
    await wrapper.vm.$nextTick();
    expect(router.history.current.name).toBe('SpellLibrary');
  });

  it('Navigation - Navigates to the Spells Page', async () => {
    expect(router.history.current.name).not.toBe('Spells');
    wrapper.find('#spells-button').trigger('click');
    await wrapper.vm.$nextTick();
    expect(router.history.current.name).toBe('Spells');
  });

  it('Navigation - Navigates to the Stats Page', async () => {
    expect(router.history.current.name).not.toBe('Stats');
    wrapper.find('#stats-button').trigger('click');
    await wrapper.vm.$nextTick();
    expect(router.history.current.name).toBe('Stats');
  });

  it('Navigation - Navigates to the Treasure Page', async () => {
    expect(router.history.current.name).not.toBe('Treasure');
    wrapper.find('#treasure-button').trigger('click');
    await wrapper.vm.$nextTick();
    expect(router.history.current.name).toBe('Treasure');
  });

  it('Navigation - Navigates to the Weapons Page', async () => {
    expect(router.history.current.name).not.toBe('Weapons');
    wrapper.find('#weapons-button').trigger('click');
    await wrapper.vm.$nextTick();
    expect(router.history.current.name).toBe('Weapons');
  });
});
