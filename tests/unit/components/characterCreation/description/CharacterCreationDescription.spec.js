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
        'LawfulGoodIcon',
        'LawfulNeutralIcon',
        'LawfulEvilIcon',
        'NeutralGoodIcon',
        'NeutralIcon',
        'NeutralEvilIcon',
        'ChaoticGoodIcon',
        'ChaoticNeutralIcon',
        'ChaoticEvilIcon',
      ],
    });
  });

  it('Snapshot - Default', () => {
    expect(wrapper).toMatchSnapshot();
  });

  it('Adds to Store - Name', async () => {
    const name = 'Test';
    expect(state.selectedDescription).toEqual({});

    const input = wrapper.find('#description-character-name');
    input.element.value = name;
    input.trigger('input');
    await wrapper.vm.$nextTick();

    expect(state.selectedDescription).toEqual({
      alignment: '',
      backstory: '',
      bonds: '',
      characterName: name,
      flaws: '',
      ideals: '',
      physicalAppearance: '',
    });
  });

  it('Adds to Store - Lawful Good Alignment', async () => {
    expect(state.selectedDescription).toEqual({});

    wrapper.find('#lawful-good-alignment').trigger('click');
    await wrapper.vm.$nextTick();

    expect(state.selectedDescription).toEqual({
      alignment: 'lawful_good',
      backstory: '',
      bonds: '',
      characterName: '',
      flaws: '',
      ideals: '',
      physicalAppearance: '',
    });
  });

  it('Adds to Store - Lawful Neutral Alignment', async () => {
    expect(state.selectedDescription).toEqual({});

    wrapper.find('#lawful-neutral-alignment').trigger('click');
    await wrapper.vm.$nextTick();

    expect(state.selectedDescription).toEqual({
      alignment: 'lawful_neutral',
      backstory: '',
      bonds: '',
      characterName: '',
      flaws: '',
      ideals: '',
      physicalAppearance: '',
    });
  });

  it('Adds to Store - Lawful Evil Alignment', async () => {
    expect(state.selectedDescription).toEqual({});

    wrapper.find('#lawful-evil-alignment').trigger('click');
    await wrapper.vm.$nextTick();

    expect(state.selectedDescription).toEqual({
      alignment: 'lawful_evil',
      backstory: '',
      bonds: '',
      characterName: '',
      flaws: '',
      ideals: '',
      physicalAppearance: '',
    });
  });

  it('Adds to Store - Neutral Good Alignment', async () => {
    expect(state.selectedDescription).toEqual({});

    wrapper.find('#neutral-good-alignment').trigger('click');
    await wrapper.vm.$nextTick();

    expect(state.selectedDescription).toEqual({
      alignment: 'neutral_good',
      backstory: '',
      bonds: '',
      characterName: '',
      flaws: '',
      ideals: '',
      physicalAppearance: '',
    });
  });

  it('Adds to Store - Neutral Alignment', async () => {
    expect(state.selectedDescription).toEqual({});

    wrapper.find('#neutral-alignment').trigger('click');
    await wrapper.vm.$nextTick();

    expect(state.selectedDescription).toEqual({
      alignment: 'neutral',
      backstory: '',
      bonds: '',
      characterName: '',
      flaws: '',
      ideals: '',
      physicalAppearance: '',
    });
  });

  it('Adds to Store - Neutral Evil Alignment', async () => {
    expect(state.selectedDescription).toEqual({});

    wrapper.find('#neutral-evil-alignment').trigger('click');
    await wrapper.vm.$nextTick();

    expect(state.selectedDescription).toEqual({
      alignment: 'neutral_evil',
      backstory: '',
      bonds: '',
      characterName: '',
      flaws: '',
      ideals: '',
      physicalAppearance: '',
    });
  });

  it('Adds to Store - Chaotic Good Alignment', async () => {
    expect(state.selectedDescription).toEqual({});

    wrapper.find('#chaotic-good-alignment').trigger('click');
    await wrapper.vm.$nextTick();

    expect(state.selectedDescription).toEqual({
      alignment: 'chaotic_good',
      backstory: '',
      bonds: '',
      characterName: '',
      flaws: '',
      ideals: '',
      physicalAppearance: '',
    });
  });

  it('Adds to Store - Chaotic Neutral Alignment', async () => {
    expect(state.selectedDescription).toEqual({});

    wrapper.find('#chaotic-neutral-alignment').trigger('click');
    await wrapper.vm.$nextTick();

    expect(state.selectedDescription).toEqual({
      alignment: 'chaotic_neutral',
      backstory: '',
      bonds: '',
      characterName: '',
      flaws: '',
      ideals: '',
      physicalAppearance: '',
    });
  });

  it('Adds to Store - Chaotic Evil Alignment', async () => {
    expect(state.selectedDescription).toEqual({});

    wrapper.find('#chaotic-evil-alignment').trigger('click');
    await wrapper.vm.$nextTick();

    expect(state.selectedDescription).toEqual({
      alignment: 'chaotic_evil',
      backstory: '',
      bonds: '',
      characterName: '',
      flaws: '',
      ideals: '',
      physicalAppearance: '',
    });
  });

  it('Adds to Store - Ideals', async () => {
    const val = 'Test';
    expect(state.selectedDescription).toEqual({});

    const input = wrapper.find('#ideals-textarea');
    input.element.value = val;
    input.trigger('input');
    await wrapper.vm.$nextTick();

    expect(state.selectedDescription).toEqual({
      alignment: '',
      backstory: '',
      bonds: '',
      characterName: '',
      flaws: '',
      ideals: val,
      physicalAppearance: '',
    });
  });

  it('Adds to Store - Bonds', async () => {
    const val = 'Test';
    expect(state.selectedDescription).toEqual({});

    const input = wrapper.find('#bonds-textarea');
    input.element.value = val;
    input.trigger('input');
    await wrapper.vm.$nextTick();

    expect(state.selectedDescription).toEqual({
      alignment: '',
      backstory: '',
      bonds: val,
      characterName: '',
      flaws: '',
      ideals: '',
      physicalAppearance: '',
    });
  });

  it('Adds to Store - Flaws', async () => {
    const val = 'Test';
    expect(state.selectedDescription).toEqual({});

    const input = wrapper.find('#flaws-textarea');
    input.element.value = val;
    input.trigger('input');
    await wrapper.vm.$nextTick();

    expect(state.selectedDescription).toEqual({
      alignment: '',
      backstory: '',
      bonds: '',
      characterName: '',
      flaws: val,
      ideals: '',
      physicalAppearance: '',
    });
  });

  it('Adds to Store - Physical Appearance', async () => {
    const val = 'Test';
    expect(state.selectedDescription).toEqual({});

    const input = wrapper.find('#physical-appearance-textarea');
    input.element.value = val;
    input.trigger('input');
    await wrapper.vm.$nextTick();

    expect(state.selectedDescription).toEqual({
      alignment: '',
      backstory: '',
      bonds: '',
      characterName: '',
      flaws: '',
      ideals: '',
      physicalAppearance: val,
    });
  });

  it('Adds to Store - Backstory', async () => {
    const val = 'Test';
    expect(state.selectedDescription).toEqual({});

    const input = wrapper.find('#backstory-textarea');
    input.element.value = val;
    input.trigger('input');
    await wrapper.vm.$nextTick();

    expect(state.selectedDescription).toEqual({
      alignment: '',
      backstory: val,
      bonds: '',
      characterName: '',
      flaws: '',
      ideals: '',
      physicalAppearance: '',
    });
  });

  it('Emits - Validity', async () => {
    const name = 'Test';
    expect(state.selectedDescription).toEqual({});

    const input = wrapper.find('#description-character-name');
    input.element.value = name;
    input.trigger('input');
    await wrapper.vm.$nextTick();

    expect(
      wrapper.emitted('descriptionIsValid')[wrapper.emitted('descriptionIsValid').length - 1],
    ).toEqual([false]);

    wrapper.find('#lawful-good-alignment').trigger('click');
    await wrapper.vm.$nextTick();

    expect(
      wrapper.emitted('descriptionIsValid')[wrapper.emitted('descriptionIsValid').length - 1],
    ).toEqual([true]);

    input.element.value = '';
    input.trigger('input');
    await wrapper.vm.$nextTick();

    expect(
      wrapper.emitted('descriptionIsValid')[wrapper.emitted('descriptionIsValid').length - 1],
    ).toEqual([false]);

    input.element.value = name;
    input.trigger('input');
    await wrapper.vm.$nextTick();

    expect(
      wrapper.emitted('descriptionIsValid')[wrapper.emitted('descriptionIsValid').length - 1],
    ).toEqual([true]);
  });
});
