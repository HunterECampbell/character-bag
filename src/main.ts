import { createApp } from 'vue';
import { createPinia } from 'pinia';
import '@/styles/index.scss';

import App from '@/App.vue';
import router from '@/router';
import i18n from '@/i18n';
import { worker } from '@/mocks/handlers';

if (import.meta.env.MODE === 'development') {
  worker.start();
}

const app = createApp(App);
app.use(createPinia());
app.use(i18n);
app.use(router);

app.mount('#app');
