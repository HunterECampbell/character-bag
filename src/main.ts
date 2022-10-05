import { createPinia } from 'pinia';
import { createApp } from 'vue';
import App from '@/App.vue';
import mdiVue from 'mdi-vue/v3';
import mdiUsedIcons from '@/assets/icons/mdiUsedIcons';
import router from '@/router/router';
// import vue3GoogleLogin from 'vue3-google-login';
// import VueGapi from 'vue-gapi';
import vuetify from './plugins/vuetify';
// import '@/axios';
// import '@/componentLoader';

createApp(App)
  .use(createPinia())
  .use(mdiVue, { icons: mdiUsedIcons })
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
