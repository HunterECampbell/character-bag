<script lang="ts" setup></script>

<template>
  <button class="my-button-icon" type="button">
    <slot />
  </button>
</template>

<style lang="scss" scoped>
$size: 48px;
.my-button-icon {
  @extend .rounded-circle;
  @extend .flex-center-column;

  &:hover {
    @extend .button-hover;
  }
  &:disabled:hover {
    @extend .button-hover-disabled;
  }

  height: $size;
  width: $size;
  border: none;

  ::v-deep(svg) {
    height: 32px;
  }
}
</style>
