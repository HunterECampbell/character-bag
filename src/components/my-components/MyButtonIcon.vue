<script lang="ts" setup></script>

<template>
  <button class="my-button-icon rounded-circle flex-center-column" type="button">
    <slot />
  </button>
</template>

<style lang="scss" scoped>
$size: 48px;
.my-button-icon {
  &:hover {
    @extend .button-hover;

    background: lighten($primary, 5%);
  }
  &:disabled:hover {
    @extend .button-hover-disabled;
  }

  min-height: $size;
  min-width: $size;
  border: none;
  background: $primary;

  ::v-deep(svg) {
    height: 32px;
  }
}
</style>
