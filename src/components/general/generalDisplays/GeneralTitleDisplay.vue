<script lang="ts" setup>
import { mdiStar } from '@mdi/js';

export interface Props {
  disabled?: boolean;
  isButton?: boolean;
  largeTitle?: boolean;
  proficient?: boolean;
  title: string;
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
  <v-card
    v-if="!componentProps.isButton"
    color="primary"
    class="pa-3 elevation-4 rounded-lg text-uppercase d-flex justify-center align-center"
    :height="size"
    :width="size"
  >
    <div class="icons-area">
      <div class="left-icon-area ml-2 d-flex text-left">
        <v-tooltip v-if="componentProps.proficient" location="bottom">
          <template #activator="{ props }">
            <v-icon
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

    <p class="title mt-0 mb-1" :class="{ 'large-title': largeTitle }">
      {{ componentProps.title }}
    </p>
  </v-card>

  <v-btn
    v-else
    color="primary"
    class="pa-3 rounded-lg d-flex justify-center align-center"
    :title="`${componentProps.title} ${$t('general_labels.button')}`"
    :elevation="disabled ? 0 : 4"
    :disabled="disabled"
    :size="size"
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

    <p class="title mt-0 mb-1" :class="{ 'large-title': largeTitle }">
      {{ componentProps.title }}
    </p>
  </v-btn>
</template>

<style lang="scss" scoped>
.title {
  font-size: 20px;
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
