import { createPinia } from 'pinia';
import { createApp } from 'vue';
import App from '@/App.vue';
import i18n from '@/i18n';
import router from '@/router/router';
// import vue3GoogleLogin from 'vue3-google-login';
// import VueGapi from 'vue-gapi';
import vuetify from '@/plugins/vuetify';
import '@/axios';
import globalComponents from '@/global-components';
import '@/styles/index.scss';
import LeoninIcon from '@/assets/icons/RaceIcons/LeoninIcon.vue';

const app = createApp(App);
app.component('LeoninIcon', LeoninIcon);
app
  .use(createPinia())
  .use(globalComponents)
  .use(i18n)
  .use(router)
  // .use(vue3GoogleLogin, { clientId: process.env.VUE_APP_GOOGLE_CLIENT_ID })
  // .use(VueGapi, {
  //   apiKey: process.env.VUE_APP_GOOGLE_API_KEY,
  //   clientId: process.env.VUE_APP_GOOGLE_CLIENT_ID,
  //   discoveryDocs: [],
  //   scope: '',
  // })
  .use(vuetify)
  .mount('#app');
