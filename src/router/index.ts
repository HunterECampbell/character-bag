import { createRouter, createWebHistory } from 'vue-router';

import LoginView from '@/views/LoginView.vue';
import SignUpView from '@/views/SignUpView.vue';

import CharacterBagView from '@/views/CharacterBagView.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/login',
      name: 'Login',
      component: LoginView,
    },
    {
      path: '/sign-up',
      name: 'SignUp',
      component: SignUpView,
    },

    {
      path: '/character-bag',
      name: 'CharacterBag',
      component: CharacterBagView,
    },
  ],
});

router.beforeEach((to, from, next) => {
  const loggedIn = sessionStorage.getItem('jwt'); // TODO: Is this enough of a check?

  if ((!to.name || to.name === 'Login' || to.name === 'SignUp') && loggedIn)
    next({ name: 'CharacterBag' });
  else if ((!to.name || (to.name !== 'Login' && to.name !== 'SignUp')) && !loggedIn)
    next({ name: 'Login' });
  else next();
});

export default router;
