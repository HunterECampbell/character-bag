<script lang="ts" setup>
import { useGeneralStore } from '@/stores/general/general.store';

import MyCard from './MyCard.vue';

const generalStore = useGeneralStore();
</script>

<template>
  <div
    id="my-alert"
    :class="{
      'my-alert-success': generalStore.alertType === 'success',
      'my-alert-error': generalStore.alertType === 'error',
    }"
    class="px-4"
  >
    <div v-if="generalStore.alertType === 'success'" id="success-alert" class="d-flex align-center">
      <p class="alert-message">{{ generalStore.alertMessage }}</p>
    </div>

    <div v-if="generalStore.alertType === 'error'" id="error-alert" class="d-flex align-center">
      <p class="alert-message">{{ generalStore.alertMessage }}</p>
    </div>
  </div>
</template>

<style lang="scss" scoped>
#my-alert {
  position: absolute;
  z-index: 1000;
  bottom: 64px;
  border-radius: 4px;
}
.my-alert-success {
  border: solid 1px rgba(197, 231, 213, 1);
  background: rgba(237, 247, 242, 1);
}
</style>
