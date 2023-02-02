import { defineStore } from 'pinia';
import { useCharacterStore } from '../character.store';
import { constrainedNumberInput } from '@/utils';

export const useAbilityScores = defineStore('abilityScores', {
  persist: {
    storage: sessionStorage,
  },

  getters: {
    charismaLevel: (): number => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.abilityScores.charisma;
    },
    constitutionLevel: (): number => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.abilityScores.constitution;
    },
    dexterityLevel: (): number => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.abilityScores.dexterity;
    },
    intelligenceLevel: (): number => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.abilityScores.intelligence;
    },
    strengthLevel: (): number => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.abilityScores.strength;
    },
    wisdomLevel: (): number => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.abilityScores.wisdom;
    },
  },

  actions: {
    calculateAbilityScoreBonus(value: number): number {
      return Math.floor((value - 10) / 2);
    },
    setCharismaLevel(value: number): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.abilityScores.charisma = isNaN(value)
        ? 0
        : constrainedNumberInput({ value, max: 30 });
    },
    setConstitutionLevel(value: number): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.abilityScores.constitution = isNaN(value)
        ? 0
        : constrainedNumberInput({ value, max: 30 });
    },
    setDexterityLevel(value: number): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.abilityScores.dexterity = isNaN(value)
        ? 0
        : constrainedNumberInput({ value, max: 30 });
    },
    setIntelligenceLevel(value: number): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.abilityScores.intelligence = isNaN(value)
        ? 0
        : constrainedNumberInput({ value, max: 30 });
    },
    setStrengthLevel(value: number): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.abilityScores.strength = isNaN(value)
        ? 0
        : constrainedNumberInput({ value, max: 30 });
    },
    setWisdomLevel(value: number): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.abilityScores.wisdom = isNaN(value)
        ? 0
        : constrainedNumberInput({ value, max: 30 });
    },
  },
});
