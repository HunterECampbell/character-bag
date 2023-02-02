import { defineStore } from 'pinia';
import { useCharacterStore } from '../character.store';

export const useEquipmentStore = defineStore('equipment', {
  persist: {
    storage: sessionStorage,
  },

  getters: {
    equipment: (): string => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.equipment;
    },
  },

  actions: {
    setEquipment(value: string): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.equipment = value;
    },
  },
});
