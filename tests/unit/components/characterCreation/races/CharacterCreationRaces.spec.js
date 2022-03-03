import { shallowMount, createLocalVue } from "@vue/test-utils";

import CharacterCreationRaces from "@/components/characterCreation/CharacterCreationRaces.vue";
import racesJSON from "@/dataJSON/racesJSON";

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
    expect(wrapper.find("#race-data-header").text()).toBe("races.custom");
  });

  it("Aarakocra - Opens Aarakocra Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#aarakocra-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("aarakocra");
    expect(wrapper.find("#race-data-header").text()).toBe("races.aarakocra");
  });

  it("Aasimar - Opens Aasimar Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#aasimar-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("aasimar");
    expect(wrapper.find("#race-data-header").text()).toBe("races.aasimar");
  });

  it("Bugbear - Opens Bugbear Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#bugbear-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("bugbear");
    expect(wrapper.find("#race-data-header").text()).toBe("races.bugbear");
  });

  it("Centaur - Opens Centaur Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#centaur-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("centaur");
    expect(wrapper.find("#race-data-header").text()).toBe("races.centaur");
  });

  it("Changeling - Opens Changeling Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#changeling-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("changeling");
    expect(wrapper.find("#race-data-header").text()).toBe("races.changeling");
  });

  it("Dragonborn - Opens Dragonborn Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#dragonborn-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("dragonborn");
    expect(wrapper.find("#race-data-header").text()).toBe("races.dragonborn");
  });

  it("Dwarf - Opens Dwarf Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#dwarf-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("dwarf");
    expect(wrapper.find("#race-data-header").text()).toBe("races.dwarf");
  });

  it("Elf - Opens Elf Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#elf-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("elf");
    expect(wrapper.find("#race-data-header").text()).toBe("races.elf");
  });

  it("Fairy - Opens Fairy Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#fairy-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("fairy");
    expect(wrapper.find("#race-data-header").text()).toBe("races.fairy");
  });

  it("Genasi Air - Opens Genasi Air Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#genasi_air-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("genasi_air");
    expect(wrapper.find("#race-data-header").text()).toBe("races.genasi_air");
  });

  it("Genasi Earth - Opens Genasi Earth Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#genasi_earth-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("genasi_earth");
    expect(wrapper.find("#race-data-header").text()).toBe("races.genasi_earth");
  });

  it("Genasi Fire - Opens Genasi Fire Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#genasi_fire-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("genasi_fire");
    expect(wrapper.find("#race-data-header").text()).toBe("races.genasi_fire");
  });

  it("Genasi Water - Opens Genasi Water Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#genasi_water-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("genasi_water");
    expect(wrapper.find("#race-data-header").text()).toBe("races.genasi_water");
  });

  it("Gnome - Opens Gnome Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#gnome-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("gnome");
    expect(wrapper.find("#race-data-header").text()).toBe("races.gnome");
  });

  it("Goblin - Opens Goblin Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#goblin-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("goblin");
    expect(wrapper.find("#race-data-header").text()).toBe("races.goblin");
  });

  it("Half-Elf - Opens Half-Elf Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#half_elf-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("half_elf");
    expect(wrapper.find("#race-data-header").text()).toBe("races.half_elf");
  });

  it("Half-Orc - Opens Half-Orc Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#half_orc-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("half_orc");
    expect(wrapper.find("#race-data-header").text()).toBe("races.half_orc");
  });

  it("Halfling - Opens Halfling Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#halfling-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("halfling");
    expect(wrapper.find("#race-data-header").text()).toBe("races.halfling");
  });

  it("Hobgoblin - Opens Hobgoblin Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#hobgoblin-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("hobgoblin");
    expect(wrapper.find("#race-data-header").text()).toBe("races.hobgoblin");
  });

  it("Human - Opens Human Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#human-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("human");
    expect(wrapper.find("#race-data-header").text()).toBe("races.human");
  });

  it("Kobold - Opens Kobold Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#kobold-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("kobold");
    expect(wrapper.find("#race-data-header").text()).toBe("races.kobold");
  });

  it("Leonin - Opens Leonin Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#leonin-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("leonin");
    expect(wrapper.find("#race-data-header").text()).toBe("races.leonin");
  });

  it("Lizardfolk - Opens Lizardfolk Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#lizardfolk-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("lizardfolk");
    expect(wrapper.find("#race-data-header").text()).toBe("races.lizardfolk");
  });

  it("Minotaur - Opens Minotaur Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#minotaur-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("minotaur");
    expect(wrapper.find("#race-data-header").text()).toBe("races.minotaur");
  });

  it("Orc - Opens Orc Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#orc-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("orc");
    expect(wrapper.find("#race-data-header").text()).toBe("races.orc");
  });

  it("Owlfolk - Opens Owlfolk Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#owlfolk-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("owlfolk");
    expect(wrapper.find("#race-data-header").text()).toBe("races.owlfolk");
  });

  it("Rabbitfolk - Opens Rabbitfolk Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#rabbitfolk-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("rabbitfolk");
    expect(wrapper.find("#race-data-header").text()).toBe("races.rabbitfolk");
  });

  it("Satyr - Opens Satyr Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#satyr-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("satyr");
    expect(wrapper.find("#race-data-header").text()).toBe("races.satyr");
  });

  it("Tiefling - Opens Tiefling Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#tiefling-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("tiefling");
    expect(wrapper.find("#race-data-header").text()).toBe("races.tiefling");
  });

  it("Triton - Opens Triton Modal", async () => {
    expect(wrapper.vm.displayedRaceData).toEqual({});
    wrapper.find("#triton-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.displayedRaceData.id).toBe("triton");
    expect(wrapper.find("#race-data-header").text()).toBe("races.triton");
  });

  it("Modal - Closes", async () => {
    expect(wrapper.vm.showRaceData).toBe(false);
    wrapper.find("#triton-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.showRaceData).toBe(true);

    wrapper.find(".close-modal-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.showRaceData).toBe(false);

    wrapper.find("#triton-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.showRaceData).toBe(true);

    wrapper.vm.closeModal();
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.showRaceData).toBe(false);
  });

  it("Modal - Race Selection & Deselection", async () => {
    expect(wrapper.vm.selectedRace).toEqual({});
    expect(wrapper.find("#deselect-character-button-top").exists()).toBe(false);
    for (let i = 0; i < racesJSON.length; i++) {
      expect(
        wrapper.findAll(".race-card").at(i).attributes("disabled")
      ).toBeFalsy();
    }

    wrapper.find("#aarakocra-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(
      wrapper.find("#select-character-button").attributes("disabled")
    ).toBeFalsy();
    expect(wrapper.find("#deselect-character-button").exists()).toBe(false);

    wrapper.find("#select-character-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.selectedRace.id).toBe("aarakocra");
    expect(wrapper.find("#custom-button").attributes("disabled")).toBeTruthy();
    expect(
      wrapper.find("#aarakocra-button").attributes("disabled")
    ).toBeFalsy();
    for (let i = 2; i < racesJSON.length; i++) {
      expect(
        wrapper.findAll(".race-card").at(i).attributes("disabled")
      ).toBeTruthy();
    }
    expect(wrapper.find("#deselect-character-button-top").exists()).toBe(true);
    expect(
      wrapper.emitted("updateRace")[wrapper.emitted("updateRace").length - 1]
    ).toEqual([true]);

    wrapper.find("#deselect-character-button-top").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.selectedRace).toEqual({});
    expect(wrapper.find("#deselect-character-button-top").exists()).toBe(false);
    expect(
      wrapper.emitted("updateRace")[wrapper.emitted("updateRace").length - 1]
    ).toEqual([false]);

    wrapper.find("#aarakocra-button").trigger("click");
    await wrapper.vm.$nextTick();
    wrapper.find("#select-character-button").trigger("click");
    await wrapper.vm.$nextTick();
    wrapper.find("#aarakocra-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.selectedRace.id).toBe("aarakocra");
    expect(wrapper.find("#deselect-character-button").exists()).toBe(true);
    expect(
      wrapper.emitted("updateRace")[wrapper.emitted("updateRace").length - 1]
    ).toEqual([true]);

    wrapper.find("#deselect-character-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.selectedRace).toEqual({});
    for (let i = 0; i < racesJSON.length; i++) {
      expect(
        wrapper.findAll(".race-card").at(i).attributes("disabled")
      ).toBeFalsy();
    }
    expect(
      wrapper.emitted("updateRace")[wrapper.emitted("updateRace").length - 1]
    ).toEqual([false]);

    wrapper.find("#aarakocra-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.find("#deselect-character-button").exists()).toBe(false);

    wrapper.find(".close-modal-button").trigger("click");
    await wrapper.vm.$nextTick();
    wrapper.find("#custom-button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(
      wrapper.find("#select-character-button").attributes("disabled")
    ).toBeTruthy();
  });
});
