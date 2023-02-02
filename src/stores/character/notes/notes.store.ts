import { defineStore } from 'pinia';
import { useCharacterStore } from '../character.store';

export const useNotesStore = defineStore('notes', {
  persist: {
    storage: sessionStorage,
  },

  getters: {
    notes: (): string => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.notes;
    },
  },

  actions: {
    setNotes(value: string): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.notes = value;
    },
  },
});
