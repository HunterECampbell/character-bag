import { shallowMount, createLocalVue } from '@vue/test-utils';
import { cloneDeep } from 'lodash';
import Vuex from 'vuex';

import CharacterCreationClasses from '@/components/characterCreation/CharacterCreationClasses.vue';
import characterCreation from '@/store/characterCreation/characterCreation.store';
import classesJSON from '@/dataJSON/classesJSON';

const localVue = createLocalVue();
localVue.use(Vuex);

describe('Character Creation Classes Component', () => {
  let wrapper;
  let store;
  let state;

  beforeEach(() => {
    state = {
      selectedClass: {},
    };

    // Get real store methods, but mock the state
    let characterCreation_store = cloneDeep(characterCreation);
    characterCreation_store.state = state;

    store = new Vuex.Store({
      modules: {
        characterCreation: characterCreation_store,
      },
    });

    wrapper = shallowMount(CharacterCreationClasses, {
      mocks: {
        $t: (msg) => msg,
      },
      localVue,
      store,
      stubs: [
        'mdicon',
        'BarbarianIcon',
        'BardIcon',
        'ClericIcon',
        'DruidIcon',
        'FighterIcon',
        'MonkIcon',
        'PaladinIcon',
        'RangerIcon',
        'RogueIcon',
        'SorcererIcon',
        'WarlockIcon',
        'WizardIcon',
      ],
    });
  });

  it('Snapshot - Default', () => {
    expect(wrapper).toMatchSnapshot();
  });

  it('Opens Modal - Barbarian', async () => {
    expect(wrapper.vm.displayedClassData).toEqual({});
    wrapper.find('#barbarian-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedClassData.id).toBe('barbarian');
    expect(wrapper.find('#class-data-header').text()).toBe('classes.barbarian');
  });

  it('Opens Modal - Bard', async () => {
    expect(wrapper.vm.displayedClassData).toEqual({});
    wrapper.find('#bard-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedClassData.id).toBe('bard');
    expect(wrapper.find('#class-data-header').text()).toBe('classes.bard');
  });

  it('Opens Modal - Cleric', async () => {
    expect(wrapper.vm.displayedClassData).toEqual({});
    wrapper.find('#cleric-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedClassData.id).toBe('cleric');
    expect(wrapper.find('#class-data-header').text()).toBe('classes.cleric');
  });

  it('Opens Modal - Druid', async () => {
    expect(wrapper.vm.displayedClassData).toEqual({});
    wrapper.find('#druid-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedClassData.id).toBe('druid');
    expect(wrapper.find('#class-data-header').text()).toBe('classes.druid');
  });

  it('Opens Modal - Fighter', async () => {
    expect(wrapper.vm.displayedClassData).toEqual({});
    wrapper.find('#fighter-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedClassData.id).toBe('fighter');
    expect(wrapper.find('#class-data-header').text()).toBe('classes.fighter');
  });

  it('Opens Modal - Monk', async () => {
    expect(wrapper.vm.displayedClassData).toEqual({});
    wrapper.find('#monk-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedClassData.id).toBe('monk');
    expect(wrapper.find('#class-data-header').text()).toBe('classes.monk');
  });

  it('Opens Modal - Paladin', async () => {
    expect(wrapper.vm.displayedClassData).toEqual({});
    wrapper.find('#paladin-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedClassData.id).toBe('paladin');
    expect(wrapper.find('#class-data-header').text()).toBe('classes.paladin');
  });

  it('Opens Modal - Ranger', async () => {
    expect(wrapper.vm.displayedClassData).toEqual({});
    wrapper.find('#ranger-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedClassData.id).toBe('ranger');
    expect(wrapper.find('#class-data-header').text()).toBe('classes.ranger');
  });

  it('Opens Modal - Rogue', async () => {
    expect(wrapper.vm.displayedClassData).toEqual({});
    wrapper.find('#rogue-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedClassData.id).toBe('rogue');
    expect(wrapper.find('#class-data-header').text()).toBe('classes.rogue');
  });

  it('Opens Modal - Sorcerer', async () => {
    expect(wrapper.vm.displayedClassData).toEqual({});
    wrapper.find('#sorcerer-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedClassData.id).toBe('sorcerer');
    expect(wrapper.find('#class-data-header').text()).toBe('classes.sorcerer');
  });

  it('Opens Modal - Warlock', async () => {
    expect(wrapper.vm.displayedClassData).toEqual({});
    wrapper.find('#warlock-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedClassData.id).toBe('warlock');
    expect(wrapper.find('#class-data-header').text()).toBe('classes.warlock');
  });

  it('Opens Modal - Wizard', async () => {
    expect(wrapper.vm.displayedClassData).toEqual({});
    wrapper.find('#wizard-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedClassData.id).toBe('wizard');
    expect(wrapper.find('#class-data-header').text()).toBe('classes.wizard');
  });

  it('Modal - Closes', async () => {
    expect(wrapper.vm.showClassData).toBe(false);
    wrapper.find('#barbarian-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.showClassData).toBe(true);

    wrapper.find('.close-modal-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.showClassData).toBe(false);

    wrapper.find('#barbarian-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.showClassData).toBe(true);

    wrapper.vm.closeModal();
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.showClassData).toBe(false);
  });

  it('Modal - Class Selection & Deselection & Emits Validity', async () => {
    expect(state.selectedClass).toEqual({});
    expect(wrapper.find('#deselect-character-button-top').exists()).toBe(false);
    for (let i = 0; i < classesJSON.length; i++) {
      expect(wrapper.findAll('.class-card').at(i).attributes('disabled')).toBeFalsy();
    }

    wrapper.vm.bonusesAreValid = true;
    wrapper.find('#barbarian-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.find('#select-character-button').attributes('disabled')).toBeFalsy();
    expect(wrapper.find('#deselect-character-button').exists()).toBe(false);

    wrapper.find('#select-character-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(state.selectedClass.id).toBe('barbarian');
    expect(wrapper.find('#bard-button').attributes('disabled')).toBeTruthy();
    expect(wrapper.find('#barbarian-button').attributes('disabled')).toBeFalsy();
    for (let i = 1; i < classesJSON.length; i++) {
      expect(wrapper.findAll('.class-card').at(i).attributes('disabled')).toBeTruthy();
    }
    expect(wrapper.find('#deselect-character-button-top').exists()).toBe(true);
    expect(wrapper.emitted('updateClass')[wrapper.emitted('updateClass').length - 1]).toEqual([
      true,
    ]);

    wrapper.find('#deselect-character-button-top').trigger('click');
    await wrapper.vm.$nextTick();

    expect(state.selectedClass).toEqual({});
    expect(wrapper.find('#deselect-character-button-top').exists()).toBe(false);
    expect(wrapper.emitted('updateClass')[wrapper.emitted('updateClass').length - 1]).toEqual([
      false,
    ]);
  });
});
