import { shallowMount, createLocalVue } from "@vue/test-utils";

import ClassFeatures from "@/components/featuresAndTraits/ClassFeatures.vue";
import classesJSON from "@/dataJSON/classesJSON";

const localVue = createLocalVue();

describe("Class Features Component", () => {
  let wrapper;

  beforeEach(() => {
    wrapper = shallowMount(ClassFeatures, {
      mocks: {
        $t: (msg) => msg,
      },
      localVue,
      propsData: {
        classData: {},
      },
      stubs: [],
    });
  });

  it("Snapshot - Default", () => {
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Barbarian", async () => {
    wrapper.setProps({
      classData: classesJSON.find(
        (individualClass) => individualClass.id === "barbarian"
      ),
    });
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Bard", async () => {
    wrapper.setProps({
      classData: classesJSON.find(
        (individualClass) => individualClass.id === "bard"
      ),
    });
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Cleric", async () => {
    wrapper.setProps({
      classData: classesJSON.find(
        (individualClass) => individualClass.id === "cleric"
      ),
    });
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Druid", async () => {
    wrapper.setProps({
      classData: classesJSON.find(
        (individualClass) => individualClass.id === "druid"
      ),
    });
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Fighter", async () => {
    wrapper.setProps({
      classData: classesJSON.find(
        (individualClass) => individualClass.id === "fighter"
      ),
    });
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Monk", async () => {
    wrapper.setProps({
      classData: classesJSON.find(
        (individualClass) => individualClass.id === "monk"
      ),
    });
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Paladin", async () => {
    wrapper.setProps({
      classData: classesJSON.find(
        (individualClass) => individualClass.id === "paladin"
      ),
    });
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Ranger", async () => {
    wrapper.setProps({
      classData: classesJSON.find(
        (individualClass) => individualClass.id === "ranger"
      ),
    });
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Rogue", async () => {
    wrapper.setProps({
      classData: classesJSON.find(
        (individualClass) => individualClass.id === "rogue"
      ),
    });
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Sorcerer", async () => {
    wrapper.setProps({
      classData: classesJSON.find(
        (individualClass) => individualClass.id === "sorcerer"
      ),
    });
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Warlock", async () => {
    wrapper.setProps({
      classData: classesJSON.find(
        (individualClass) => individualClass.id === "warlock"
      ),
    });
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Wizard", async () => {
    wrapper.setProps({
      classData: classesJSON.find(
        (individualClass) => individualClass.id === "wizard"
      ),
    });
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });
});
