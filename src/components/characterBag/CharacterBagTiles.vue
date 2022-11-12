<script lang="ts" setup>
import { computed } from 'vue';
import { useCharactersStore } from '@/stores/characters';
import draggable from 'vuedraggable';

import type { SimpleCharacterData } from '@/global-types';

import * as icons from '@/assets/svg-components';

// This is actually used below in the HTML <component>
// eslint-disable-next-line @typescript-eslint/no-unused-vars
type IconsKey = keyof typeof icons;

const charactersStore = useCharactersStore();

const charactersList = computed({
  get(): SimpleCharacterData[] {
    return charactersStore.charactersGetter;
  },
  set(payload: SimpleCharacterData[]): void {
    charactersStore.setCharacters(payload);
  },
});

const openCharacter = (uuid: string): void => {
  // TODO: Open character
  if (!charactersStore.draggingGetter) {
    console.log('UUID:', uuid);
  }
};
</script>

<template>
  <v-card
    id="character-bag-tile-view"
    class="pa-8 ma-6 h-100 elevation-4 overflow-auto d-flex justify-center align-center flex-wrap"
    color="global-white"
  >
    <draggable
      id="characters-area"
      v-model="charactersList"
      class="d-flex justify-center align-center flex-wrap"
      :scroll-sensitivity="150"
      :scroll-speed="50"
      item-key="uuid"
      :disabled="!charactersStore.draggingGetter"
    >
      <template #item="{ element }">
        <v-btn
          :key="element.uuid"
          class="character-card ma-2 text-center elevation-4 rounded-lg"
          :class="[`${element.color}`, { dragging: charactersStore.draggingGetter }]"
          :title="`${$t('character_bag.buttons.titles.character_start')} ${element.name} ${$t(
            'general_labels.button',
          )}`"
          height="275px"
          width="275px"
          @click="openCharacter(element.uuid)"
        >
          <h2 class="character-header">
            {{ element.name }}
          </h2>
          <p class="character-subheader">({{ element.race }} | {{ element.class }})</p>
          <component :is="icons[`Race${element.icon}` as IconsKey]" class="race-icon" />
        </v-btn>
      </template>
    </draggable>
  </v-card>
</template>

<style lang="scss" scoped>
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
      width: 275px;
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

    .race-icon {
      width: 175px;
      fill: var(--primary-text-color);
    }
  }
  .dragging {
    cursor: move;
  }
}

@media (max-width: $phone) {
  #character-bag-tile-view {
    max-height: 60%;
    margin: 8px !important;
  }
}
</style>
