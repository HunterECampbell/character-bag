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
    charactersGetter: (state) => state.characters,
    draggingGetter: (state) => state.dragging,
  },

  actions: {
    setCharacters(payload: SimpleCharacterData[]) {
      this.characters = payload;
    },
    setDragging(value: boolean) {
      this.dragging = value;
    },
  },
});
