<script lang="ts" setup>
import { useCharacterStore } from '@/stores/character/character.store';
import { useDeathSavesStore } from '@/stores/character/deathSaves/deathSaves.store';
import type { SaveIndex } from '@/types';

import MyButtonIcon from '../my-components/MyButtonIcon.vue';

const characterStore = useCharacterStore();
const deathSavesStore = useDeathSavesStore();

const saveCharacter = async (): Promise<void> => {
  await characterStore.saveCharacter(characterStore.currentCharacter);
};
</script>

<template>
  <section id="death-saves-area" class="width-100-percent flex-column-center">
    <h1 id="death-saves-title" class="header my-0">
      {{ $t('character_sheet.death_saves.title') }}
    </h1>

    <div class="flex-wrap flex-center-row">
      <div id="succeeded-save-area" class="save-area flex-center-column">
        <h2 id="succeeded-save-title" class="mb-2">
          {{ $t('character_sheet.death_saves.succeeded') }}
        </h2>
        <div class="flex-center-row">
          <my-button-icon
            v-for="index in 3"
            :key="index"
            class="succeeded-button save-button"
            :class="{ 'succeeded-selected': deathSavesStore.succeededSaves[index - 1] }"
            @click="
              deathSavesStore.toggleSucceededSaveByIndex((index - 1) as SaveIndex);
              saveCharacter();
            "
          />
        </div>
      </div>

      <div id="success-failed-area" class="save-area flex-center-column">
        <h2 id="success-failed-title" class="mb-2 mt-6">
          {{ $t('character_sheet.death_saves.failed') }}
        </h2>
        <div class="flex-center-row">
          <my-button-icon
            v-for="index in 3"
            :key="index"
            class="failed-button save-button"
            :class="{ 'failed-selected': deathSavesStore.failedSaves[index - 1] }"
            @click="
              deathSavesStore.toggleFailedSaveByIndex((index - 1) as SaveIndex);
              saveCharacter();
            "
          />
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
#death-saves-area {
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
    .succeeded-selected {
      background: #41c241;
    }
    .failed-selected {
      background: #c24141;
    }
  }
}
</style>
