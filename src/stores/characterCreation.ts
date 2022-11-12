import { defineStore } from 'pinia';

import type { CharacterClass, CharacterRace, Skills } from '@/global-types';

type ClearableCharacterRace = CharacterRace | undefined;

// ! TODO: Fix Description TS typing
export const useCharacterCreationStore = defineStore('characterCreation', {
  state: () => {
    return {
      selectedAbilities: {} as Skills,
      selectedClass: {} as CharacterClass,
      selectedDescription: {},
      selectedRace: {} as ClearableCharacterRace,
      startingGold: 0,
    };
  },

  getters: {
    selectedClassGetter: (state): CharacterClass => state.selectedClass,
    selectedRaceGetter: (state): ClearableCharacterRace => state.selectedRace,
  },

  actions: {
    setSelectedAbilities(payload: Skills): void {
      this.selectedAbilities = payload;
    },
    setSelectedClass(payload: CharacterClass): void {
      this.selectedClass = payload;
    },
    setSelectedDescription(payload: object): void {
      this.selectedDescription = payload;
    },
    setSelectedRace(payload: ClearableCharacterRace): void {
      this.selectedRace = payload;
    },
    setStartingGold(value: number): void {
      this.startingGold = value;
    },
  },
});
