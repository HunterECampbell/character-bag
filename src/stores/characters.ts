import { defineStore } from 'pinia';

import type { SimpleCharacterData } from '@/global-types';

export const useCharactersStore = defineStore('characters', {
  state: () => {
    return {
      characters: [
        {
          uuid: 'leonin',
          name: 'Ragnar the Wise',
          color: 'jasper',
          class: 'Barbarian',
          race: 'Leonin',
          icon: 'LeoninIcon',
        },
        {
          uuid: 'lizardfolk',
          name: 'Ragnar the Wise II',
          color: 'onyx',
          class: 'Barbarian',
          race: 'Lizardfolk',
          icon: 'LizardfolkIcon',
        },
      ] as SimpleCharacterData[],
      dragging: false,
    };
  },

  getters: {
    charactersGetter: (state): SimpleCharacterData[] => state.characters,
    draggingGetter: (state): boolean => state.dragging,
  },

  actions: {
    setCharacters(payload: SimpleCharacterData[]): void {
      this.characters = payload;
    },
    setDragging(value: boolean): void {
      this.dragging = value;
    },
  },
});
