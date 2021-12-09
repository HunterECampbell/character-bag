import { shallowMount, createLocalVue } from "@vue/test-utils";

import Settings from "@/views/Settings.vue";

const localVue = createLocalVue();

describe("Settings Page", () => {
  let wrapper;

  beforeEach(() => {
    wrapper = shallowMount(Settings, {
      mocks: {
        $t: (msg) => msg,
      },
      localVue,
      stubs: [],
    });
  });

  it("Snapshot - Settings Page", () => {
    expect(wrapper).toMatchSnapshot();
  });
});
