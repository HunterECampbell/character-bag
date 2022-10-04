import { shallowMount, createLocalVue } from '@vue/test-utils';
import { cloneDeep } from 'lodash';
import Vuex from 'vuex';

import CharacterCreationGold from '@/components/characterCreation/CharacterCreationGold.vue';
import characterCreation from '@/store/characterCreation/characterCreation.store';
import classesJSON from '@/dataJSON/classesJSON';

const localVue = createLocalVue();
localVue.use(Vuex);

describe('Character Creation Gold Component', () => {
  let wrapper;
  let store;
  let state;

  beforeEach(async () => {
    state = {
      selectedClass: {},
      startingGold: 0,
    };

    // Get real store methods, but mock the state
    let characterCreation_store = cloneDeep(characterCreation);
    characterCreation_store.state = state;

    store = new Vuex.Store({
      modules: {
        characterCreation: characterCreation_store,
      },
    });

    wrapper = shallowMount(CharacterCreationGold, {
      mocks: {
        $t: (msg) => msg,
      },
      localVue,
      store,
      stubs: [],
    });
  });

  it('Snapshot - No Class Selected', () => {
    expect(wrapper).toMatchSnapshot();
  });

  it('Snapshot - Barbarian Gold', async () => {
    state.selectedClass = classesJSON[0];
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it('Snapshot - Bard Gold', async () => {
    state.selectedClass = classesJSON[1];
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it('Snapshot - Cleric Gold', async () => {
    state.selectedClass = classesJSON[2];
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it('Snapshot - Druid Gold', async () => {
    state.selectedClass = classesJSON[3];
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it('Snapshot - Fighter Gold', async () => {
    state.selectedClass = classesJSON[4];
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it('Snapshot - Monk Gold', async () => {
    state.selectedClass = classesJSON[5];
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it('Snapshot - Paladin Gold', async () => {
    state.selectedClass = classesJSON[6];
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it('Snapshot - Ranger Gold', async () => {
    state.selectedClass = classesJSON[7];
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it('Snapshot - Rogue Gold', async () => {
    state.selectedClass = classesJSON[8];
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it('Snapshot - Sorcerer Gold', async () => {
    state.selectedClass = classesJSON[9];
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it('Snapshot - Warlock Gold', async () => {
    state.selectedClass = classesJSON[10];
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it('Snapshot - Wizard Gold', async () => {
    state.selectedClass = classesJSON[11];
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it('Auto Generation - Barbarian', async () => {
    state.selectedClass = classesJSON[0];
    await wrapper.vm.$nextTick();

    for (let i = 0; i < 1000; i++) {
      wrapper.find('#auto-generate-gold-button').trigger('click');
      await wrapper.vm.$nextTick();

      expect(wrapper.vm.startingGold).toBeGreaterThanOrEqual(20);
      expect(wrapper.vm.startingGold).toBeLessThanOrEqual(80);
      expect(state.startingGold).toBe(wrapper.vm.startingGold);
      expect(wrapper.emitted('goldIsValid')[wrapper.emitted('goldIsValid').length - 1]).toEqual([
        true,
      ]);
    }
  });

  it('Auto Generation - Bard', async () => {
    state.selectedClass = classesJSON[1];
    await wrapper.vm.$nextTick();

    for (let i = 0; i < 1000; i++) {
      wrapper.find('#auto-generate-gold-button').trigger('click');
      await wrapper.vm.$nextTick();

      expect(wrapper.vm.startingGold).toBeGreaterThanOrEqual(50);
      expect(wrapper.vm.startingGold).toBeLessThanOrEqual(200);
      expect(state.startingGold).toBe(wrapper.vm.startingGold);
      expect(wrapper.emitted('goldIsValid')[wrapper.emitted('goldIsValid').length - 1]).toEqual([
        true,
      ]);
    }
  });

  it('Auto Generation - Cleric', async () => {
    state.selectedClass = classesJSON[2];
    await wrapper.vm.$nextTick();

    for (let i = 0; i < 1000; i++) {
      wrapper.find('#auto-generate-gold-button').trigger('click');
      await wrapper.vm.$nextTick();

      expect(wrapper.vm.startingGold).toBeGreaterThanOrEqual(50);
      expect(wrapper.vm.startingGold).toBeLessThanOrEqual(200);
      expect(state.startingGold).toBe(wrapper.vm.startingGold);
      expect(wrapper.emitted('goldIsValid')[wrapper.emitted('goldIsValid').length - 1]).toEqual([
        true,
      ]);
    }
  });

  it('Auto Generation - Druid', async () => {
    state.selectedClass = classesJSON[3];
    await wrapper.vm.$nextTick();

    for (let i = 0; i < 1000; i++) {
      wrapper.find('#auto-generate-gold-button').trigger('click');
      await wrapper.vm.$nextTick();

      expect(wrapper.vm.startingGold).toBeGreaterThanOrEqual(20);
      expect(wrapper.vm.startingGold).toBeLessThanOrEqual(80);
      expect(state.startingGold).toBe(wrapper.vm.startingGold);
      expect(wrapper.emitted('goldIsValid')[wrapper.emitted('goldIsValid').length - 1]).toEqual([
        true,
      ]);
    }
  });

  it('Auto Generation - Fighter', async () => {
    state.selectedClass = classesJSON[4];
    await wrapper.vm.$nextTick();

    for (let i = 0; i < 1000; i++) {
      wrapper.find('#auto-generate-gold-button').trigger('click');
      await wrapper.vm.$nextTick();

      expect(wrapper.vm.startingGold).toBeGreaterThanOrEqual(50);
      expect(wrapper.vm.startingGold).toBeLessThanOrEqual(200);
      expect(state.startingGold).toBe(wrapper.vm.startingGold);
      expect(wrapper.emitted('goldIsValid')[wrapper.emitted('goldIsValid').length - 1]).toEqual([
        true,
      ]);
    }
  });

  it('Auto Generation - Monk', async () => {
    state.selectedClass = classesJSON[5];
    await wrapper.vm.$nextTick();

    for (let i = 0; i < 1000; i++) {
      wrapper.find('#auto-generate-gold-button').trigger('click');
      await wrapper.vm.$nextTick();

      expect(wrapper.vm.startingGold).toBeGreaterThanOrEqual(5);
      expect(wrapper.vm.startingGold).toBeLessThanOrEqual(20);
      expect(state.startingGold).toBe(wrapper.vm.startingGold);
      expect(wrapper.emitted('goldIsValid')[wrapper.emitted('goldIsValid').length - 1]).toEqual([
        true,
      ]);
    }
  });

  it('Auto Generation - Paladin', async () => {
    state.selectedClass = classesJSON[6];
    await wrapper.vm.$nextTick();

    for (let i = 0; i < 1000; i++) {
      wrapper.find('#auto-generate-gold-button').trigger('click');
      await wrapper.vm.$nextTick();

      expect(wrapper.vm.startingGold).toBeGreaterThanOrEqual(50);
      expect(wrapper.vm.startingGold).toBeLessThanOrEqual(200);
      expect(state.startingGold).toBe(wrapper.vm.startingGold);
      expect(wrapper.emitted('goldIsValid')[wrapper.emitted('goldIsValid').length - 1]).toEqual([
        true,
      ]);
    }
  });

  it('Auto Generation - Ranger', async () => {
    state.selectedClass = classesJSON[7];
    await wrapper.vm.$nextTick();

    for (let i = 0; i < 1000; i++) {
      wrapper.find('#auto-generate-gold-button').trigger('click');
      await wrapper.vm.$nextTick();

      expect(wrapper.vm.startingGold).toBeGreaterThanOrEqual(50);
      expect(wrapper.vm.startingGold).toBeLessThanOrEqual(200);
      expect(state.startingGold).toBe(wrapper.vm.startingGold);
      expect(wrapper.emitted('goldIsValid')[wrapper.emitted('goldIsValid').length - 1]).toEqual([
        true,
      ]);
    }
  });

  it('Auto Generation - Rogue', async () => {
    state.selectedClass = classesJSON[8];
    await wrapper.vm.$nextTick();

    for (let i = 0; i < 1000; i++) {
      wrapper.find('#auto-generate-gold-button').trigger('click');
      await wrapper.vm.$nextTick();

      expect(wrapper.vm.startingGold).toBeGreaterThanOrEqual(40);
      expect(wrapper.vm.startingGold).toBeLessThanOrEqual(160);
      expect(state.startingGold).toBe(wrapper.vm.startingGold);
      expect(wrapper.emitted('goldIsValid')[wrapper.emitted('goldIsValid').length - 1]).toEqual([
        true,
      ]);
    }
  });

  it('Auto Generation - Sorcerer', async () => {
    state.selectedClass = classesJSON[9];
    await wrapper.vm.$nextTick();

    for (let i = 0; i < 1000; i++) {
      wrapper.find('#auto-generate-gold-button').trigger('click');
      await wrapper.vm.$nextTick();

      expect(wrapper.vm.startingGold).toBeGreaterThanOrEqual(30);
      expect(wrapper.vm.startingGold).toBeLessThanOrEqual(120);
      expect(state.startingGold).toBe(wrapper.vm.startingGold);
      expect(wrapper.emitted('goldIsValid')[wrapper.emitted('goldIsValid').length - 1]).toEqual([
        true,
      ]);
    }
  });

  it('Auto Generation - Warlock', async () => {
    state.selectedClass = classesJSON[10];
    await wrapper.vm.$nextTick();

    for (let i = 0; i < 1000; i++) {
      wrapper.find('#auto-generate-gold-button').trigger('click');
      await wrapper.vm.$nextTick();

      expect(wrapper.vm.startingGold).toBeGreaterThanOrEqual(40);
      expect(wrapper.vm.startingGold).toBeLessThanOrEqual(160);
      expect(state.startingGold).toBe(wrapper.vm.startingGold);
      expect(wrapper.emitted('goldIsValid')[wrapper.emitted('goldIsValid').length - 1]).toEqual([
        true,
      ]);
    }
  });

  it('Auto Generation - Wizard', async () => {
    state.selectedClass = classesJSON[11];
    await wrapper.vm.$nextTick();

    for (let i = 0; i < 1000; i++) {
      wrapper.find('#auto-generate-gold-button').trigger('click');
      await wrapper.vm.$nextTick();

      expect(wrapper.vm.startingGold).toBeGreaterThanOrEqual(40);
      expect(wrapper.vm.startingGold).toBeLessThanOrEqual(160);
      expect(state.startingGold).toBe(wrapper.vm.startingGold);
      expect(wrapper.emitted('goldIsValid')[wrapper.emitted('goldIsValid').length - 1]).toEqual([
        true,
      ]);
    }
  });

  it('Input - Adds to Store & Emits Validity', async () => {
    state.selectedClass = classesJSON[0];
    await wrapper.vm.$nextTick();

    expect(state.startingGold).toEqual(0);

    const input = wrapper.find('#gold-value-input');
    input.element.value = '1';
    input.trigger('input');
    await wrapper.vm.$nextTick();

    expect(state.startingGold).toBe(1);
    expect(wrapper.emitted('goldIsValid')[wrapper.emitted('goldIsValid').length - 1]).toEqual([
      true,
    ]);

    input.element.value = '2';
    input.trigger('input');
    await wrapper.vm.$nextTick();

    expect(state.startingGold).toBe(2);
    expect(wrapper.emitted('goldIsValid')[wrapper.emitted('goldIsValid').length - 1]).toEqual([
      true,
    ]);
  });
});
