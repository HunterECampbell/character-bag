<script lang="ts" setup>
import MyButtonIcon from '../my-components/MyButtonIcon.vue';
</script>

<template>
  <section id="death-saves-area" class="width-100-percent flex-column-center">
    <h1 id="death-saves-title" class="my-0">{{ $t('character_sheet.death_saves.title') }}</h1>

    <div class="flex-center-row">
      <div id="success-save-area" class="save-area flex-center-column">
        <h2 id="success-save-title">{{ $t('character_sheet.death_saves.succeeded') }}</h2>
        <div class="flex-center-row">
          <my-button-icon v-for="index in 3" :key="index" class="success-button save-button" />
        </div>
      </div>

      <div id="success-fails-area" class="save-area flex-center-column">
        <h2 id="success-fails-title">{{ $t('character_sheet.death_saves.failed') }}</h2>
        <div class="flex-center-row">
          <my-button-icon v-for="index in 3" :key="index" class="fails-button save-button" />
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
#death-saves-area {
  #death-saves-title {
    font-size: 32px;
  }

  $save-area-x-margin: 64px;
  .save-area {
    margin-left: $save-area-x-margin;
    margin-right: $save-area-x-margin;

    $button-x-margin: 8px;
    .save-button {
      margin-left: $button-x-margin;
      margin-right: $button-x-margin;
      background: $primary-background;
      border-color: transparent;
    }
  }
}
</style>
