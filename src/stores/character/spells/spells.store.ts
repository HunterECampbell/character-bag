import { defineStore } from 'pinia';
import { useCharacterStore } from '../character.store';

export const useSpellsStore = defineStore('spells', {
  persist: {
    storage: sessionStorage,
  },

  getters: {
    spells: (): string => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.spells;
    },
  },

  actions: {
    setSpells(value: string): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.spells = value;
    },
  },
});
