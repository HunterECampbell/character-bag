<script lang="ts" setup>
import ColorPicker from '@/components/general/ColorPicker.vue';
</script>

<template>
  <div
    id="settings-page"
    class="d-flex justify-center align-center overflow-none flex-column flex-grow-1"
  >
    <v-card
      id="settings-area"
      class="pa-8 ma-6 h-80 w-80 elevation-4 overflow-auto d-flex"
      color="global-white"
    >
      <section id="color-picker-area">
        <v-card-title id="color-picker-header" class="mt-4 pb-12 text-h3 text-center">
          {{ $t('settings.headers.color_picker') }}
        </v-card-title>
        <ColorPicker id="settings-color-picker" />
      </section>
    </v-card>
  </div>
</template>

<style lang="scss" scoped>
@import '@/styles/index.scss';

@media (max-width: $phone) {
  #settings-area {
    padding: 8px !important;
  }
}
</style>
