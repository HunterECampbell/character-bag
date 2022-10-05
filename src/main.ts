import { createPinia } from 'pinia';
import { createApp } from 'vue';
import mdiVue from 'mdi-vue/v3';
import mdiUsedIcons from './assets/icons/mdiUsedIcons';
import vue3GoogleLogin from 'vue3-google-login';
import VueGapi from 'vue-gapi';
import '@/axios';
import '@/componentLoader';

import App from './App.vue';
import router from './router/router';

const app = createApp(App);

app.use(createPinia());
app.use(mdiVue, { icons: mdiUsedIcons });
app.use(router);
app.use(vue3GoogleLogin, { clientId: process.env.VUE_APP_GOOGLE_CLIENT_ID });
app.use(VueGapi, {
  apiKey: process.env.VUE_APP_GOOGLE_API_KEY,
  clientId: process.env.VUE_APP_GOOGLE_CLIENT_ID,
  discoveryDocs: [],
  scope: '',
});

app.mount('#app');
