import { shallowMount, createLocalVue } from "@vue/test-utils";

import RaceBonusSelections from "@/components/featuresAndTraits/RaceBonusSelections.vue";
import racesJSON from "@/dataJSON/racesJSON";

const localVue = createLocalVue();

describe("Race Bonus Selections Component", () => {
  let wrapper;

  beforeEach(() => {
    wrapper = shallowMount(RaceBonusSelections, {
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
    wrapper.vm.checkIsValid();
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.racialData.name).toBe("");
    expect(wrapper.vm.sizes.amount).toBeGreaterThan(0);
    expect(wrapper.vm.speeds.amount).toBeGreaterThan(0);
    expect(
      wrapper.emitted("allBonusesSelected")[
        wrapper.emitted("allBonusesSelected").length - 1
      ]
    ).toEqual([false]);

    wrapper.vm.racialData.name = "Test";
    wrapper.vm.checkIsValid();
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.racialData.name).toBe("Test");
    expect(wrapper.vm.sizes.amount).toBeGreaterThan(0);
    expect(wrapper.vm.speeds.amount).toBeGreaterThan(0);
    expect(
      wrapper.emitted("allBonusesSelected")[
        wrapper.emitted("allBonusesSelected").length - 1
      ]
    ).toEqual([false]);

    wrapper.vm.racialData.name = "Test";
    wrapper.vm.sizes.amount = 0;
    wrapper.vm.checkIsValid();
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.racialData.name).toBe("Test");
    expect(wrapper.vm.sizes.amount).toBe(0);
    expect(wrapper.vm.speeds.amount).toBeGreaterThan(0);
    expect(
      wrapper.emitted("allBonusesSelected")[
        wrapper.emitted("allBonusesSelected").length - 1
      ]
    ).toEqual([false]);

    wrapper.vm.racialData.name = "Test";
    wrapper.vm.sizes.amount = 0;
    wrapper.vm.speeds.amount = 0;
    wrapper.vm.checkIsValid();
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.racialData.name).toBe("Test");
    expect(wrapper.vm.sizes.amount).toBe(0);
    expect(wrapper.vm.speeds.amount).toBe(0);
    expect(
      wrapper.emitted("allBonusesSelected")[
        wrapper.emitted("allBonusesSelected").length - 1
      ]
    ).toEqual([true]);
  });

  it("Custom - Disable Bonus Buttons", async () => {
    wrapper.setProps({
      racialData: {
        id: "custom",
        name: "",
        bonuses: {
          sizes: {
            choices: [1, 2],
            amount: 1,
            selected: [],
          },
          speeds: {
            choices: [1, 2],
            amount: 1,
            selected: [],
          },
        },
      },
    });
    await wrapper.vm.$nextTick();
    wrapper.vm.checkIsValid();
    await wrapper.vm.$nextTick();

    expect(wrapper.find("#size-bonus-0").attributes("disabled")).toBeFalsy();
    expect(wrapper.find("#size-bonus-1").attributes("disabled")).toBeFalsy();
    expect(wrapper.find("#speed-bonus-0").attributes("disabled")).toBeFalsy();
    expect(wrapper.find("#speed-bonus-1").attributes("disabled")).toBeFalsy();

    wrapper.find("#size-bonus-0").trigger("click");
    await wrapper.vm.$nextTick();
    wrapper.find("#speed-bonus-0").trigger("click");
    await wrapper.vm.$nextTick();
    wrapper.vm.checkIsValid();
    await wrapper.vm.$nextTick();

    expect(wrapper.find("#size-bonus-0").attributes("disabled")).toBeFalsy();
    expect(wrapper.find("#size-bonus-1").attributes("disabled")).toBeTruthy();
    expect(wrapper.find("#speed-bonus-0").attributes("disabled")).toBeFalsy();
    expect(wrapper.find("#speed-bonus-1").attributes("disabled")).toBeTruthy();
  });

  it("Non-Custom Races - Bonus Validation", async () => {
    wrapper.setProps({
      racialData: {
        bonuses: {
          stats: {
            amount: 1,
          },
          skills: {
            amount: 1,
          },
          proficiencies: {
            amount: 1,
          },
          artisanTools: {
            amount: 1,
          },
          gamingSets: {
            amount: 1,
          },
          resistances: {
            amount: 1,
          },
          languages: {
            amount: 1,
          },
          general: {
            amount: 1,
          },
        },
      },
    });
    await wrapper.vm.$nextTick();
    wrapper.vm.checkIsValid();
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.stats.amount).toBeGreaterThan(0);
    expect(wrapper.vm.skills.amount).toBeGreaterThan(0);
    expect(wrapper.vm.proficiencies.amount).toBeGreaterThan(0);
    expect(wrapper.vm.artisanTools.amount).toBeGreaterThan(0);
    expect(wrapper.vm.gamingSets.amount).toBeGreaterThan(0);
    expect(wrapper.vm.resistances.amount).toBeGreaterThan(0);
    expect(wrapper.vm.languages.amount).toBeGreaterThan(0);
    expect(wrapper.vm.general.amount).toBeGreaterThan(0);
    expect(
      wrapper.emitted("allBonusesSelected")[
        wrapper.emitted("allBonusesSelected").length - 1
      ]
    ).toEqual([false]);

    wrapper.vm.stats.amount = 0;
    wrapper.vm.checkIsValid();
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.stats.amount).toBe(0);
    expect(wrapper.vm.skills.amount).toBeGreaterThan(0);
    expect(wrapper.vm.proficiencies.amount).toBeGreaterThan(0);
    expect(wrapper.vm.artisanTools.amount).toBeGreaterThan(0);
    expect(wrapper.vm.gamingSets.amount).toBeGreaterThan(0);
    expect(wrapper.vm.resistances.amount).toBeGreaterThan(0);
    expect(wrapper.vm.languages.amount).toBeGreaterThan(0);
    expect(wrapper.vm.general.amount).toBeGreaterThan(0);
    expect(
      wrapper.emitted("allBonusesSelected")[
        wrapper.emitted("allBonusesSelected").length - 1
      ]
    ).toEqual([false]);

    wrapper.vm.stats.amount = 0;
    wrapper.vm.skills.amount = 0;
    wrapper.vm.checkIsValid();
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.stats.amount).toBe(0);
    expect(wrapper.vm.skills.amount).toBe(0);
    expect(wrapper.vm.proficiencies.amount).toBeGreaterThan(0);
    expect(wrapper.vm.artisanTools.amount).toBeGreaterThan(0);
    expect(wrapper.vm.gamingSets.amount).toBeGreaterThan(0);
    expect(wrapper.vm.resistances.amount).toBeGreaterThan(0);
    expect(wrapper.vm.languages.amount).toBeGreaterThan(0);
    expect(wrapper.vm.general.amount).toBeGreaterThan(0);
    expect(
      wrapper.emitted("allBonusesSelected")[
        wrapper.emitted("allBonusesSelected").length - 1
      ]
    ).toEqual([false]);

    wrapper.vm.stats.amount = 0;
    wrapper.vm.skills.amount = 0;
    wrapper.vm.proficiencies.amount = 0;
    wrapper.vm.checkIsValid();
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.stats.amount).toBe(0);
    expect(wrapper.vm.skills.amount).toBe(0);
    expect(wrapper.vm.proficiencies.amount).toBe(0);
    expect(wrapper.vm.artisanTools.amount).toBeGreaterThan(0);
    expect(wrapper.vm.gamingSets.amount).toBeGreaterThan(0);
    expect(wrapper.vm.resistances.amount).toBeGreaterThan(0);
    expect(wrapper.vm.languages.amount).toBeGreaterThan(0);
    expect(wrapper.vm.general.amount).toBeGreaterThan(0);
    expect(
      wrapper.emitted("allBonusesSelected")[
        wrapper.emitted("allBonusesSelected").length - 1
      ]
    ).toEqual([false]);

    wrapper.vm.stats.amount = 0;
    wrapper.vm.skills.amount = 0;
    wrapper.vm.proficiencies.amount = 0;
    wrapper.vm.artisanTools.amount = 0;
    wrapper.vm.checkIsValid();
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.stats.amount).toBe(0);
    expect(wrapper.vm.skills.amount).toBe(0);
    expect(wrapper.vm.proficiencies.amount).toBe(0);
    expect(wrapper.vm.artisanTools.amount).toBe(0);
    expect(wrapper.vm.gamingSets.amount).toBeGreaterThan(0);
    expect(wrapper.vm.resistances.amount).toBeGreaterThan(0);
    expect(wrapper.vm.languages.amount).toBeGreaterThan(0);
    expect(wrapper.vm.general.amount).toBeGreaterThan(0);
    expect(
      wrapper.emitted("allBonusesSelected")[
        wrapper.emitted("allBonusesSelected").length - 1
      ]
    ).toEqual([false]);

    wrapper.vm.stats.amount = 0;
    wrapper.vm.skills.amount = 0;
    wrapper.vm.proficiencies.amount = 0;
    wrapper.vm.artisanTools.amount = 0;
    wrapper.vm.gamingSets.amount = 0;
    wrapper.vm.checkIsValid();
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.stats.amount).toBe(0);
    expect(wrapper.vm.skills.amount).toBe(0);
    expect(wrapper.vm.proficiencies.amount).toBe(0);
    expect(wrapper.vm.artisanTools.amount).toBe(0);
    expect(wrapper.vm.gamingSets.amount).toBe(0);
    expect(wrapper.vm.resistances.amount).toBeGreaterThan(0);
    expect(wrapper.vm.languages.amount).toBeGreaterThan(0);
    expect(wrapper.vm.general.amount).toBeGreaterThan(0);
    expect(
      wrapper.emitted("allBonusesSelected")[
        wrapper.emitted("allBonusesSelected").length - 1
      ]
    ).toEqual([false]);

    wrapper.vm.stats.amount = 0;
    wrapper.vm.skills.amount = 0;
    wrapper.vm.proficiencies.amount = 0;
    wrapper.vm.artisanTools.amount = 0;
    wrapper.vm.gamingSets.amount = 0;
    wrapper.vm.resistances.amount = 0;
    wrapper.vm.checkIsValid();
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.stats.amount).toBe(0);
    expect(wrapper.vm.skills.amount).toBe(0);
    expect(wrapper.vm.proficiencies.amount).toBe(0);
    expect(wrapper.vm.artisanTools.amount).toBe(0);
    expect(wrapper.vm.gamingSets.amount).toBe(0);
    expect(wrapper.vm.resistances.amount).toBe(0);
    expect(wrapper.vm.languages.amount).toBeGreaterThan(0);
    expect(wrapper.vm.general.amount).toBeGreaterThan(0);
    expect(
      wrapper.emitted("allBonusesSelected")[
        wrapper.emitted("allBonusesSelected").length - 1
      ]
    ).toEqual([false]);

    wrapper.vm.stats.amount = 0;
    wrapper.vm.skills.amount = 0;
    wrapper.vm.proficiencies.amount = 0;
    wrapper.vm.artisanTools.amount = 0;
    wrapper.vm.gamingSets.amount = 0;
    wrapper.vm.resistances.amount = 0;
    wrapper.vm.languages.amount = 0;
    wrapper.vm.checkIsValid();
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.stats.amount).toBe(0);
    expect(wrapper.vm.skills.amount).toBe(0);
    expect(wrapper.vm.proficiencies.amount).toBe(0);
    expect(wrapper.vm.artisanTools.amount).toBe(0);
    expect(wrapper.vm.gamingSets.amount).toBe(0);
    expect(wrapper.vm.resistances.amount).toBe(0);
    expect(wrapper.vm.languages.amount).toBe(0);
    expect(wrapper.vm.general.amount).toBeGreaterThan(0);
    expect(
      wrapper.emitted("allBonusesSelected")[
        wrapper.emitted("allBonusesSelected").length - 1
      ]
    ).toEqual([false]);

    wrapper.vm.stats.amount = 0;
    wrapper.vm.skills.amount = 0;
    wrapper.vm.proficiencies.amount = 0;
    wrapper.vm.artisanTools.amount = 0;
    wrapper.vm.gamingSets.amount = 0;
    wrapper.vm.resistances.amount = 0;
    wrapper.vm.languages.amount = 0;
    wrapper.vm.general.amount = 0;
    wrapper.vm.checkIsValid();
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.stats.amount).toBe(0);
    expect(wrapper.vm.skills.amount).toBe(0);
    expect(wrapper.vm.proficiencies.amount).toBe(0);
    expect(wrapper.vm.artisanTools.amount).toBe(0);
    expect(wrapper.vm.gamingSets.amount).toBe(0);
    expect(wrapper.vm.resistances.amount).toBe(0);
    expect(wrapper.vm.languages.amount).toBe(0);
    expect(wrapper.vm.general.amount).toBe(0);
    expect(
      wrapper.emitted("allBonusesSelected")[
        wrapper.emitted("allBonusesSelected").length - 1
      ]
    ).toEqual([true]);
  });

  it("Non-Custom Races - Disable Bonus Buttons", async () => {
    wrapper.setProps({
      racialData: {
        id: "test",
        bonuses: {
          stats: {
            choices: ["unit", "test"],
            amount: 1,
            selected: {},
          },
          skills: {
            choices: ["unit", "test"],
            amount: 1,
            selected: {},
          },
          proficiencies: {
            choices: [1, 2],
            amount: 1,
            selected: [],
          },
          artisanTools: {
            choices: [1, 2],
            amount: 1,
            selected: [],
          },
          gamingSets: {
            choices: [1, 2],
            amount: 1,
            selected: [],
          },
          resistances: {
            choices: [1, 2],
            amount: 1,
            selected: [],
          },
          languages: {
            choices: [1, 2],
            amount: 1,
            selected: [],
          },
          general: {
            choices: [1, 2],
            amount: 1,
            selected: [],
          },
        },
      },
    });
    await wrapper.vm.$nextTick();
    wrapper.vm.checkIsValid();
    await wrapper.vm.$nextTick();

    expect(wrapper.find("#stat-bonus-0.disabled").exists()).toBe(false);
    expect(
      wrapper.find("#stat-bonus-0 .minus-button").attributes("disabled")
    ).toBeTruthy();
    expect(
      wrapper.find("#stat-bonus-0 .plus-button").attributes("disabled")
    ).toBeFalsy();
    expect(wrapper.find("#stat-bonus-1.disabled").exists()).toBe(false);
    expect(
      wrapper.find("#stat-bonus-1 .minus-button").attributes("disabled")
    ).toBeTruthy();
    expect(
      wrapper.find("#stat-bonus-1 .plus-button").attributes("disabled")
    ).toBeFalsy();
    expect(wrapper.find("#skill-bonus-0.disabled").exists()).toBe(false);
    expect(
      wrapper.find("#skill-bonus-0 .minus-button").attributes("disabled")
    ).toBeTruthy();
    expect(
      wrapper.find("#skill-bonus-0 .plus-button").attributes("disabled")
    ).toBeFalsy();
    expect(wrapper.find("#skill-bonus-1.disabled").exists()).toBe(false);
    expect(
      wrapper.find("#skill-bonus-1 .minus-button").attributes("disabled")
    ).toBeTruthy();
    expect(
      wrapper.find("#skill-bonus-1 .plus-button").attributes("disabled")
    ).toBeFalsy();
    expect(
      wrapper.find("#proficiency-bonus-0").attributes("disabled")
    ).toBeFalsy();
    expect(
      wrapper.find("#proficiency-bonus-1").attributes("disabled")
    ).toBeFalsy();
    expect(
      wrapper.find("#artisan-tool-bonus-0").attributes("disabled")
    ).toBeFalsy();
    expect(
      wrapper.find("#artisan-tool-bonus-1").attributes("disabled")
    ).toBeFalsy();
    expect(
      wrapper.find("#gaming-set-bonus-0").attributes("disabled")
    ).toBeFalsy();
    expect(
      wrapper.find("#gaming-set-bonus-1").attributes("disabled")
    ).toBeFalsy();
    expect(
      wrapper.find("#resistance-bonus-0").attributes("disabled")
    ).toBeFalsy();
    expect(
      wrapper.find("#resistance-bonus-1").attributes("disabled")
    ).toBeFalsy();
    expect(
      wrapper.find("#language-bonus-0").attributes("disabled")
    ).toBeFalsy();
    expect(
      wrapper.find("#language-bonus-1").attributes("disabled")
    ).toBeFalsy();
    expect(wrapper.find("#general-bonus-0").attributes("disabled")).toBeFalsy();
    expect(wrapper.find("#general-bonus-1").attributes("disabled")).toBeFalsy();

    wrapper.find("#stat-bonus-0 .plus-button").trigger("click");
    await wrapper.vm.$nextTick();
    wrapper.find("#skill-bonus-0 .plus-button").trigger("click");
    await wrapper.vm.$nextTick();
    wrapper.find("#proficiency-bonus-0").trigger("click");
    await wrapper.vm.$nextTick();
    wrapper.find("#artisan-tool-bonus-0").trigger("click");
    await wrapper.vm.$nextTick();
    wrapper.find("#gaming-set-bonus-0").trigger("click");
    await wrapper.vm.$nextTick();
    wrapper.find("#resistance-bonus-0").trigger("click");
    await wrapper.vm.$nextTick();
    wrapper.find("#language-bonus-0").trigger("click");
    await wrapper.vm.$nextTick();
    wrapper.find("#general-bonus-0").trigger("click");
    await wrapper.vm.$nextTick();
    wrapper.vm.checkIsValid();
    await wrapper.vm.$nextTick();

    expect(wrapper.find("#stat-bonus-0.disabled").exists()).toBe(false);
    expect(
      wrapper.find("#stat-bonus-0 .minus-button").attributes("disabled")
    ).toBeFalsy();
    expect(
      wrapper.find("#stat-bonus-0 .plus-button").attributes("disabled")
    ).toBeTruthy();
    expect(wrapper.find("#stat-bonus-1.disabled").exists()).toBe(true);
    expect(
      wrapper.find("#stat-bonus-1 .minus-button").attributes("disabled")
    ).toBeTruthy();
    expect(
      wrapper.find("#stat-bonus-1 .plus-button").attributes("disabled")
    ).toBeTruthy();
    expect(wrapper.find("#skill-bonus-0.disabled").exists()).toBe(false);
    expect(
      wrapper.find("#skill-bonus-0 .minus-button").attributes("disabled")
    ).toBeFalsy();
    expect(
      wrapper.find("#skill-bonus-0 .plus-button").attributes("disabled")
    ).toBeTruthy();
    expect(wrapper.find("#skill-bonus-1.disabled").exists()).toBe(true);
    expect(
      wrapper.find("#skill-bonus-1 .minus-button").attributes("disabled")
    ).toBeTruthy();
    expect(
      wrapper.find("#skill-bonus-1 .plus-button").attributes("disabled")
    ).toBeTruthy();
    expect(
      wrapper.find("#proficiency-bonus-0").attributes("disabled")
    ).toBeFalsy();
    expect(
      wrapper.find("#proficiency-bonus-1").attributes("disabled")
    ).toBeTruthy();
    expect(
      wrapper.find("#artisan-tool-bonus-0").attributes("disabled")
    ).toBeFalsy();
    expect(
      wrapper.find("#artisan-tool-bonus-1").attributes("disabled")
    ).toBeTruthy();
    expect(
      wrapper.find("#gaming-set-bonus-0").attributes("disabled")
    ).toBeFalsy();
    expect(
      wrapper.find("#gaming-set-bonus-1").attributes("disabled")
    ).toBeTruthy();
    expect(
      wrapper.find("#resistance-bonus-0").attributes("disabled")
    ).toBeFalsy();
    expect(
      wrapper.find("#resistance-bonus-1").attributes("disabled")
    ).toBeTruthy();
    expect(
      wrapper.find("#language-bonus-0").attributes("disabled")
    ).toBeFalsy();
    expect(
      wrapper.find("#language-bonus-1").attributes("disabled")
    ).toBeTruthy();
    expect(wrapper.find("#general-bonus-0").attributes("disabled")).toBeFalsy();
    expect(
      wrapper.find("#general-bonus-1").attributes("disabled")
    ).toBeTruthy();
  });
});
