import { shallowMount, createLocalVue } from "@vue/test-utils";

import CharacterBagHeader from "@/components/characterBag/CharacterBagHeader.vue";

const localVue = createLocalVue();

describe("Character Bag Header Component", () => {
  let wrapper;

  beforeEach(() => {
    wrapper = shallowMount(CharacterBagHeader, {
      mocks: {
        $t: (msg) => msg,
      },
      localVue,
      propsData: {},
      stubs: ["BagAddCharacterIcon"],
    });
  });

  it("Snapshot - Character Bag Header", () => {
    expect(wrapper).toMatchSnapshot();
  });

  // TODO: Add Button Tests
});
