import { defineStore } from 'pinia';
import { useCharacterStore } from '../character.store';
import { useHealthAndRestsStore } from '../healthAndRests/healthAndRests.store';
import { useQuickStatsStore } from '../quickStats/quickStats.store';
import { constrainedNumberInput } from '@/utils';

import { XPToLevel } from '@/consts';
import type { Level } from '@/types';

export interface NameAndXPStoreState {
  _gainedXP: number;
}
export const initialState: NameAndXPStoreState = {
  _gainedXP: 0,
};

export const useNameAndXPStore = defineStore('nameAndXP', {
  persist: {
    storage: sessionStorage,
  },

  state: (): NameAndXPStoreState => initialState,

  getters: {
    characterClass: (): string => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.characterClass;
    },

    currentXP: (): number => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.currentXP;
    },

    gainedXP: (state: NameAndXPStoreState): number => {
      return state._gainedXP;
    },

    level: (): Level => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.level;
    },

    name: (): string => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.name;
    },

    nextLevelXP: (): number => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.nextLevelXP;
    },

    race: (): string => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.race;
    },

    XPProgress(): number {
      return (
        (this.currentXP - XPToLevel[`Level${this.level}`]) /
        (this.nextLevelXP - XPToLevel[`Level${this.level}`])
      );
    },

    XPRemainingToNextLevel(): number {
      return this.nextLevelXP - this.currentXP;
    },
  },

  actions: {
    addXP(): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.currentXP += this.gainedXP;
      this.setGainedXP(0);
    },

    calculateLevel(): void {
      const characterStore = useCharacterStore();
      const healthAndRestsStore = useHealthAndRestsStore();
      const quickStatsStore = useQuickStatsStore();
      const originalLevel = this.level;

      if (this.currentXP < XPToLevel.Level2) characterStore._currentCharacter.level = 1;
      else if (this.currentXP < XPToLevel.Level3) characterStore._currentCharacter.level = 2;
      else if (this.currentXP < XPToLevel.Level4) characterStore._currentCharacter.level = 3;
      else if (this.currentXP < XPToLevel.Level5) characterStore._currentCharacter.level = 4;
      else if (this.currentXP < XPToLevel.Level6) characterStore._currentCharacter.level = 5;
      else if (this.currentXP < XPToLevel.Level7) characterStore._currentCharacter.level = 6;
      else if (this.currentXP < XPToLevel.Level8) characterStore._currentCharacter.level = 7;
      else if (this.currentXP < XPToLevel.Level9) characterStore._currentCharacter.level = 8;
      else if (this.currentXP < XPToLevel.Level10) characterStore._currentCharacter.level = 9;
      else if (this.currentXP < XPToLevel.Level11) characterStore._currentCharacter.level = 10;
      else if (this.currentXP < XPToLevel.Level12) characterStore._currentCharacter.level = 11;
      else if (this.currentXP < XPToLevel.Level13) characterStore._currentCharacter.level = 12;
      else if (this.currentXP < XPToLevel.Level14) characterStore._currentCharacter.level = 13;
      else if (this.currentXP < XPToLevel.Level15) characterStore._currentCharacter.level = 14;
      else if (this.currentXP < XPToLevel.Level16) characterStore._currentCharacter.level = 15;
      else if (this.currentXP < XPToLevel.Level17) characterStore._currentCharacter.level = 16;
      else if (this.currentXP < XPToLevel.Level18) characterStore._currentCharacter.level = 17;
      else if (this.currentXP < XPToLevel.Level19) characterStore._currentCharacter.level = 18;
      else if (this.currentXP < XPToLevel.Level20) characterStore._currentCharacter.level = 19;
      else if (this.currentXP >= XPToLevel.Level20) characterStore._currentCharacter.level = 20;

      const levelStr = `Level${this.level + 1}` as keyof typeof XPToLevel;
      characterStore._currentCharacter.nextLevelXP = XPToLevel[levelStr];

      healthAndRestsStore.setRemainingHitDice(
        originalLevel < this.level
          ? healthAndRestsStore.remainingHitDice + (this.level - originalLevel)
          : healthAndRestsStore.remainingHitDice - (originalLevel - this.level),
      );

      quickStatsStore.updateProficiencyBonus();
    },

    setCharacterClass(value: string): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.characterClass = value;
    },

    setCurrentXP(value: number): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.currentXP = isNaN(value)
        ? 0
        : constrainedNumberInput({ value });
    },

    setGainedXP(value: number): void {
      this._gainedXP = isNaN(value) ? 0 : constrainedNumberInput({ value });
    },

    setLevel(value: Level): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.level = value;
    },

    setName(value: string): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.name = value;
    },

    setNextLevelXP(value: number): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.nextLevelXP = value;
    },

    setRace(value: string): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.race = value;
    },
  },
});
