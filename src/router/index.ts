import { createRouter, createWebHistory } from 'vue-router';
import { RouteNameOptions, SessionStorageOptions } from '@/types';

import LoginView from '@/views/LoginView.vue';

import CharacterBagView from '@/views/CharacterBagView.vue';
import CharacterSheetView from '@/views/CharacterSheetView.vue';
import SettingsView from '@/views/SettingsView.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: RouteNameOptions.Login,
      component: LoginView,
      alias: ['/sign-up', '/signUp', '/sign-in', '/signIn'],
    },

    {
      path: '/character-bag',
      name: RouteNameOptions.CharacterBag,
      component: CharacterBagView,
    },
    {
      path: '/character-sheet/:characterUUID',
      name: RouteNameOptions.CharacterSheet,
      component: CharacterSheetView,
    },
    // TODO: Need a general settings and character settings
    {
      path: '/settings',
      name: RouteNameOptions.Settings,
      component: SettingsView,
    },
  ],
});

router.beforeEach((to, from, next) => {
  const loggedIn = sessionStorage.getItem(SessionStorageOptions.LoggedIn);

  if ((!to.name || to.name === RouteNameOptions.Login) && loggedIn)
    next({ name: RouteNameOptions.CharacterBag });
  else if ((!to.name || to.name !== RouteNameOptions.Login) && !loggedIn)
    next({ name: RouteNameOptions.Login });
  else next();
});

export default router;
