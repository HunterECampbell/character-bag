import { createApp } from 'vue';
import { createPinia } from 'pinia';
import '@/styles/index.scss';

import App from '@/App.vue';
import vClickOutside from 'click-outside-vue3';
import GoogleSignInPlugin from 'vue3-google-signin';
import i18n from '@/i18n';
import piniaPluginPersistedState from 'pinia-plugin-persistedstate';
import router from '@/router';
import { worker } from '@/mocks/handlers';

if (import.meta.env.MODE === 'development') {
  worker.start();
}

const app = createApp(App);
app
  .use(vClickOutside)
  .use(createPinia().use(piniaPluginPersistedState))
  .use(i18n)
  .use(GoogleSignInPlugin, {
    clientId: import.meta.env.VITE_GOOGLE_CLIENT_ID,
  })
  .use(router)
  .mount('#app');
