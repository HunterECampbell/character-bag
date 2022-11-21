<script lang="ts" setup>
import { mdiStar } from '@mdi/js';

export interface Props {
  title: string;
  disabled?: boolean;
  isButton?: boolean;
  largeTitle?: boolean;
  proficient?: boolean;
}
const componentProps = withDefaults(defineProps<Props>(), {
  disabled: false,
  isButton: false,
  largeTitle: false,
  proficient: false,
});

const size = '200px';
</script>

<template>
  <v-btn
    class="general-title-display pa-3 rounded-lg d-flex justify-center align-center"
    :class="{ 'general-title-display-only': !componentProps.isButton }"
    :title="`${componentProps.title} ${$t('general_labels.button')}`"
    color="primary"
    :elevation="componentProps.disabled ? 0 : 4"
    :disabled="componentProps.disabled"
    :size="size"
    :ripple="componentProps.isButton"
  >
    <div class="icons-area">
      <div class="left-icon-area ml-2 d-flex text-left">
        <v-tooltip location="bottom">
          <template #activator="{ props }">
            <v-icon
              v-if="componentProps.proficient"
              v-bind="props"
              class="proficient-icon"
              color="primary-text-color"
              :icon="mdiStar"
              size="24px"
            />
          </template>
          <span>{{ $t('general_labels.proficient') }}</span>
        </v-tooltip>
      </div>
    </div>

    <p class="title mt-0 mb-1" :class="{ 'large-title': componentProps.largeTitle }">
      {{ componentProps.title }}
    </p>
  </v-btn>
</template>

<style lang="scss" scoped>
.general-title-display-only {
  cursor: default;

  &::before {
    color: transparent;
  }

  &:hover {
    color: var(--primary-color) !important;
  }
}

.title {
  font-size: 18px;
  line-height: 1.15;
  font-weight: bold;
  text-align: center;
  white-space: normal;
  color: var(--primary-text-color);
}
.large-title {
  font-size: 40px !important;
}

.icons-area {
  position: absolute;
  width: 100%;
  top: 8px;
}
</style>
