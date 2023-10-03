import { createRouter, createWebHistory } from 'vue-router';
import { RouteNameOptions, SessionStorageOptions } from '@/types';

import WelcomeView from '@/views/WelcomeView.vue';

import LoginView from '@/views/LoginView.vue';

import PrivacyPolicyView from '@/views/PrivacyPolicyView.vue';
import TermsAndConditionsView from '@/views/TermsAndConditionsView.vue';
import ContactUsView from '@/views/ContactUsView.vue';

import CharacterBagView from '@/views/CharacterBagView.vue';
import CharacterSheetView from '@/views/characterSheet/CharacterSheetView.vue';
import CharacterDetailsView from '@/views/characterSheet/CharacterDetailsView.vue';
import CombatView from '@/views/characterSheet/CombatView.vue';
import SkillsAndAttributesView from '@/views/characterSheet/SkillsAndAttributesView.vue';
import InventoryView from '@/views/characterSheet/InventoryView.vue';
import NotesView from '@/views/characterSheet/NotesView.vue';
import SettingsView from '@/views/SettingsView.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: RouteNameOptions.Welcome,
      component: WelcomeView,
      meta: { requiresUnauth: true },
    },

    {
      path: '/login',
      name: RouteNameOptions.Login,
      component: LoginView,
      meta: { requiresUnauth: true },
    },

    {
      path: '/privacy-policy',
      name: RouteNameOptions.PrivacyPolicy,
      component: PrivacyPolicyView,
      meta: { requiresAuth: false },
    },
    {
      path: '/terms-and-conditions',
      name: RouteNameOptions.TermsAndConditions,
      component: TermsAndConditionsView,
      meta: { requiresAuth: false },
    },
    {
      path: '/contact-us',
      name: RouteNameOptions.ContactUs,
      component: ContactUsView,
      meta: { requiresAuth: false },
    },

    {
      path: '/character-bag',
      name: RouteNameOptions.CharacterBag,
      component: CharacterBagView,
      meta: { requiresAuth: true },
    },
    {
      path: '/character-sheet/:characterUUID',
      name: RouteNameOptions.CharacterSheet,
      component: CharacterSheetView,
      meta: { requiresAuth: true },
      children: [
        {
          path: 'character-details',
          name: RouteNameOptions.CharacterDetails,
          component: CharacterDetailsView,
        },
        {
          path: 'combat',
          name: RouteNameOptions.Combat,
          component: CombatView,
        },
        {
          path: 'skills-and-attributes',
          name: RouteNameOptions.SkillsAndAttributes,
          component: SkillsAndAttributesView,
        },
        {
          path: 'inventory',
          name: RouteNameOptions.Inventory,
          component: InventoryView,
        },
        {
          path: 'notes',
          name: RouteNameOptions.Notes,
          component: NotesView,
        },
      ],
    },
    // TODO: Need a general settings and character settings
    {
      path: '/settings',
      name: RouteNameOptions.Settings,
      component: SettingsView,
      meta: { requiresAuth: true },
    },

    {
      path: '/:catchAll(.*)',
      redirect: '/',
    },
  ],
});

router.beforeEach((to, from, next) => {
  const loggedIn = sessionStorage.getItem(SessionStorageOptions.LoggedIn);

  if (to.matched.some((record) => record.meta.requiresUnauth)) {
    if (loggedIn) next({ name: RouteNameOptions.CharacterBag });
    else next();
  } else if (to.matched.some((record) => record.meta.requiresAuth)) {
    if (!loggedIn) next({ name: RouteNameOptions.Login });
    else next();
  } else if (to.matched.some((record) => !record.meta.requiresAuth)) next();
});

export default router;
