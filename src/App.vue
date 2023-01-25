<script lang="ts" setup>
import { RouterView } from 'vue-router';
import { useGeneralStore } from '@/stores/general/general.store';

import HeaderBar from './components/HeaderBar.vue';
import LeftBar from './components/general/LeftBar.vue';
import MyAlert from './components/my-components/MyAlert.vue';
import MyLoader from './components/my-components/MyLoader.vue';

const generalStore = useGeneralStore();
</script>

<template>
  <LeftBar />
  <HeaderBar />
  <RouterView />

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
  display: hidden;
  opacity: 0;
  bottom: 32px;
  transition: visibility $transition-duration, opacity $transition-duration,
    bottom $transition-duration linear;
}
</style>
