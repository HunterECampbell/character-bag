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

    background: $primary;
  }
  &:disabled {
    box-shadow: none;
    border-color: transparent;
    background: $secondary-background;
    color: darken($primary-text, 50%);
  }
  &:disabled:hover {
    @extend .button-hover-disabled;

    background: $secondary-background;
  }

  min-height: $size;
  min-width: $size;
  border: solid 2px $primary;
  background: $secondary-background;

  ::v-deep(svg) {
    height: 32px;
  }
}
</style>
