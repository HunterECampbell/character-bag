import { createPinia } from 'pinia';
import { createApp } from 'vue';
import axios from 'axios';
import componentLoader from './componentLoader';
import mdiVue from 'mdi-vue/v3';
import mdiUsedIcons from './assets/icons/mdiUsedIcons';
import vue3GoogleLogin from 'vue3-google-login';
import VueGapi from 'vue-gapi';

import App from './App.vue';
import router from './router/router';
import store from './stores/store';

axios.defaults.baseURL = process.env.VUE_APP_API_BASE_URL;
axios.defaults.withCredentials = true;

axios.interceptors.request.use((config) => {
  const updatedConfig = config;
  if (updatedConfig?.headers) {
    updatedConfig.headers.Authorization = `Bearer ${store.state.users.userData.token}`;
    updatedConfig.headers['Content-Type'] = 'application/json';
  } else console.error('Axios failed authorization setup');
  return updatedConfig;
});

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
