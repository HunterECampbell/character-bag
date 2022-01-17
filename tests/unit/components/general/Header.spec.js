import { shallowMount, createLocalVue } from "@vue/test-utils";
import VueRouter from "vue-router";

import Header from "@/components/general/Header.vue";

import Login from "@/views/Login.vue";
import CharacterBag from "@/views/CharacterBag.vue";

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
      path: "/CharacterBag",
      name: "CharacterBag",
      component: CharacterBag,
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
});
