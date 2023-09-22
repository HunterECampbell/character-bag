<script lang="ts" setup>
import { mdiCheckCircle, mdiClose, mdiCloseCircle } from '@mdi/js';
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
    class="px-4 rounded-sm"
  >
    <div v-for="alertType in alertTypes" :key="alertType.name">
      <div
        v-if="generalStore.alertType === alertType.name"
        :id="`${alertType.name}-alert`"
        :data-testid="`${alertType.name}-alert`"
        class="alert-area flex flex-column"
      >
        <div class="alert-title-area flex justify-space-between align-center">
          <div class="alert-icon-and-title-area flex align-center">
            <svg-icon
              :id="`${alertType.name}-icon`"
              :data-testid="`${alertType.name}-icon`"
              type="mdi"
              :path="alertType.icon"
            />
            <p data-testid="alert-title" class="alert-title pl-2">
              {{ $t(`alert.${alertType.name}_title`) }}
            </p>
          </div>

          <button
            data-testid="alert-close-btn"
            class="alert-close-btn pa-0 ml-2 transition rounded-sm flex align-center justify-center"
            :title="$t('general.buttons.close')"
            @click="generalStore.hideAlertModal"
          >
            <svg-icon type="mdi" size="16px" :path="mdiClose" />
          </button>
        </div>
        <p datat-testid="alert-message" class="alert-message pl-8 mt-n1">
          {{ generalStore.alertMessage }}
        </p>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
#my-alert {
  position: absolute;
  z-index: 100000;
  color: black;
  text-align: left;

  #success-icon {
    color: $success;
  }
  #error-icon {
    color: $error;
  }

  .alert-title {
    font-weight: bold;
  }

  $close-btn-size: 24px;
  .alert-close-btn {
    &:hover {
      background: rgba(black, 0.1);
    }

    cursor: pointer;
    height: $close-btn-size;
    width: $close-btn-size;
    border: none;
    background: none;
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
