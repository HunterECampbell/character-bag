import Vue from "vue";
import VueRouter from "vue-router";
import store from "@/store/store";

import Login from "@/views/Login.vue";

import CharacterBag from "@/views/CharacterBag.vue";
import Settings from "@/views/Settings.vue";

Vue.use(VueRouter);

const routes = [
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
  {
    path: "/Settings",
    name: "Settings",
    component: Settings,
  },
];

const router = new VueRouter({
  mode: "history",
  base: process.env.BASE_URL,
  routes,
});

router.beforeEach((to, from, next) => {
  let isAuthenticated = store.state.auth.userData.isSignedIn;
  console.log("router", to.name, isAuthenticated);

  if (to.name === "Login" && isAuthenticated) next({ name: "CharacterBag" });
  else if (to.name !== "Login" && !isAuthenticated) next({ name: "Login" });
  else next();
});

export default router;
