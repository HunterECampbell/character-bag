import { defineStore } from 'pinia';

import type { Class, Race, Skills } from '@/global-types';

export const useCharacterCreationStore = defineStore('characterCreation', {
  state: () => {
    return {
      selectedAbilities: {},
      selectedClass: undefined as Class,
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
    setSelectedClass(payload: Class) {
      this.selectedClass = payload;
    },
    setSelectedDescription(payload: object) {
      this.selectedDescription = payload;
    },
    setSelectedRace(payload: Race) {
      this.selectedRace = payload;
      console.log('store', this.selectedRace);
    },
    setStartingGold(value: number) {
      this.startingGold = value;
    },
  },
});
