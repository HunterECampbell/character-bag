<script lang="ts" setup></script>

<template>
  <button class="my-button px-4 py-2 rounded-sm">
    <slot />
  </button>
</template>

<style lang="scss" scoped>
.my-button {
  &:hover {
    @extend .button-hover;

    background: lighten(#f0f0f0, 3%);
  }
  &:disabled {
    box-shadow: none;
  }
  &:disabled:hover {
    @extend .button-hover-disabled;
  }

  @extend .raised;

  border: none;
  font-size: 16px;
}
</style>
