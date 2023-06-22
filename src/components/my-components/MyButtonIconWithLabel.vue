<script lang="ts" setup>
import MyButton from './MyButton.vue';

const props = defineProps<{
  label: string;
  inactive?: boolean;
  size?: string;
}>();
</script>

<template>
  <my-button
    class="my-button-icon-with-label"
    :title="props.label"
    :size="props.size || '150px'"
    :inactive="props.inactive"
  >
    <p class="button-label mt-0 mb-2">{{ props.label }}</p>
    <div class="button-icon-area">
      <slot />
    </div>
  </my-button>
</template>

<style lang="scss" scoped>
.my-button-icon-with-label {
  &:disabled {
    border-color: transparent;
    background: $primary-background;
  }
  &:disabled:hover {
    background: $primary-background;
  }

  .button-label {
    font-size: 24px;
    color: $primary-text;
  }
}
</style>
