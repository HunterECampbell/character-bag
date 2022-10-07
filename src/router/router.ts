import { createRouter, createWebHistory } from 'vue-router';

// import Login from '@/views/Login.vue';

import ArmorView from '../views/ArmorView.vue';
import CharacterBagView from '../views/CharacterBagView.vue';
// import CharacterCreation from "../views/CharacterCreation.vue";
import DefeatedCreaturesView from '../views/DefeatedCreaturesView.vue';
import FeaturesAndTraitsView from '../views/FeaturesAndTraitsView.vue';
import InventoryView from '../views/InventoryView.vue';
import JournalView from '../views/JournalView.vue';
import NotesView from '../views/NotesView.vue';
// import Settings from "../views/Settings.vue";
// import SpellLibrary from "../views/SpellLibrary.vue";
import SpellsView from '../views/SpellsView.vue';
import StatsView from '../views/StatsView.vue';
import TreasureView from '../views/TreasureView.vue';
import WeaponsView from '../views/WeaponsView.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    // {
    //   path: '/',
    //   name: 'Login',
    //   component: Login,
    // },
    {
      path: '/Armor',
      name: 'ArmorView',
      component: ArmorView,
    },
    {
      path: '/CharacterBag',
      name: 'CharacterBagView',
      component: CharacterBagView,
    },
    // {
    //   path: "/CharacterCreation",
    //   name: "CharacterCreation",
    //   component: CharacterCreation,
    // },
    {
      path: '/DefeatedCreatures',
      name: 'DefeatedCreaturesView',
      component: DefeatedCreaturesView,
    },
    {
      path: '/FeaturesAndTraits',
      name: 'FeaturesAndTraitsView',
      component: FeaturesAndTraitsView,
    },
    {
      path: '/Inventory',
      name: 'InventoryView',
      component: InventoryView,
    },
    {
      path: '/Journal',
      name: 'JournalView',
      component: JournalView,
    },
    {
      path: '/Notes',
      name: 'NotesView',
      component: NotesView,
    },
    // {
    //   path: "/Settings",
    //   name: "Settings",
    //   component: Settings,
    // },
    // {
    //   path: "/SpellLibrary",
    //   name: "SpellLibrary",
    //   component: SpellLibrary,
    // },
    {
      path: '/Spells',
      name: 'SpellsView',
      component: SpellsView,
    },
    {
      path: '/Stats',
      name: 'StatsView',
      component: StatsView,
    },
    {
      path: '/Treasure',
      name: 'TreasureView',
      component: TreasureView,
    },
    {
      path: '/Weapons',
      name: 'WeaponsView',
      component: WeaponsView,
    },
  ],
});

// router.beforeEach((to, from, next) => {
//   const loggedIn = localStorage.getItem('isSignedIn') === 'true';

//   if ((!to.name || to.name === 'Login') && loggedIn) next({ name: 'CharacterBag' });
//   else if ((!to.name || to.name !== 'Login') && !loggedIn) next({ name: 'Login' });
//   else next();
// });

export default router;
