<script lang="ts" setup>
import { computed } from 'vue';
import { useCharactersStore } from '@/stores/characters';
import draggable from 'vuedraggable';

import type { SimpleCharacterData } from '@/global-types';

const charactersStore = useCharactersStore();
const dragOptions = {
  animation: 200,
  touchStartThreshold: 5,
  fallbackTolerance: 5,
  chosenClass: 'chosen-drag-item',
  scrollSensitivity: 150,
  scrollSpeed: 50,
  forceFallback: true,
};

const charactersList = computed({
  get() {
    return charactersStore.charactersGetter;
  },
  set(payload: SimpleCharacterData[]) {
    charactersStore.setCharacters(payload);
  },
});

const openCharacter = (uuid: string) => {
  // TODO: Open character
  if (!charactersStore.draggingGetter) {
    console.log('UUID:', uuid);
  }
};
</script>

<template>
  <v-card
    id="character-bag-tile-view"
    class="pa-8 pa-sm-2 ma-6 h-100 elevation-4 overflow-auto d-flex justify-center align-center flex-wrap"
    color="global-white"
  >
    <draggable
      id="characters-area"
      v-model="charactersList"
      v-bind="dragOptions"
      class="d-flex"
      item-key="uuid"
      :disabled="!charactersStore.draggingGetter"
    >
      <template #item="{ element }">
        <v-btn
          :key="element.uuid"
          class="character-card ma-6 ma-sm-2 text-center elevation-4 rounded-lg"
          :class="[`${element.color}`, { dragging: charactersStore.draggingGetter }]"
          :title="`${$t('character_bag.buttons.titles.character_start')} ${element.name} ${$t(
            'character_bag.buttons.titles.character_end',
          )}`"
          height="250px"
          width="250px"
          @click="openCharacter(element.uuid)"
        >
          <h2 class="character-header">
            {{ element.name }}
          </h2>
          <p class="character-subheader">({{ element.race }} | {{ element.class }})</p>
          <component :is="`Race${element.icon}`" />
        </v-btn>
      </template>
    </draggable>
  </v-card>
</template>

<style lang="scss" scoped>
@import '@/styles/index.scss';

#character-bag-tile-view {
  max-height: 65%;

  .character-card {
    background: var(--primary-color);
    color: var(--primary-text-color);
    z-index: 0;
    position: relative;

    ::v-deep(.v-btn__content) {
      display: flex;
      flex-direction: column;
      width: 250px;
      padding: 8px;
      white-space: pre-wrap;
    }

    .character-header {
      margin: 0;
      font-size: 24px;
      color: $global-white;
    }

    .character-subheader {
      margin-top: 4px;
      margin-bottom: 8px;
      font-size: 16px;
      color: $global-white;
    }

    svg {
      margin: 8px 0;
      fill: white;
      height: 80%;
    }
  }
  .dragging {
    cursor: move;
  }
}

@media (max-width: $phone) {
  #character-bag-tile-view {
    max-height: 60%;
  }
}
</style>
