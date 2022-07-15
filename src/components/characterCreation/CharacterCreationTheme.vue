<template>
  <div id="character-creation-theme-area">
    <div id="character-creation-theme" class="card">
      <h1 id="creation-theme-header" class="card-header">
        {{ $t('character_creation.theme.header') }}
      </h1>

      <section id="color-picker-area">
        <ColorPicker />
      </section>
    </div>
  </div>
</template>

<script>
import ColorPicker from '@/components/general/ColorPicker.vue';

export default {
  name: 'CharacterCreationTheme',
  components: {
    ColorPicker,
  },
};
</script>

<style lang="scss" scoped>
#character-creation-theme-area {
  height: 94%;
  margin-top: -42px;

  #character-creation-theme {
    overflow: auto;
    height: 100%;
  }
}
</style>
