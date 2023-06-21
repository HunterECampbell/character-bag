<script lang="ts" setup>
import type { AlignmentDisplayData } from '@/types';

import MyButtonIconWithLabel from '../my-components/MyButtonIconWithLabel.vue';

const props = defineProps<{
  alignmentData: AlignmentDisplayData;
}>();
</script>

<template>
  <!-- <div class="alignment-display rounded-sm">
    <h2 class="alignment-name">{{ props.alignmentData.name }}</h2>

    <component :is="props.alignmentData.icon" class="alignment-icon" />
  </div> -->
  <MyButtonIconWithLabel
    class="alignment-display flex flex-column align-center justify-center"
    :label="props.alignmentData.name"
    size="225px"
  >
    <component :is="props.alignmentData.icon" class="alignment-icon" />
  </MyButtonIconWithLabel>
</template>

<style lang="scss" scoped>
.alignment-display {
  background: $secondary-background;

  .alignment-icon {
    fill: $primary-text;
    height: 125px;
  }

  ::v-deep(.button-icon-area) {
    flex-grow: 1;
    display: flex;
    align-items: center;
  }
}
</style>
