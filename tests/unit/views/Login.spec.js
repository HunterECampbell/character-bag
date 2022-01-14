import { shallowMount, createLocalVue } from "@vue/test-utils";

import Login from "@/views/Login.vue";

const localVue = createLocalVue();

describe("Login Page", () => {
  let wrapper;

  beforeEach(() => {
    wrapper = shallowMount(Login, {
      mocks: {
        $t: (msg) => msg,
      },
      localVue,
      stubs: ["mdicon", "BagLoginIcon"],
    });
  });

  it("Snapshot - Login Page", () => {
    expect(wrapper).toMatchSnapshot();
  });
});
