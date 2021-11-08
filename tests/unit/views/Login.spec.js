import { shallowMount, createLocalVue } from "@vue/test-utils";
import VueRouter from "vue-router";

import Login from "@/views/Login.vue";
import ForgotPassword from "@/views/ForgotPassword.vue";

const localVue = createLocalVue();
localVue.use(VueRouter);
const router = new VueRouter({
  routes: [
    {
      path: "/",
      name: "Login",
      component: Login,
    },
    {
      path: "/ForgotPassword",
      name: "ForgotPassword",
      component: ForgotPassword,
    },
  ],
});

describe("Login Page", () => {
  let wrapper;

  beforeEach(() => {
    wrapper = shallowMount(Login, {
      mocks: {
        $t: (msg) => msg,
      },
      localVue,
      router,
      stubs: ["mdicon", "BagLoginIcon"],
    });
  });

  it("Snapshot - Login Page", () => {
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Show Password", async () => {
    wrapper.vm.showPassword = true;
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Enabled Login Button", async () => {
    wrapper.vm.usernameOrEmail = "test";
    wrapper.vm.password = "test";
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Show Password - Toggles", async () => {
    expect(wrapper.vm.showPassword).toBe(false);
    wrapper.find(".show-password-button").trigger("click");
    await wrapper.vm.$nextTick();
    expect(wrapper.vm.showPassword).toBe(true);
    wrapper.find(".show-password-button").trigger("click");
    await wrapper.vm.$nextTick();
    expect(wrapper.vm.showPassword).toBe(false);
  });

  it("Forgot Password - Navigates to Forgot Password Page", async () => {
    expect(wrapper.vm.$route.path).toBe("/");
    wrapper.find("#forgot-password").trigger("click");
    await wrapper.vm.$nextTick();
    expect(wrapper.vm.$route.path).toBe("/ForgotPassword");
  });

  it("Login Button - Enabled & Disabled", async () => {
    expect(wrapper.find("#login-page-login-button").attributes().disabled).toBe(
      "disabled"
    );
    wrapper.vm.usernameOrEmail = "test";
    wrapper.vm.password = "test";
    await wrapper.vm.$nextTick();
    expect(wrapper.find("#login-page-login-button").attributes().disabled).toBe(
      undefined
    );
  });

  // it("Login Button - Calls Backend", async () => {});
});
