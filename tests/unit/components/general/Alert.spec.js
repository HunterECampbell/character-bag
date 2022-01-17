import { shallowMount, createLocalVue } from "@vue/test-utils";

import Alert from "@/components/general/Alert.vue";

const localVue = createLocalVue();

describe("Alert Component", () => {
  let wrapper;

  beforeEach(() => {
    wrapper = shallowMount(Alert, {
      mocks: {
        $t: (msg) => msg,
      },
      localVue,
      propsData: {
        message: "Unit Test",
        showError: false,
        showSuccess: false,
      },
      stubs: ["mdicon"],
    });
  });

  it("Snapshot - Alert Success", async () => {
    await wrapper.setProps({ showSuccess: true });
    expect(wrapper.vm.showError).toBe(false);
    expect(wrapper.vm.showSuccess).toBe(true);
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Alert Error", async () => {
    await wrapper.setProps({ showError: true });
    expect(wrapper.vm.showError).toBe(true);
    expect(wrapper.vm.showSuccess).toBe(false);
    expect(wrapper).toMatchSnapshot();
  });
});
