<script lang="ts" setup>
import { mdiCheckCircle, mdiCloseCircle } from '@mdi/js';
import { useGeneralStore } from '@/stores/general/general.store';

import SvgIcon from '@jamescoyle/vue-icon';

const generalStore = useGeneralStore();

const alertTypes = [
  {
    name: 'success',
    icon: mdiCheckCircle,
  },
  {
    name: 'error',
    icon: mdiCloseCircle,
  },
];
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
    <div v-for="alertType in alertTypes" :key="alertType.name">
      <div
        v-if="generalStore.alertType === alertType.name"
        :id="`${alertType.name}-alert`"
        class="alert-area"
      >
        <div class="alert-title-area">
          <svg-icon :id="`${alertType.name}-icon`" type="mdi" :path="alertType.icon" />
          <p class="alert-title">{{ $t(`alert.${alertType.name}_title`) }}</p>
        </div>
        <p class="alert-message">{{ generalStore.alertMessage }}</p>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
#my-alert {
  position: absolute;
  z-index: 1000;
  bottom: 64px;
  border-radius: 4px;

  .alert-area {
    @extend .d-flex;
    @extend .flex-column;

    .alert-title-area {
      @extend .d-flex;
      @extend .align-center;

      #success-icon {
        color: $success;
      }
      #error-icon {
        color: $error;
      }

      .alert-title {
        @extend .pl-2;

        font-weight: bold;
      }
    }

    .alert-message {
      @extend .pl-8;
      @extend .mt-n1;
    }
  }
}
.my-alert-success {
  border: solid 1px rgba(197, 231, 213, 1);
  background: rgba(237, 247, 242, 1);
}
.my-alert-error {
  border: solid 1px rgba(243, 203, 211, 1);
  background: rgba(251, 238, 241, 1);
}
</style>
