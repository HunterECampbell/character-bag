import { defineStore } from 'pinia';
import { useCharacterStore } from '../character.store';

export const useProficienciesStore = defineStore('proficiencies', {
  persist: {
    storage: sessionStorage,
  },

  getters: {
    proficiencies: (): string => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.proficiencies;
    },
  },

  actions: {
    setProficiencies(value: string): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.proficiencies = value;
    },
  },
});
