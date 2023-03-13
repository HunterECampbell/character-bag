import { defineStore } from 'pinia';
import { useCharacterStore } from '../character.store';
import { useNameAndXPStore } from '../nameAndXP/nameAndXP.store';
import type { ProficiencyBonus } from '@/types';
import { constrainedNumberInput } from '@/utils';

export const useQuickStatsStore = defineStore('quickStats', {
  persist: {
    storage: sessionStorage,
  },

  getters: {
    armorClass: (): number => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.armorClass;
    },

    initiative: (): number => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.initiative;
    },

    proficiencyBonus: (): ProficiencyBonus => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.proficiencyBonus;
    },

    speed: (): number => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.speed;
    },
  },

  actions: {
    setArmorClass(value: number): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.armorClass = isNaN(value)
        ? 0
        : constrainedNumberInput({ value, max: 100 });
    },

    setInitiative(value: number): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.initiative = isNaN(value)
        ? 0
        : constrainedNumberInput({ value, max: 100 });
    },

    setSpeed(value: number): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.speed = isNaN(value)
        ? 0
        : constrainedNumberInput({ value, max: 100 });
    },

    updateProficiencyBonus(): void {
      const characterStore = useCharacterStore();
      const nameAndXPStore = useNameAndXPStore();

      if (nameAndXPStore.level < 5) characterStore._currentCharacter.proficiencyBonus = 2;
      else if (nameAndXPStore.level < 9) characterStore._currentCharacter.proficiencyBonus = 3;
      else if (nameAndXPStore.level < 13) characterStore._currentCharacter.proficiencyBonus = 4;
      else if (nameAndXPStore.level < 17) characterStore._currentCharacter.proficiencyBonus = 5;
      else if (nameAndXPStore.level <= 20) characterStore._currentCharacter.proficiencyBonus = 6;
    },
  },
});
