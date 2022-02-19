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
});
