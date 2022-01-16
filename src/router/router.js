import Vue from "vue";
import VueRouter from "vue-router";
const { OAuth2Client } = require("google-auth-library");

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

const client = new OAuth2Client(process.env.VUE_APP_GOOGLE_CLIENT_ID);
async function verify() {
  try {
    const ticket = await client.verifyIdToken({
      idToken: localStorage.characterBagToken,
      audience: process.env.VUE_APP_GOOGLE_CLIENT_ID,
    });
    const payload = ticket.getPayload();
    if (payload) return true;
  } catch (error) {
    return false;
  }
  // const userid = payload["sub"]; // TODO: Send to backend for DB - Include username and email - Do this on login, not routing
}

router.beforeEach(async (to, from, next) => {
  // TODO: Prevent login page if authenticated
  const isAuthenticated = await verify();
  if (to.name === "Login" && isAuthenticated) next({ name: "CharacterBag" });
  else if (to.name !== "Login" && !isAuthenticated) next({ name: "Login" });
  else next();
});

export default router;
