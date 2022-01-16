import Vue from "vue";
import VueRouter from "vue-router";
// const { OAuth2Client } = require("google-auth-library");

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
  let isAuthenticated = false;

  window.addEventListener("load", function () {
    const auth2 = window.gapi.auth2.getAuthInstance();
    isAuthenticated = auth2.isSignedIn.Mb;
  });

  if (to.name === "Login" && isAuthenticated) next({ name: "CharacterBag" });
  else if (to.name !== "Login" && !isAuthenticated) next({ name: "Login" });
  else next();
});

export default router;
