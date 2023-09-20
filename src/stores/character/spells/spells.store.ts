import { defineStore } from 'pinia';
import { useCharacterStore } from '../character.store';

export const useSpellsStore = defineStore('spells', {
  persist: {
    storage: sessionStorage,
  },

  getters: {
    spellComponents: (): string => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.spellComponents;
    },
  },

  actions: {
    setSpellComponents(value: string): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.spellComponents = value;
    },
  },
});
