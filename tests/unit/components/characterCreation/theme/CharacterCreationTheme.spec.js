import { shallowMount, createLocalVue } from '@vue/test-utils';

import CharacterCreationTheme from '@/components/characterCreation/CharacterCreationTheme.vue';

const localVue = createLocalVue();

describe('Character Creation Theme Component', () => {
  let wrapper;

  beforeEach(async () => {
    wrapper = shallowMount(CharacterCreationTheme, {
      mocks: {
        $t: (msg) => msg,
      },
      localVue,
      stubs: [],
    });
  });

  it('Snapshot - Default', () => {
    expect(wrapper).toMatchSnapshot();
  });
});
