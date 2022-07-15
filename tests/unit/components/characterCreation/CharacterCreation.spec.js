import { shallowMount, createLocalVue } from '@vue/test-utils';
import { cloneDeep } from 'lodash';
import Vuex from 'vuex';

import CharacterCreation from '@/views/CharacterCreation.vue';
import general from '@/store/general/general.store';

const localVue = createLocalVue();
localVue.use(Vuex);

describe('Character Creation View', () => {
  let wrapper;
  let store;
  let state;

  beforeEach(() => {
    state = {
      currentColor: '',
    };

    // Get real store methods, but mock the state
    let general_store = cloneDeep(general);
    general_store.state = state;

    store = new Vuex.Store({
      modules: {
        general: general_store,
      },
    });

    wrapper = shallowMount(CharacterCreation, {
      mocks: {
        $t: (msg) => msg,
      },
      localVue,
      store,
      stubs: ['mdicon'],
    });
  });

  it('Snapshot - Desktop', () => {
    expect(wrapper.find('#races-section-button').exists()).toBeTruthy();
    expect(wrapper.find('#classes-section-button').exists()).toBeTruthy();
    expect(wrapper.find('#abilities-section-button').exists()).toBeTruthy();
    expect(wrapper.find('#description-section-button').exists()).toBeTruthy();
    expect(wrapper.find('#gold-section-button').exists()).toBeTruthy();
    expect(wrapper.find('#themes-section-button').exists()).toBeTruthy();
    expect(wrapper).toMatchSnapshot();
  });

  it('Snapshot - Phone', async () => {
    wrapper.vm.screenSize = 450;
    await wrapper.vm.$nextTick();

    expect(wrapper.find('#races-section-button').exists()).toBeFalsy();
    expect(wrapper.find('#classes-section-button').exists()).toBeFalsy();
    expect(wrapper.find('#abilities-section-button').exists()).toBeFalsy();
    expect(wrapper.find('#description-section-button').exists()).toBeFalsy();
    expect(wrapper.find('#gold-section-button').exists()).toBeFalsy();
    expect(wrapper.find('#themes-section-button').exists()).toBeFalsy();
    expect(wrapper).toMatchSnapshot();
  });

  it('Snapshot - All Sections are Valid', async () => {
    expect(wrapper.find('#finish-button').attributes().disabled).toBeTruthy();
    expect(wrapper.find('#races-dot-button').exists()).toBeTruthy();
    expect(wrapper.find('#classes-dot-button').exists()).toBeTruthy();
    expect(wrapper.find('#abilities-dot-button').exists()).toBeTruthy();
    expect(wrapper.find('#description-dot-button').exists()).toBeTruthy();
    expect(wrapper.find('#gold-dot-button').exists()).toBeTruthy();
    expect(wrapper.find('#themes-dot-button').exists()).toBeTruthy();
    expect(wrapper.find('#races-check-button').exists()).toBeFalsy();
    expect(wrapper.find('#classes-check-button').exists()).toBeFalsy();
    expect(wrapper.find('#abilities-check-button').exists()).toBeFalsy();
    expect(wrapper.find('#description-check-button').exists()).toBeFalsy();
    expect(wrapper.find('#gold-check-button').exists()).toBeFalsy();
    expect(wrapper.find('#themes-check-button').exists()).toBeFalsy();

    wrapper.vm.racesAreValid = true;
    wrapper.vm.classesAreValid = true;
    wrapper.vm.abilitiesAreValid = true;
    wrapper.vm.descriptionIsValid = true;
    wrapper.vm.goldIsValid = true;
    wrapper.vm.themeIsValid = true;
    await wrapper.vm.$nextTick();

    expect(wrapper.find('#finish-button').attributes().disabled).toBeFalsy();
    expect(wrapper.find('#races-dot-button').exists()).toBeFalsy();
    expect(wrapper.find('#classes-dot-button').exists()).toBeFalsy();
    expect(wrapper.find('#abilities-dot-button').exists()).toBeFalsy();
    expect(wrapper.find('#description-dot-button').exists()).toBeFalsy();
    expect(wrapper.find('#gold-dot-button').exists()).toBeFalsy();
    expect(wrapper.find('#themes-dot-button').exists()).toBeFalsy();
    expect(wrapper.find('#races-check-button').exists()).toBeTruthy();
    expect(wrapper.find('#classes-check-button').exists()).toBeTruthy();
    expect(wrapper.find('#abilities-check-button').exists()).toBeTruthy();
    expect(wrapper.find('#description-check-button').exists()).toBeTruthy();
    expect(wrapper.find('#gold-check-button').exists()).toBeTruthy();
    expect(wrapper.find('#themes-check-button').exists()).toBeTruthy();
    expect(wrapper).toMatchSnapshot();
  });

  it('Tabs - Goes to Races Section', async () => {
    wrapper.vm.currentTabIndex = 1;
    await wrapper.vm.$nextTick();
    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(1);
    wrapper.find('#races-section-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.previousTabIndex).toBe(1);
    expect(wrapper.vm.currentTabIndex).toBe(0);
  });

  it('Tabs - Goes to Classes Section', async () => {
    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(0);
    wrapper.find('#classes-section-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(1);
  });

  it('Tabs - Goes to Abilities Section', async () => {
    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(0);
    wrapper.find('#abilities-section-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(2);
  });

  it('Tabs - Goes to Description Section', async () => {
    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(0);
    wrapper.find('#description-section-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(3);
  });

  it('Tabs - Goes to Gold Section', async () => {
    expect(wrapper.vm.currentTabIndex).toBe(0);
    wrapper.find('#gold-section-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.currentTabIndex).toBe(4);
  });

  it('Tabs - Goes to Theme Section', async () => {
    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(0);
    wrapper.find('#themes-section-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(5);
  });

  it('Pagination Arrows - Goes to Next Section', async () => {
    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(0);
    wrapper.find('#next-section-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(1);
  });

  it('Pagination Arrows - Goes to Previous Section', async () => {
    wrapper.vm.currentTabIndex = 1;
    await wrapper.vm.$nextTick();
    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(1);
    wrapper.find('#previous-section-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.previousTabIndex).toBe(1);
    expect(wrapper.vm.currentTabIndex).toBe(0);
  });

  it('Pagination Dots - Goes to Races Section', async () => {
    wrapper.vm.currentTabIndex = 1;
    await wrapper.vm.$nextTick();
    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(1);
    wrapper.find('#races-dot-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.previousTabIndex).toBe(1);
    expect(wrapper.vm.currentTabIndex).toBe(0);
  });

  it('Pagination Dots - Goes to Classes Section', async () => {
    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(0);
    wrapper.find('#classes-dot-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(1);
  });

  it('Pagination Dots - Goes to Abilities Section', async () => {
    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(0);
    wrapper.find('#abilities-dot-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(2);
  });

  it('Pagination Dots - Goes to Description Section', async () => {
    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(0);
    wrapper.find('#description-dot-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(3);
  });

  it('Pagination Dots - Goes to Gold Section', async () => {
    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(0);
    wrapper.find('#gold-dot-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(4);
  });

  it('Pagination Dots - Goes to Theme Section', async () => {
    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(0);
    wrapper.find('#themes-dot-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(5);
  });

  it('Pagination Check Icons - Goes to Races Section', async () => {
    wrapper.vm.currentTabIndex = 1;
    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(1);

    wrapper.vm.racesAreValid = true;
    await wrapper.vm.$nextTick();
    wrapper.find('#races-check-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.previousTabIndex).toBe(1);
    expect(wrapper.vm.currentTabIndex).toBe(0);
  });

  it('Pagination Check Icons - Goes to Classes Section', async () => {
    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(0);

    wrapper.vm.classesAreValid = true;
    await wrapper.vm.$nextTick();
    wrapper.find('#classes-check-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(1);
  });

  it('Pagination Check Icons - Goes to Abilities Section', async () => {
    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(0);

    wrapper.vm.abilitiesAreValid = true;
    await wrapper.vm.$nextTick();
    wrapper.find('#abilities-check-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(2);
  });

  it('Pagination Check Icons - Goes to Description Section', async () => {
    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(0);

    wrapper.vm.descriptionIsValid = true;
    await wrapper.vm.$nextTick();
    wrapper.find('#description-check-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(3);
  });

  it('Pagination Check Icons - Goes to Gold Section', async () => {
    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(0);

    wrapper.vm.goldIsValid = true;
    await wrapper.vm.$nextTick();
    wrapper.find('#gold-check-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(4);
  });

  it('Pagination Check Icons - Goes to Theme Section', async () => {
    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(0);

    wrapper.vm.themeIsValid = true;
    await wrapper.vm.$nextTick();
    wrapper.find('#themes-check-button').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(5);
  });
});
