import { shallowMount, createLocalVue } from "@vue/test-utils";
import VueRouter from "vue-router";

import Header from "@/components/general/Header.vue";

import Login from "@/views/Login.vue";
import SignUp from "@/views/SignUp.vue";
import ForgotPassword from "@/views/ForgotPassword.vue";
import ResetPassword from "@/views/ResetPassword.vue";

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
      path: "/SignUp",
      name: "SignUp",
      component: SignUp,
    },
    {
      path: "/ForgotPassword",
      name: "ForgotPassword",
      component: ForgotPassword,
    },
    {
      path: "/ResetPassword",
      name: "ResetPassword",
      component: ResetPassword,
    },
  ],
});

describe("Header Component", () => {
  let wrapper;

  beforeEach(() => {
    wrapper = shallowMount(Header, {
      mocks: {
        $t: (msg) => msg,
      },
      localVue,
      router,
      stubs: ["BagLogoIcon"],
    });
  });

  it("Snapshot - Header on Login Page", () => {
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Header on Sign Up Page", async () => {
    wrapper.vm.$router.push({ name: "SignUp" });
    await wrapper.vm.$nextTick();
    expect(wrapper.vm.$route.path).toBe("/SignUp");
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Header on Forgot Password Page", async () => {
    wrapper.vm.$router.push({ name: "ForgotPassword" });
    await wrapper.vm.$nextTick();
    expect(wrapper.vm.$route.path).toBe("/ForgotPassword");
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Header on Reset Password Page", async () => {
    wrapper.vm.$router.push({ name: "ResetPassword" });
    await wrapper.vm.$nextTick();
    expect(wrapper.vm.$route.path).toBe("/ResetPassword");
    expect(wrapper).toMatchSnapshot();
  });

  it("Navigation - Sign Up button navigates to Sign Up Page", async () => {
    wrapper.vm.$router.push({ name: "Login" });
    await wrapper.vm.$nextTick();
    expect(wrapper.vm.$route.path).toBe("/");
    wrapper.find("#header-sign-up-button").trigger("click");
    await wrapper.vm.$nextTick();
    expect(wrapper.vm.$route.path).toBe("/SignUp");
  });

  it("Navigation - Login button navigates to Login Page", async () => {
    expect(wrapper.vm.$route.path).toBe("/SignUp");
    wrapper.find("#header-login-button").trigger("click");
    await wrapper.vm.$nextTick();
    expect(wrapper.vm.$route.path).toBe("/");
  });

  it("Navigation - Logo button navigates to Login Page", async () => {
    wrapper.vm.$router.push({ name: "SignUp" });
    await wrapper.vm.$nextTick();
    expect(wrapper.vm.$route.path).toBe("/SignUp");
    wrapper.find("#header-logo-button").trigger("click");
    await wrapper.vm.$nextTick();
    expect(wrapper.vm.$route.path).toBe("/");
  });

  // TODO: Test for settings page
});
