import { shallowMount, createLocalVue } from "@vue/test-utils";
import VueRouter from "vue-router";

import Header from "@/components/general/Header.vue";

import Login from "@/views/Login.vue";

const localVue = createLocalVue();
localVue.use(VueRouter);
const router = new VueRouter({
  routes: [
    {
      path: "/",
      name: "Login",
      component: Login,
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

  // TODO: Make test
  // it("Logout - Logout button calls logout function", async () => {
  //   wrapper.find("#header-logout-button").trigger("click");
  // });

  it("Navigation - Logo button navigates to Login Page", async () => {
    // TODO: Redo
    // wrapper.vm.$router.push({ name: "SignUp" });
    // await wrapper.vm.$nextTick();
    // expect(wrapper.vm.$route.path).toBe("/SignUp");
    // wrapper.find("#header-logo-button").trigger("click");
    // await wrapper.vm.$nextTick();
    // expect(wrapper.vm.$route.path).toBe("/");
  });

  // TODO: Test for settings page
});
