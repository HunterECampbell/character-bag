import { defineStore } from 'pinia';
import { useCharacterStore } from '../character.store';

export const useRacialTraitsStore = defineStore('racialTraits', {
  persist: {
    storage: sessionStorage,
  },

  getters: {
    racialTraits: (): string => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.racialTraits;
    },
  },

  actions: {
    setRacialTraits(value: string): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.racialTraits = value;
    },
  },
});
