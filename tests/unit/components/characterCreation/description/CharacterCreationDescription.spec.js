import { shallowMount, createLocalVue } from '@vue/test-utils';
import { cloneDeep } from 'lodash';
import Vuex from 'vuex';

import CharacterCreationDescription from '@/components/characterCreation/CharacterCreationDescription.vue';
import characterCreation from '@/store/characterCreation/characterCreation.store';

const localVue = createLocalVue();
localVue.use(Vuex);

describe('Character Creation Description Component', () => {
  let wrapper;
  let store;
  let state;

  beforeEach(async () => {
    state = {
      selectedDescription: {},
    };

    // Get real store methods, but mock the state
    let characterCreation_store = cloneDeep(characterCreation);
    characterCreation_store.state = state;

    store = new Vuex.Store({
      modules: {
        characterCreation: characterCreation_store,
      },
    });

    wrapper = shallowMount(CharacterCreationDescription, {
      mocks: {
        $t: (msg) => msg,
      },
      localVue,
      store,
      stubs: [
        'LawfulGood',
        'LawfulNeutral',
        'LawfulEvil',
        'NeutralGood',
        'Neutral',
        'NeutralEvil',
        'ChaoticGood',
        'ChaoticNeutral',
        'ChaoticEvil',
      ],
    });
  });

  it('Snapshot - Default', () => {
    expect(wrapper).toMatchSnapshot();
  });
});
