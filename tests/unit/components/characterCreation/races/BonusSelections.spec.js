import { shallowMount, createLocalVue } from "@vue/test-utils";

import BonusSelections from "@/components/general/BonusSelections.vue";
import racesJSON from "@/dataJSON/racesJSON";

const localVue = createLocalVue();

describe("Bonus Selections Component", () => {
  let wrapper;

  beforeEach(() => {
    wrapper = shallowMount(BonusSelections, {
      mocks: {
        $t: (msg) => msg,
      },
      localVue,
      propsData: {
        racialData: {},
      },
      stubs: ["mdicon"],
    });
  });

  it("Snapshot - Default", () => {
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Custom Race", async () => {
    wrapper.setProps({
      racialData: racesJSON.find((race) => race.id === "custom"),
    });
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Aarakocra", async () => {
    wrapper.setProps({
      racialData: racesJSON.find((race) => race.id === "aarakocra"),
    });
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Aasimar", async () => {
    wrapper.setProps({
      racialData: racesJSON.find((race) => race.id === "aasimar"),
    });
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Bugbear", async () => {
    wrapper.setProps({
      racialData: racesJSON.find((race) => race.id === "bugbear"),
    });
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Centaur", async () => {
    wrapper.setProps({
      racialData: racesJSON.find((race) => race.id === "centaur"),
    });
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Changeling", async () => {
    wrapper.setProps({
      racialData: racesJSON.find((race) => race.id === "changeling"),
    });
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Dragonborn", async () => {
    wrapper.setProps({
      racialData: racesJSON.find((race) => race.id === "dragonborn"),
    });
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Dwarf", async () => {
    wrapper.setProps({
      racialData: racesJSON.find((race) => race.id === "dwarf"),
    });
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Elf", async () => {
    wrapper.setProps({
      racialData: racesJSON.find((race) => race.id === "elf"),
    });
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Fairy", async () => {
    wrapper.setProps({
      racialData: racesJSON.find((race) => race.id === "fairy"),
    });
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Genasi Air", async () => {
    wrapper.setProps({
      racialData: racesJSON.find((race) => race.id === "genasi_air"),
    });
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Genasi Earth", async () => {
    wrapper.setProps({
      racialData: racesJSON.find((race) => race.id === "genasi_earth"),
    });
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Genasi Fire", async () => {
    wrapper.setProps({
      racialData: racesJSON.find((race) => race.id === "genasi_fire"),
    });
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Genasi Water", async () => {
    wrapper.setProps({
      racialData: racesJSON.find((race) => race.id === "genasi_water"),
    });
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Gnome", async () => {
    wrapper.setProps({
      racialData: racesJSON.find((race) => race.id === "gnome"),
    });
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Goblin", async () => {
    wrapper.setProps({
      racialData: racesJSON.find((race) => race.id === "goblin"),
    });
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Half-Elf", async () => {
    wrapper.setProps({
      racialData: racesJSON.find((race) => race.id === "half_elf"),
    });
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Half-Orc", async () => {
    wrapper.setProps({
      racialData: racesJSON.find((race) => race.id === "half_orc"),
    });
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Halfling", async () => {
    wrapper.setProps({
      racialData: racesJSON.find((race) => race.id === "halfling"),
    });
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Hobgoblin", async () => {
    wrapper.setProps({
      racialData: racesJSON.find((race) => race.id === "hobgoblin"),
    });
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Human", async () => {
    wrapper.setProps({
      racialData: racesJSON.find((race) => race.id === "human"),
    });
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Kobold", async () => {
    wrapper.setProps({
      racialData: racesJSON.find((race) => race.id === "kobold"),
    });
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Leonin", async () => {
    wrapper.setProps({
      racialData: racesJSON.find((race) => race.id === "leonin"),
    });
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Lizardfolk", async () => {
    wrapper.setProps({
      racialData: racesJSON.find((race) => race.id === "lizardfolk"),
    });
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Minotaur", async () => {
    wrapper.setProps({
      racialData: racesJSON.find((race) => race.id === "minotaur"),
    });
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Orc", async () => {
    wrapper.setProps({
      racialData: racesJSON.find((race) => race.id === "orc"),
    });
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Owlfolk", async () => {
    wrapper.setProps({
      racialData: racesJSON.find((race) => race.id === "owlfolk"),
    });
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Rabbitfolk", async () => {
    wrapper.setProps({
      racialData: racesJSON.find((race) => race.id === "rabbitfolk"),
    });
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Satyr", async () => {
    wrapper.setProps({
      racialData: racesJSON.find((race) => race.id === "satyr"),
    });
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Tiefling", async () => {
    wrapper.setProps({
      racialData: racesJSON.find((race) => race.id === "tiefling"),
    });
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Triton", async () => {
    wrapper.setProps({
      racialData: racesJSON.find((race) => race.id === "triton"),
    });
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it("Custom - Bonus Validation", async () => {
    wrapper.setProps({
      racialData: racesJSON.find((race) => race.id === "custom"),
    });
    await wrapper.vm.$nextTick();
    wrapper.vm.checkIsValid()
    await wrapper.vm.$nextTick();

    expect(wrapper.emitted('allBonusesSelected')[wrapper.emitted('allBonusesSelected').length - 1]).toEqual([false])

    wrapper.vm.racialData.name = "Test"
    wrapper.vm.checkIsValid()
    await wrapper.vm.$nextTick();

    expect(wrapper.emitted('allBonusesSelected')[wrapper.emitted('allBonusesSelected').length - 1]).toEqual([false])

    wrapper.vm.racialData.name = "Test"
    wrapper.vm.sizes.amount = 0
    wrapper.vm.checkIsValid()
    await wrapper.vm.$nextTick();

    expect(wrapper.emitted('allBonusesSelected')[wrapper.emitted('allBonusesSelected').length - 1]).toEqual([false])

    wrapper.vm.racialData.name = "Test"
    wrapper.vm.sizes.amount = 0
    wrapper.vm.speeds.amount = 0
    wrapper.vm.checkIsValid()
    await wrapper.vm.$nextTick();

    expect(wrapper.emitted('allBonusesSelected')[wrapper.emitted('allBonusesSelected').length - 1]).toEqual([true])
  })
});
