<script lang="ts" setup>
import MyCard from '@/components/my-components/MyCard.vue';
import ThemePicker from '@/components/general/ThemePicker.vue';
</script>

<template>
  <my-card
    id="settings-view"
    class="pb-6 overflow flex align-center flex-column"
    width="80%"
    height="70%"
  >
    <h1 id="theme-title" class="header mt-6 mb-2">
      {{ $t('settings.theme.title') }}
    </h1>

    <div id="theme-picker-area" class="flex-center-row flex-wrap">
      <ThemePicker class="ma-2" />
    </div>
  </my-card>
</template>

<style lang="scss" scoped>
#settings-view {
  #theme-picker-area {
    // 135px is the ThemePicker width and 16px is the margin
    max-width: calc(135px * 6 + 8px * 12);
  }
}
</style>
