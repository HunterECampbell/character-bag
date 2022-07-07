import { shallowMount, createLocalVue } from '@vue/test-utils';
import Vuex from 'vuex';
import { cloneDeep } from 'lodash';

import Cantrips from '@/components/spellLibrary/Cantrips.vue';
import cantripsJSON from '@/dataJSON/spellsJSON/cantripsJSON';
import spells from '@/store/spells/spells.store';

const localVue = createLocalVue();
localVue.use(Vuex);

describe('Spell Library - Cantrips Component', () => {
  let wrapper;
  let store;
  let state;

  beforeEach(() => {
    state = {
      learnedSpells: {
        cantrips: [],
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

    wrapper = shallowMount(Cantrips, {
      mocks: {
        $t: (msg) => msg,
      },
      localVue,
      store,
      stubs: ['mdicon'],
    });
  });

  it('Snapshot - Default', () => {
    expect(wrapper).toMatchSnapshot();
  });

  it('Snapshot - Show Spell Data', async () => {
    wrapper.find('#acid-splash-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it('Snapshot - Learn Spell', async () => {
    wrapper.find('#acid-splash-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.find('#learn-cantrip-button').exists()).toBeTruthy();
    expect(wrapper.find('#unlearn-cantrip-button').exists()).toBeFalsy();

    wrapper.find('#learn-cantrip-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(state.learnedSpells.cantrips).toEqual([cantripsJSON[0]]);
    expect(wrapper).toMatchSnapshot();
  });

  it('Snapshot - Unlearn Spell', async () => {
    wrapper.find('#acid-splash-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.find('#learn-cantrip-button').exists()).toBeTruthy();
    expect(wrapper.find('#unlearn-cantrip-button').exists()).toBeFalsy();

    wrapper.find('#learn-cantrip-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(state.learnedSpells.cantrips).toEqual([cantripsJSON[0]]);

    wrapper.find('#acid-splash-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.find('#learn-cantrip-button').exists()).toBeFalsy();
    expect(wrapper.find('#unlearn-cantrip-button').exists()).toBeTruthy();

    wrapper.find('#unlearn-cantrip-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(state.learnedSpells.cantrips).toEqual([]);
    expect(wrapper).toMatchSnapshot();
  });

  it('Spell Data Modal - Closes', async () => {
    expect(wrapper.find('#spell-data-modal').exists()).toBeFalsy();

    wrapper.find('#acid-splash-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.find('#spell-data-modal').exists()).toBeTruthy();

    wrapper.find('.close-modal-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.find('#spell-data-modal').exists()).toBeFalsy();
  });
});
