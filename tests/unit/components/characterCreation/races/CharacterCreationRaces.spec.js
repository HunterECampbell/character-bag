import { shallowMount, createLocalVue } from "@vue/test-utils";

import CharacterCreationRaces from "@/components/characterCreation/CharacterCreationRaces.vue";

const localVue = createLocalVue();

describe("Character Creation Races Component", () => {
  let wrapper;

  beforeEach(() => {
    wrapper = shallowMount(CharacterCreationRaces, {
      mocks: {
        $t: (msg) => msg,
      },
      localVue,
      stubs: [
        "mdicon",
        "AarakocraIcon",
        "AasimarIcon",
        "BugbearIcon",
        "CentaurIcon",
        "ChangelingIcon",
        "DragonbornIcon",
        "DwarfIcon",
        "ElfIcon",
        "FairyIcon",
        "GenasiIcon",
        "GnomeIcon",
        "GoblinIcon",
        "HalfElfIcon",
        "HalfOrcIcon",
        "HalflingIcon",
        "HobgoblinIcon",
        "HumanIcon",
        "KoboldIcon",
        "LeoninIcon",
        "LizardfolkIcon",
        "MinotaurIcon",
        "OrcIcon",
        "OwlfolkIcon",
        "RabbitfolkIcon",
        "SatyrIcon",
        "TieflingIcon",
        "TritonIcon",
      ],
    });
  });

  it("Snapshot - Default", () => {
    expect(wrapper).toMatchSnapshot();
  });

  it("Custom - Open Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#custom-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it("Custom - Opens Custom Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#custom-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("custom");
  });

  it("Aarakocra - Opens Aarakocra Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#aarakocra-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("aarakocra");
  });

  it("Aasimar - Opens Aasimar Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#aasimar-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("aasimar");
  });

  it("Bugbear - Opens Bugbear Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#bugbear-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("bugbear");
  });

  it("Centaur - Opens Centaur Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#centaur-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("centaur");
  });

  it("Changeling - Opens Changeling Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#changeling-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("changeling");
  });

  it("Dragonborn - Opens Dragonborn Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#dragonborn-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("dragonborn");
  });

  it("Dwarf - Opens Dwarf Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#dwarf-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("dwarf");
  });

  it("Elf - Opens Elf Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#elf-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("elf");
  });

  it("Fairy - Opens Fairy Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#fairy-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("fairy");
  });

  it("Genasi Air - Opens Genasi Air Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#genasi_air-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("genasi_air");
  });

  it("Genasi Earth - Opens Genasi Earth Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#genasi_earth-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("genasi_earth");
  });

  it("Genasi Fire - Opens Genasi Fire Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#genasi_fire-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("genasi_fire");
  });

  it("Genasi Water - Opens Genasi Water Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#genasi_water-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("genasi_water");
  });

  it("Gnome - Opens Gnome Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#gnome-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("gnome");
  });

  it("Goblin - Opens Goblin Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#goblin-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("goblin");
  });

  it("Half-Elf - Opens Half-Elf Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#half_elf-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("half_elf");
  });

  it("Half-Orc - Opens Half-Orc Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#half_orc-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("half_orc");
  });

  it("Halfling - Opens Halfling Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#halfling-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("halfling");
  });

  it("Hobgoblin - Opens Hobgoblin Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#hobgoblin-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("hobgoblin");
  });

  it("Human - Opens Human Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#human-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("human");
  });

  it("Kobold - Opens Kobold Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#kobold-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("kobold");
  });

  it("Leonin - Opens Leonin Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#leonin-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("leonin");
  });

  it("Lizardfolk - Opens Lizardfolk Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#lizardfolk-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("lizardfolk");
  });

  it("Minotaur - Opens Minotaur Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#minotaur-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("minotaur");
  });

  it("Orc - Opens Orc Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#orc-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("orc");
  });

  it("Owlfolk - Opens Owlfolk Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#owlfolk-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("owlfolk");
  });

  it("Rabbitfolk - Opens Rabbitfolk Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#rabbitfolk-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("rabbitfolk");
  });

  it("Satyr - Opens Satyr Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#satyr-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("satyr");
  });

  it("Tiefling - Opens Tiefling Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#tiefling-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("tiefling");
  });

  it("Triton - Opens Triton Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#triton-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("triton");
  });
});
