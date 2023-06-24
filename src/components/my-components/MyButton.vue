<script lang="ts" setup>
const props = defineProps<{
  height?: string;
  inactive?: boolean;
  size?: string;
  width?: string;
}>();
</script>

<template>
  <button
    class="my-button px-4 py-2 raised rounded"
    :class="{ 'inactive-border': props.inactive }"
    :style="`height: ${props.size || props.height}; width: ${props.size || props.width}`"
  >
    <slot />
  </button>
</template>

<style lang="scss" scoped>
.my-button {
  &:hover {
    @extend .button-hover;

    background: $primary;
    border-color: $primary;
  }
  &:disabled {
    box-shadow: none;
    border-color: transparent;
    background: lighten($primary-background, 10%);
    color: darken($primary-text, 50%);
  }
  &:disabled:hover {
    @extend .button-hover-disabled;

    background: lighten($primary-background, 10%);
  }

  border: solid 3px $primary;
  font-size: 16px;
  background: $secondary-background;
  color: $primary-text;
  font-size: 18px;
}
.inactive-border {
  box-shadow: none !important;
  border: solid 5px transparent !important;
}
</style>
