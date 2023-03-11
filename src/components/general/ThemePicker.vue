<script lang="ts" setup>
import { useUserStore } from '@/stores/user/user.store';
import type { Theme } from '@/types';

const props = defineProps<{
  name: string;
  color: Theme;
}>();

const userStore = useUserStore();
</script>

<template>
  <div class="theme-picker">
    <h3 class="theme-name mb-2">{{ props.name }}</h3>

    <button
      class="theme-button rounded-circle cursor-hover transition button-hover-disabled"
      @click="userStore.setTheme({ theme: props.color, useAPI: true })"
    />
  </div>
</template>

<style lang="scss" scoped>
.theme-picker {
  width: 135px;
  text-align: center;

  $button-size: 100px;
  .theme-button {
    &:hover {
      @extend .raised;
    }

    height: $button-size;
    width: $button-size;
    border: solid 20px;
    background: transparent;
  }
}
</style>
