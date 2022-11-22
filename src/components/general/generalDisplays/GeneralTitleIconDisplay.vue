<script lang="ts" setup>
import * as icons from '@/assets/svg-components';
import { mdiHelp } from '@mdi/js';

export interface Props {
  title: string;
  customIcon?: string;
  disabled?: boolean;
  isButton?: boolean;
  mdiIcon?: string;
}
const componentProps = withDefaults(defineProps<Props>(), {
  customIcon: undefined,
  disabled: false,
  isButton: false,
  mdiIcon: undefined,
});

const mdiIcons = { mdiHelp };
const size = '250px';
</script>

<template>
  <v-btn
    class="general-title-icon-display pa-3 rounded-lg d-flex justify-center align-center"
    :class="{ 'general-title-icon-display-only': !componentProps.isButton }"
    :title="`${componentProps.title} ${$t('general_labels.button')}`"
    color="primary"
    :elevation="componentProps.disabled ? 0 : 4"
    :disabled="componentProps.disabled"
    :size="size"
    :ripple="componentProps.isButton"
  >
    <div class="btn-body d-flex justify-start align-center flex-column">
      <p class="title mt-0 mb-2">
        {{ componentProps.title }}
      </p>
      <component
        :is="icons[componentProps.customIcon as keyof typeof icons]"
        v-if="componentProps.customIcon"
        class="custom-icon flex-grow-1"
      />
      <v-icon
        v-if="componentProps.mdiIcon"
        class="mdi-icon flex-grow-1"
        :icon="mdiIcons[componentProps.mdiIcon as keyof typeof mdiIcons]"
        size="154px"
      />
    </div>
  </v-btn>
</template>

<style lang="scss" scoped>
.general-title-icon-display-only {
  cursor: default;

  &::before {
    color: transparent;
  }

  &:hover {
    color: var(--primary-color) !important;
  }
}

.btn-body,
::v-deep(.v-btn__content) {
  height: 100%;
}

.title {
  font-size: 24px;
  white-space: pre-wrap;
  color: var(--primary-text-color);
  text-align: center;
}

$icon-size: 174px;
.custom-icon {
  max-width: $icon-size;
  width: $icon-size;
  fill: var(--primary-text-color);

  // For class icons
  ::v-deep(.cls-1),
  ::v-deep(.cls-2),
  ::v-deep(.cls-3),
  ::v-deep(.cls-4) {
    stroke: var(--primary-text-color) !important;
  }
}
</style>
