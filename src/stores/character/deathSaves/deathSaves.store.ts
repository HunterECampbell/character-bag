import { defineStore } from 'pinia';
import { useCharacterStore } from '../character.store';
import type { DeathSave } from '@/types';

type SaveIndex = 0 | 1 | 2;

export const useDeathSavesStore = defineStore('deathSaves', {
  persist: {
    storage: sessionStorage,
  },

  getters: {
    failedSaves: (): DeathSave => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.deathSaves.failed;
    },
    succeededSaves: (): DeathSave => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.deathSaves.succeeded;
    },
  },

  actions: {
    resetFailedSaves(): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.deathSaves.failed = [false, false, false];
    },
    resetSucceededSaves(): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.deathSaves.succeeded = [false, false, false];
    },
    toggleFailedSaveByIndex(index: SaveIndex): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.deathSaves.failed[index] = !this.failedSaves[index];
    },
    toggleSucceededSaveByIndex(index: SaveIndex): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.deathSaves.succeeded[index] = !this.succeededSaves[index];
    },
  },
});
