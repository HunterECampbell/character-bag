import { shallowMount, createLocalVue } from '@vue/test-utils';
import VueRouter from 'vue-router';
import Vuex from 'vuex';
import { cloneDeep } from 'lodash';

import CharacterBagHeader from '@/components/characterBag/CharacterBagHeader.vue';
import characters from '@/store/characters/characters.store';

import CharacterCreation from '@/views/CharacterCreation.vue';

const localVue = createLocalVue();
localVue.use(VueRouter);
localVue.use(Vuex);

const router = new VueRouter({
  routes: [
    {
      path: '/CharacterCreation',
      name: 'CharacterCreation',
      component: CharacterCreation,
    },
  ],
});

describe('Character Bag Header Component', () => {
  let wrapper;
  let store;
  let state;

  beforeEach(() => {
    state = {
      characters: [],
      dragging: false,
    };

    // Get real store methods, but mock the state
    let characters_store = cloneDeep(characters);
    characters_store.state = state;

    store = new Vuex.Store({
      modules: {
        characters: characters_store,
      },
    });

    wrapper = shallowMount(CharacterBagHeader, {
      mocks: {
        $t: (msg) => msg,
      },
      localVue,
      router,
      store,
      propsData: {},
      stubs: ['BagAddCharacterIcon', 'DragAndDropIcon'],
    });
  });

  it('Snapshot - Character Bag Header', () => {
    expect(wrapper).toMatchSnapshot();
  });

  it('Snapshot - Dragging', async () => {
    state.dragging = true;
    state.characters.push({
      id: 'leonin',
      name: 'Ragnar the Wise',
      color: 'jasper',
      class: 'Barbarian',
      race: 'Leonin',
      icon: 'LeoninIcon',
    });
    state.characters.push({
      id: 'leonin',
      name: 'Ragnar the Wise',
      color: 'jasper',
      class: 'Barbarian',
      race: 'Leonin',
      icon: 'LeoninIcon',
    });
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it('Add Button - Navigates to Character Creation', async () => {
    wrapper.find('#add-character-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(router.history.current.name).toBe('CharacterCreation');
  });

  it('Dragging - Toggles Dragging', async () => {
    state.characters.push({
      id: 'leonin',
      name: 'Ragnar the Wise',
      color: 'jasper',
      class: 'Barbarian',
      race: 'Leonin',
      icon: 'LeoninIcon',
    });
    state.characters.push({
      id: 'leonin',
      name: 'Ragnar the Wise',
      color: 'jasper',
      class: 'Barbarian',
      race: 'Leonin',
      icon: 'LeoninIcon',
    });
    await wrapper.vm.$nextTick();

    expect(state.dragging).toBe(false);

    wrapper.find('#drag-and-drop-button').trigger('click');
    await wrapper.vm.$nextTick();
    expect(state.dragging).toBe(true);

    wrapper.find('#drag-and-drop-button').trigger('click');
    await wrapper.vm.$nextTick();
    expect(state.dragging).toBe(false);
  });
});
