import { defineStore } from 'pinia';
import { useCharacterStore } from '../character.store';

export const useInventoryStore = defineStore('inventory', {
  persist: {
    storage: sessionStorage,
  },

  getters: {
    inventory: (): string => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.inventory;
    },
  },

  actions: {
    setInventory(value: string): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.inventory = value;
    },
  },
});
