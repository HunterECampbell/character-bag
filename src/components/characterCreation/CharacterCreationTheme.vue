<script lang="ts" setup>
import ColorPicker from '@/components/general/ColorPicker.vue';
</script>

<template>
  <div id="character-creation-theme-area">
    <v-card id="character-creation-theme" class="pa-4" color="global-white">
      <h1 id="creation-theme-header" class="text-center pb-4">
        {{ $t('character_creation.theme.header') }}
      </h1>

      <div id="color-picker-area">
        <ColorPicker id="character-theme" class="pt-4 overflow-auto" />
      </div>
    </v-card>
  </div>
</template>

<style lang="scss" scoped>
#character-creation-theme-area {
  height: 100%;

  #character-creation-theme {
    height: inherit;

    #color-picker-area {
      position: relative;
      height: 90%;

      #character-theme {
        padding: 0 72px;
        height: inherit;
      }
    }
  }
}

@media (max-width: $phone) {
  #color-picker-area {
    height: 83% !important;
  }
}
</style>
