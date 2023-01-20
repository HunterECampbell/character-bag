<script lang="ts" setup></script>

<template>
  <button class="my-button px-4 py-2 rounded-sm">
    <slot />
  </button>
</template>

<style lang="scss" scoped>
.my-button {
  border: none;
  font-size: 16px;
}
</style>
