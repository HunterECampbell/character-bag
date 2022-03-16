import { shallowMount, createLocalVue } from "@vue/test-utils";

import SpellLibrary from "@/views/SpellLibrary.vue";

const localVue = createLocalVue();

describe("Spell Library View", () => {
  let wrapper;

  beforeEach(() => {
    wrapper = shallowMount(SpellLibrary, {
      mocks: {
        $t: (msg) => msg,
      },
      localVue,
      stubs: ["mdicon"],
    });
  });

  it("Snapshot - Desktop", () => {
    expect(wrapper.find("#cantrips-section-button").exists()).toBeTruthy();
    expect(wrapper.find("#level-1-section-button").exists()).toBeTruthy();
    expect(wrapper.find("#level-2-section-button").exists()).toBeTruthy();
    expect(wrapper.find("#level-3-section-button").exists()).toBeTruthy();
    expect(wrapper.find("#level-4-section-button").exists()).toBeTruthy();
    expect(wrapper.find("#level-5-section-button").exists()).toBeTruthy();
    expect(wrapper.find("#level-6-section-button").exists()).toBeTruthy();
    expect(wrapper.find("#level-7-section-button").exists()).toBeTruthy();
    expect(wrapper.find("#level-8-section-button").exists()).toBeTruthy();
    expect(wrapper.find("#level-9-section-button").exists()).toBeTruthy();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Phone", async () => {
    wrapper.vm.screenSize = 450;
    await wrapper.vm.$nextTick();

    expect(wrapper.find("#cantrips-section-button").exists()).toBeFalsy();
    expect(wrapper.find("#level-1-section-button").exists()).toBeFalsy();
    expect(wrapper.find("#level-2-section-button").exists()).toBeFalsy();
    expect(wrapper.find("#level-3-section-button").exists()).toBeFalsy();
    expect(wrapper.find("#level-4-section-button").exists()).toBeFalsy();
    expect(wrapper.find("#level-5-section-button").exists()).toBeFalsy();
    expect(wrapper.find("#level-6-section-button").exists()).toBeFalsy();
    expect(wrapper.find("#level-7-section-button").exists()).toBeFalsy();
    expect(wrapper.find("#level-8-section-button").exists()).toBeFalsy();
    expect(wrapper.find("#level-9-section-button").exists()).toBeFalsy();
    expect(wrapper).toMatchSnapshot();
  });

  it("Tabs - Goes to Cantrips Section", async () => {
    wrapper.vm.currentTabIndex = 1;
    await wrapper.vm.$nextTick();
    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(1);
    wrapper.find("#cantrips-section-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.previousTabIndex).toBe(1);
    expect(wrapper.vm.currentTabIndex).toBe(0);
  });

  it("Tabs - Goes to Level 1 Section", async () => {
    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(0);
    wrapper.find("#level-1-section-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(1);
  });

  it("Tabs - Goes to Level 2 Section", async () => {
    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(0);
    wrapper.find("#level-2-section-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(2);
  });

  it("Tabs - Goes to Level 3 Section", async () => {
    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(0);
    wrapper.find("#level-3-section-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(3);
  });

  it("Tabs - Goes to Level 4 Section", async () => {
    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(0);
    wrapper.find("#level-4-section-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(4);
  });

  it("Tabs - Goes to Level 5 Section", async () => {
    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(0);
    wrapper.find("#level-5-section-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(5);
  });

  it("Tabs - Goes to Level 6 Section", async () => {
    expect(wrapper.vm.currentTabIndex).toBe(0);
    wrapper.find("#level-6-section-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.currentTabIndex).toBe(6);
  });

  it("Tabs - Goes to Level 7 Section", async () => {
    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(0);
    wrapper.find("#level-7-section-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(7);
  });

  it("Tabs - Goes to Level 8 Section", async () => {
    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(0);
    wrapper.find("#level-8-section-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(8);
  });

  it("Tabs - Goes to Level 9 Section", async () => {
    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(0);
    wrapper.find("#level-9-section-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(9);
  });

  it("Pagination Arrows - Goes to Next Section", async () => {
    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(0);
    wrapper.find("#next-section-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(1);
  });

  it("Pagination Arrows - Goes to Previous Section", async () => {
    wrapper.vm.currentTabIndex = 1;
    await wrapper.vm.$nextTick();
    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(1);
    wrapper.find("#previous-section-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.previousTabIndex).toBe(1);
    expect(wrapper.vm.currentTabIndex).toBe(0);
  });

  it("Pagination Dots - Goes to Cantrips Section", async () => {
    wrapper.vm.currentTabIndex = 1;
    await wrapper.vm.$nextTick();
    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(1);
    wrapper.find("#cantrips-dot-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.previousTabIndex).toBe(1);
    expect(wrapper.vm.currentTabIndex).toBe(0);
  });

  it("Pagination Dots - Goes to Level 1 Section", async () => {
    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(0);
    wrapper.find("#level-1-dot-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(1);
  });

  it("Pagination Dots - Goes to Level 2 Section", async () => {
    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(0);
    wrapper.find("#level-2-dot-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(2);
  });

  it("Pagination Dots - Goes to Level 3 Section", async () => {
    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(0);
    wrapper.find("#level-3-dot-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(3);
  });

  it("Pagination Dots - Goes to Level 4 Section", async () => {
    expect(wrapper.vm.currentTabIndex).toBe(0);
    wrapper.find("#level-4-dot-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.currentTabIndex).toBe(4);
  });

  it("Pagination Dots - Goes to Level 5 Section", async () => {
    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(0);
    wrapper.find("#level-5-dot-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(5);
  });

  it("Pagination Dots - Goes to Level 6 Section", async () => {
    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(0);
    wrapper.find("#level-6-dot-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(6);
  });

  it("Pagination Dots - Goes to Level 7 Section", async () => {
    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(0);
    wrapper.find("#level-7-dot-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(7);
  });

  it("Pagination Dots - Goes to Level 8 Section", async () => {
    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(0);
    wrapper.find("#level-8-dot-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(8);
  });

  it("Pagination Dots - Goes to Level 9 Section", async () => {
    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(0);
    wrapper.find("#level-9-dot-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.previousTabIndex).toBe(0);
    expect(wrapper.vm.currentTabIndex).toBe(9);
  });
});
