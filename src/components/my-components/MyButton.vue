<script lang="ts" setup>
const props = defineProps<{
  height?: string;
  size?: string;
  width?: string;
}>();
</script>

<template>
  <button
    class="my-button px-4 py-2 raised rounded"
    :style="`height: ${props.size || props.height}; width: ${props.size || props.width}`"
  >
    <slot />
  </button>
</template>

<style lang="scss" scoped>
.my-button {
  &:hover {
    @extend .button-hover;

    background: lighten($primary, 5%);
  }
  &:disabled {
    box-shadow: none;
  }
  &:disabled:hover {
    @extend .button-hover-disabled;
  }

  border: solid 3px $primary;
  font-size: 16px;
  background: $secondary-background;
  color: $primary-text;
  font-size: 18px;
}
</style>
