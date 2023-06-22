import { defineStore } from 'pinia';
import { useCharacterStore } from '../character.store';
import type { Alignment } from '@/types';

export const useDescriptionStore = defineStore('description', {
  persist: {
    storage: sessionStorage,
  },

  getters: {
    alignment: (): string => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.alignment;
    },

    background: (): string => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.background;
    },

    description: (): string => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.description;
    },

    languages: (): string => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.languages;
    },
  },

  actions: {
    setAlignment(value: Alignment): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.alignment = value;
    },

    setBackground(value: string): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.background = value;
    },

    setDescription(value: string): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.description = value;
    },

    setLanguages(value: string): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.languages = value;
    },
  },
});
