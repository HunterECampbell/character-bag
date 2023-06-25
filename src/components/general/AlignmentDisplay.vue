<script lang="ts" setup>
import type { AlignmentDisplayData } from '@/types';

import MyButtonIconWithLabel from '../my-components/MyButtonIconWithLabel.vue';

const emit = defineEmits(['click']);
const props = defineProps<{
  alignmentData: AlignmentDisplayData;
  selected: boolean;
}>();

const emitClick = (): void => {
  emit('click', props.alignmentData.id);
};
</script>

<template>
  <MyButtonIconWithLabel
    class="alignment-display flex flex-column align-center justify-center"
    :label="props.alignmentData.name"
    size="225px"
    :inactive="!props.selected"
    @click="emitClick"
  >
    <component :is="props.alignmentData.icon" class="alignment-icon" />
  </MyButtonIconWithLabel>
</template>

<style lang="scss" scoped>
.alignment-display {
  background: $primary-background;
  border: solid 5px $primary;

  &:hover {
    background: $primary-background;
    border-color: $primary !important;
  }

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
