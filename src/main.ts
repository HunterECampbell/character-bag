import { createApp } from 'vue';
import { createPinia } from 'pinia';
import { createHead } from '@unhead/vue';
import '@/styles/index.scss';

import App from '@/App.vue';
import vClickOutside from 'click-outside-vue3';
import GoogleSignInPlugin from 'vue3-google-signin';
import i18n from '@/i18n';
import piniaPluginPersistedState from 'pinia-plugin-persistedstate';
import router from '@/router';

const app = createApp(App);
app
  .use(vClickOutside)
  .use(createHead())
  .use(createPinia().use(piniaPluginPersistedState))
  .use(i18n)
  .use(GoogleSignInPlugin, {
    clientId: import.meta.env.VITE_GOOGLE_CLIENT_ID,
  })
  .use(router)
  .mount('#app');
