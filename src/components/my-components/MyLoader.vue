<script lang="ts" setup>
import { useGeneralStore } from '@/stores/general/general.store';

import BagLogoIcon from '@/assets/svg-components/bag-logo-icon.vue';

const generalStore = useGeneralStore();
</script>

<template>
  <div id="my-loader" class="flex-center-column">
    <BagLogoIcon id="loader-icon" />
    <h1 v-if="generalStore.loadingMessage" id="loader-message">
      {{ generalStore.loadingMessage }}
    </h1>
  </div>
</template>

<style lang="scss" scoped>
#my-loader {
  height: 100vh;
  width: 100vw;
  position: absolute;
  z-index: 10000;
  background: rgba(black, 0.4);
  backdrop-filter: blur(4px);

  #loader-icon {
    stroke-width: 2px;
    height: 250px;
    animation: loader 5s infinite forwards;
  }

  #loader-message {
    color: $primary-text;
  }
}
</style>
