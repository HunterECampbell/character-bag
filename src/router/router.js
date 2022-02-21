import Vue from "vue";
import VueRouter from "vue-router";

import Login from "@/views/Login.vue";

import Armor from "@/views/Armor.vue";
import CharacterBag from "@/views/CharacterBag.vue";
import CharacterCreation from "@/views/CharacterCreation.vue";
import DefeatedCreatures from "@/views/DefeatedCreatures.vue";
import FeaturesAndTraits from "@/views/FeaturesAndTraits.vue";
import Inventory from "@/views/Inventory.vue";
import Journal from "@/views/Journal.vue";
import Notes from "@/views/Notes.vue";
import Settings from "@/views/Settings.vue";
import SpellLibrary from "@/views/SpellLibrary.vue";
import Spells from "@/views/Spells.vue";
import Stats from "@/views/Stats.vue";
import Treasure from "@/views/Treasure.vue";
import Weapons from "@/views/Weapons.vue";

Vue.use(VueRouter);

const routes = [
  {
    path: "/",
    name: "Login",
    component: Login,
  },
  {
    path: "/Armor",
    name: "Armor",
    component: Armor,
  },
  {
    path: "/CharacterBag",
    name: "CharacterBag",
    component: CharacterBag,
  },
  {
    path: "/CharacterCreation",
    name: "CharacterCreation",
    component: CharacterCreation,
  },
  {
    path: "/DefeatedCreatures",
    name: "DefeatedCreatures",
    component: DefeatedCreatures,
  },
  {
    path: "/FeaturesAndTraits",
    name: "FeaturesAndTraits",
    component: FeaturesAndTraits,
  },
  {
    path: "/Inventory",
    name: "Inventory",
    component: Inventory,
  },
  {
    path: "/Journal",
    name: "Journal",
    component: Journal,
  },
  {
    path: "/Notes",
    name: "Notes",
    component: Notes,
  },
  {
    path: "/Settings",
    name: "Settings",
    component: Settings,
  },
  {
    path: "/SpellLibrary",
    name: "SpellLibrary",
    component: SpellLibrary,
  },
  {
    path: "/Spells",
    name: "Spells",
    component: Spells,
  },
  {
    path: "/Stats",
    name: "Stats",
    component: Stats,
  },
  {
    path: "/Treasure",
    name: "Treasure",
    component: Treasure,
  },
  {
    path: "/Weapons",
    name: "Weapons",
    component: Weapons,
  },
];

const router = new VueRouter({
  mode: "history",
  base: process.env.BASE_URL,
  routes,
});

router.beforeEach((to, from, next) => {
  let isAuthenticated = localStorage.getItem("isSignedIn");

  if ((!to.name || to.name === "Login") && isAuthenticated)
    next({ name: "CharacterBag" });
  else if ((!to.name || to.name !== "Login") && !isAuthenticated)
    next({ name: "Login" });
  else next();
});

export default router;
