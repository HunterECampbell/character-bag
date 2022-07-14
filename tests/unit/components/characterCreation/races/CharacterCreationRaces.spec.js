import { shallowMount, createLocalVue } from '@vue/test-utils';
import { cloneDeep } from 'lodash';
import Vuex from 'vuex';

import CharacterCreationRaces from '@/components/characterCreation/CharacterCreationRaces.vue';
import characterCreation from '@/store/characterCreation/characterCreation.store';
import racesJSON from '@/dataJSON/racesJSON';

const localVue = createLocalVue();
localVue.use(Vuex);

describe('Character Creation Races Component', () => {
  let wrapper;
  let store;
  let state;

  beforeEach(() => {
    state = {
      selectedRace: {},
    };

    // Get real store methods, but mock the state
    let characterCreation_store = cloneDeep(characterCreation);
    characterCreation_store.state = state;

    store = new Vuex.Store({
      modules: {
        characterCreation: characterCreation_store,
      },
    });

    wrapper = shallowMount(CharacterCreationRaces, {
      mocks: {
        $t: (msg) => msg,
      },
      localVue,
      store,
      stubs: [
        'mdicon',
        'AarakocraIcon',
        'AasimarIcon',
        'BugbearIcon',
        'CentaurIcon',
        'ChangelingIcon',
        'DragonbornIcon',
        'DwarfIcon',
        'ElfIcon',
        'FairyIcon',
        'GenasiIcon',
        'GnomeIcon',
        'GoblinIcon',
        'HalfElfIcon',
        'HalfOrcIcon',
        'HalflingIcon',
        'HobgoblinIcon',
        'HumanIcon',
        'KoboldIcon',
        'LeoninIcon',
        'LizardfolkIcon',
        'MinotaurIcon',
        'OrcIcon',
        'OwlfolkIcon',
        'RabbitfolkIcon',
        'SatyrIcon',
        'TieflingIcon',
        'TritonIcon',
      ],
    });
  });

  it('Snapshot - Default', () => {
    expect(wrapper).toMatchSnapshot();
  });

  it('Opens Modal - Aarakocra', async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find('#aarakocra-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe('aarakocra');
    expect(wrapper.find('#race-data-header').text()).toBe('races.aarakocra');
  });

  it('Opens Modal - Aasimar', async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find('#aasimar-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe('aasimar');
    expect(wrapper.find('#race-data-header').text()).toBe('races.aasimar');
  });

  it('Opens Modal - Bugbear', async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find('#bugbear-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe('bugbear');
    expect(wrapper.find('#race-data-header').text()).toBe('races.bugbear');
  });

  it('Opens Modal - Centaur', async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find('#centaur-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe('centaur');
    expect(wrapper.find('#race-data-header').text()).toBe('races.centaur');
  });

  it('Opens Modal - Changeling', async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find('#changeling-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe('changeling');
    expect(wrapper.find('#race-data-header').text()).toBe('races.changeling');
  });

  it('Opens Modal - Dragonborn', async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find('#dragonborn-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe('dragonborn');
    expect(wrapper.find('#race-data-header').text()).toBe('races.dragonborn');
  });

  it('Opens Modal - Dwarf', async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find('#dwarf-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe('dwarf');
    expect(wrapper.find('#race-data-header').text()).toBe('races.dwarf');
  });

  it('Opens Modal - Elf', async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find('#elf-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe('elf');
    expect(wrapper.find('#race-data-header').text()).toBe('races.elf');
  });

  it('Opens Modal - Fairy', async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find('#fairy-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe('fairy');
    expect(wrapper.find('#race-data-header').text()).toBe('races.fairy');
  });

  it('Opens Modal - Genasi Air', async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find('#genasi_air-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe('genasi_air');
    expect(wrapper.find('#race-data-header').text()).toBe('races.genasi_air');
  });

  it('Opens Modal - Genasi Earth', async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find('#genasi_earth-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe('genasi_earth');
    expect(wrapper.find('#race-data-header').text()).toBe('races.genasi_earth');
  });

  it('Opens Modal - Genasi Fire', async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find('#genasi_fire-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe('genasi_fire');
    expect(wrapper.find('#race-data-header').text()).toBe('races.genasi_fire');
  });

  it('Opens Modal - Genasi Water', async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find('#genasi_water-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe('genasi_water');
    expect(wrapper.find('#race-data-header').text()).toBe('races.genasi_water');
  });

  it('Opens Modal - Gnome', async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find('#gnome-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe('gnome');
    expect(wrapper.find('#race-data-header').text()).toBe('races.gnome');
  });

  it('Opens Modal - Goblin', async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find('#goblin-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe('goblin');
    expect(wrapper.find('#race-data-header').text()).toBe('races.goblin');
  });

  it('Opens Modal - Half-Elf', async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find('#half_elf-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe('half_elf');
    expect(wrapper.find('#race-data-header').text()).toBe('races.half_elf');
  });

  it('Opens Modal - Half-Orc', async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find('#half_orc-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe('half_orc');
    expect(wrapper.find('#race-data-header').text()).toBe('races.half_orc');
  });

  it('Opens Modal - Halfling', async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find('#halfling-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe('halfling');
    expect(wrapper.find('#race-data-header').text()).toBe('races.halfling');
  });

  it('Opens Modal - Hobgoblin', async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find('#hobgoblin-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe('hobgoblin');
    expect(wrapper.find('#race-data-header').text()).toBe('races.hobgoblin');
  });

  it('Opens Modal - Human', async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find('#human-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe('human');
    expect(wrapper.find('#race-data-header').text()).toBe('races.human');
  });

  it('Opens Modal - Kobold', async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find('#kobold-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe('kobold');
    expect(wrapper.find('#race-data-header').text()).toBe('races.kobold');
  });

  it('Opens Modal - Leonin', async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find('#leonin-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe('leonin');
    expect(wrapper.find('#race-data-header').text()).toBe('races.leonin');
  });

  it('Opens Modal - Lizardfolk', async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find('#lizardfolk-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe('lizardfolk');
    expect(wrapper.find('#race-data-header').text()).toBe('races.lizardfolk');
  });

  it('Opens Modal - Minotaur', async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find('#minotaur-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe('minotaur');
    expect(wrapper.find('#race-data-header').text()).toBe('races.minotaur');
  });

  it('Opens Modal - Orc', async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find('#orc-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe('orc');
    expect(wrapper.find('#race-data-header').text()).toBe('races.orc');
  });

  it('Opens Modal - Owlfolk', async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find('#owlfolk-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe('owlfolk');
    expect(wrapper.find('#race-data-header').text()).toBe('races.owlfolk');
  });

  it('Opens Modal - Rabbitfolk', async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find('#rabbitfolk-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe('rabbitfolk');
    expect(wrapper.find('#race-data-header').text()).toBe('races.rabbitfolk');
  });

  it('Opens Modal - Satyr', async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find('#satyr-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe('satyr');
    expect(wrapper.find('#race-data-header').text()).toBe('races.satyr');
  });

  it('Opens Modal - Tiefling', async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find('#tiefling-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe('tiefling');
    expect(wrapper.find('#race-data-header').text()).toBe('races.tiefling');
  });

  it('Opens Modal - Triton', async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find('#triton-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe('triton');
    expect(wrapper.find('#race-data-header').text()).toBe('races.triton');
  });

  it('Modal - Closes', async () => {
    expect(wrapper.vm.showRaceData).toBe(false);
    wrapper.find('#triton-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.showRaceData).toBe(true);

    wrapper.find('.close-modal-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.showRaceData).toBe(false);

    wrapper.find('#triton-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.showRaceData).toBe(true);

    wrapper.vm.closeModal();
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.showRaceData).toBe(false);
  });

  it('Modal - Race Selection & Deselection & Emits Validity', async () => {
    expect(state.selectedRace).toEqual({});
    expect(wrapper.find('#deselect-character-button-top').exists()).toBe(false);
    for (let i = 0; i < racesJSON.length; i++) {
      expect(wrapper.findAll('.race-card').at(i).attributes('disabled')).toBeFalsy();
    }

    wrapper.find('#aarakocra-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.find('#select-character-button').attributes('disabled')).toBeFalsy();
    expect(wrapper.find('#deselect-character-button').exists()).toBe(false);

    wrapper.find('#select-character-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(state.selectedRace.id).toBe('aarakocra');
    expect(wrapper.find('#aasimar-button').attributes('disabled')).toBeTruthy();
    expect(wrapper.find('#aarakocra-button').attributes('disabled')).toBeFalsy();
    for (let i = 2; i < racesJSON.length; i++) {
      expect(wrapper.findAll('.race-card').at(i).attributes('disabled')).toBeTruthy();
    }
    expect(wrapper.find('#deselect-character-button-top').exists()).toBe(true);
    expect(wrapper.emitted('updateRace')[wrapper.emitted('updateRace').length - 1]).toEqual([true]);

    wrapper.find('#deselect-character-button-top').trigger('click');
    await wrapper.vm.$nextTick();

    expect(state.selectedRace).toEqual({});
    expect(wrapper.find('#deselect-character-button-top').exists()).toBe(false);
    expect(wrapper.emitted('updateRace')[wrapper.emitted('updateRace').length - 1]).toEqual([
      false,
    ]);

    wrapper.find('#aarakocra-button').trigger('click');
    await wrapper.vm.$nextTick();
    wrapper.find('#select-character-button').trigger('click');
    await wrapper.vm.$nextTick();
    wrapper.find('#aarakocra-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(state.selectedRace.id).toBe('aarakocra');
    expect(wrapper.find('#deselect-character-button').exists()).toBe(true);
    expect(wrapper.emitted('updateRace')[wrapper.emitted('updateRace').length - 1]).toEqual([true]);

    wrapper.find('#deselect-character-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(state.selectedRace).toEqual({});
    for (let i = 0; i < racesJSON.length; i++) {
      expect(wrapper.findAll('.race-card').at(i).attributes('disabled')).toBeFalsy();
    }
    expect(wrapper.emitted('updateRace')[wrapper.emitted('updateRace').length - 1]).toEqual([
      false,
    ]);

    wrapper.find('#aarakocra-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.find('#deselect-character-button').exists()).toBe(false);

    wrapper.find('.close-modal-button').trigger('click');
    await wrapper.vm.$nextTick();
    wrapper.find('#aasimar-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.find('#select-character-button').attributes('disabled')).toBeTruthy();
  });
});
