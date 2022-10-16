import { createPinia } from 'pinia';
import { createApp } from 'vue';
import App from '@/App.vue';
import GoogleSignInPlugin from 'vue3-google-signin';
import i18n from '@/i18n';
import router from '@/router/router';
import vuetify from '@/plugins/vuetify';
import '@/axios';
import '@/styles/index.scss';

const app = createApp(App);
app
  .use(createPinia())
  .use(i18n)
  .use(router)
  .use(GoogleSignInPlugin, {
    clientId: import.meta.env.VITE_GOOGLE_CLIENT_ID,
  })
  .use(vuetify)
  .mount('#app');
