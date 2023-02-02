import { defineStore } from 'pinia';
import { useCharacterStore } from '../character.store';

export const useClassFeaturesStore = defineStore('classFeatures', {
  persist: {
    storage: sessionStorage,
  },

  getters: {
    classFeatures: (): string => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.classFeatures;
    },
  },

  actions: {
    setClassFeatures(value: string): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.classFeatures = value;
    },
  },
});
