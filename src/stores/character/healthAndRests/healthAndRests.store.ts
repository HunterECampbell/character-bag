import { defineStore } from 'pinia';
import { useCharacterStore } from '../character.store';

export interface HealthAndRestsStoreState {}
export const initialState: HealthAndRestsStoreState = {};

export const useHealthAndRestsStore = defineStore('healthAndRests', {
  persist: {
    storage: sessionStorage,
  },

  state: (): HealthAndRestsStoreState => initialState,

  getters: {
    currentHP: (): number => {
      const characterStore = useCharacterStore();
      return characterStore.currentCharacter.currentHP;
    },
  },

  actions: {
    setCurrentHP(value: number): void {
      const characterStore = useCharacterStore();
      characterStore.currentCharacter.currentHP = isNaN(value) ? 0 : value;
    },
  },
});
