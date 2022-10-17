import { defineStore } from 'pinia';

import type { Race, Skills } from '@/global-types';

export const useCharacterCreationStore = defineStore('characterCreation', {
  state: () => {
    return {
      selectedAbilities: {},
      selectedClass: {},
      selectedDescription: {},
      selectedRace: undefined as Race,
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
    setSelectedRace(payload: Race) {
      this.selectedRace = payload;
    },
    setStartingGold(value: number) {
      this.startingGold = value;
    },
  },
});
