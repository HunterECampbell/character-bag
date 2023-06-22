<script lang="ts" setup>
import { onBeforeMount } from 'vue';
import { RouterView } from 'vue-router';
import { useGeneralStore } from '@/stores/general/general.store';
import { useUserStore } from './stores/user/user.store';

import HeaderBar from './components/HeaderBar.vue';
import FooterBar from './components/FooterBar.vue';
import LeftBar from './components/general/LeftBar.vue';
import MyAlert from './components/my-components/MyAlert.vue';
import MyLoader from './components/my-components/MyLoader.vue';

const generalStore = useGeneralStore();
const userStore = useUserStore();

onBeforeMount(() => {
  if (userStore.theme) userStore.setTheme({ theme: userStore.theme, useAPI: false });
});
</script>

<template>
  <LeftBar />

  <HeaderBar />
  <RouterView />
  <FooterBar />

  <my-alert
    :class="{ 'show-alert': generalStore.showAlert, 'hide-alert': !generalStore.showAlert }"
  />
  <my-loader v-if="generalStore.loading" />
</template>

<style lang="scss" scoped>
$transition-duration: 0.2s;
.show-alert {
  visibility: visible;
  opacity: 1;
  bottom: 48px;
  transition: visibility $transition-duration, opacity $transition-duration,
    bottom $transition-duration linear;
}
.hide-alert {
  visibility: hidden;
  opacity: 0;
  bottom: 32px;
  z-index: -1 !important;
  transition: visibility $transition-duration, opacity $transition-duration,
    bottom $transition-duration linear, z-index 0.3s;
}
</style>
