import { defineStore } from 'pinia';

import type { Skills } from '@/global-types';

export const useCharacterCreationStore = defineStore('characterCreation', {
  state: () => {
    return {
      selectedAbilities: {},
      selectedClass: {},
      selectedDescription: {},
      selectedRace: {},
      startingGold: 0,
    };
  },

  getters: {
    selectedClassGetter: (state) => state.selectedClass,
    selectedRaceGetter: (state) => state.selectedRace,
  },

  actions: {
    setSelectedAbilities(payload: Skills) {
      this.selectedAbilities = payload;
    },
    setSelectedClass(payload: object) {
      this.selectedClass = payload;
    },
    setSelectedDescription(payload: object) {
      this.selectedDescription = payload;
    },
    setSelectedRace(payload: object) {
      this.selectedRace = payload;
    },
    setStartingGold(value: number) {
      this.startingGold = value;
    },
  },
});
