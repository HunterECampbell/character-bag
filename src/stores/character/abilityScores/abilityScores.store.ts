import { defineStore } from 'pinia';
import { useCharacterStore } from '../character.store';
import { constrainedNumberInput } from '@/utils';

export const useAbilityScoresStore = defineStore('abilityScores', {
  persist: {
    storage: sessionStorage,
  },

  getters: {
    charisma: (): number => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.abilityScores.charisma;
    },

    constitution: (): number => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.abilityScores.constitution;
    },

    dexterity: (): number => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.abilityScores.dexterity;
    },

    intelligence: (): number => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.abilityScores.intelligence;
    },

    strength: (): number => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.abilityScores.strength;
    },

    wisdom: (): number => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.abilityScores.wisdom;
    },
  },

  actions: {
    calculateAbilityScoreBonus(value: number): number {
      return Math.floor((value - 10) / 2);
    },

    setCharisma(value: number): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.abilityScores.charisma = isNaN(value)
        ? 0
        : constrainedNumberInput({ value, max: 30 });
    },

    setConstitution(value: number): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.abilityScores.constitution = isNaN(value)
        ? 0
        : constrainedNumberInput({ value, max: 30 });
    },

    setDexterity(value: number): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.abilityScores.dexterity = isNaN(value)
        ? 0
        : constrainedNumberInput({ value, max: 30 });
    },

    setIntelligence(value: number): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.abilityScores.intelligence = isNaN(value)
        ? 0
        : constrainedNumberInput({ value, max: 30 });
    },

    setStrength(value: number): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.abilityScores.strength = isNaN(value)
        ? 0
        : constrainedNumberInput({ value, max: 30 });
    },

    setWisdom(value: number): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.abilityScores.wisdom = isNaN(value)
        ? 0
        : constrainedNumberInput({ value, max: 30 });
    },
  },
});
