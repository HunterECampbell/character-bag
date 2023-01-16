<script lang="ts" setup>
import { mdiCheckCircle, mdiCloseCircle } from '@mdi/js';
import { useGeneralStore } from '@/stores/general/general.store';

import SvgIcon from '@jamescoyle/vue-icon';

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
    <div v-if="generalStore.alertType === 'success'" id="success-alert" class="alert-area">
      <div class="alert-title-area">
        <svg-icon id="success-icon" type="mdi" :path="mdiCheckCircle" />
        <p class="alert-title">{{ $t('alert.error_title') }}</p>
      </div>
      <p class="alert-message">{{ generalStore.alertMessage }}</p>
    </div>

    <div v-if="generalStore.alertType === 'error'" id="error-alert" class="alert-area">
      <div class="alert-title-area">
        <svg-icon id="error-icon" type="mdi" :path="mdiCloseCircle" />
        <p class="alert-title">{{ $t('alert.error_title') }}</p>
      </div>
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
