import { defineStore } from 'pinia';
import { useCharacterStore } from '../character.store';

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
      return characterStore.currentCharacter.characterClass;
    },
    currentXP: (): number => {
      const characterStore = useCharacterStore();
      return characterStore.currentCharacter.currentXP;
    },
    gainedXP: (state): number => {
      return state._gainedXP;
    },
    level: (): Level => {
      const characterStore = useCharacterStore();
      return characterStore.currentCharacter.level;
    },
    name: (): string => {
      const characterStore = useCharacterStore();
      return characterStore.currentCharacter.name;
    },
    nextLevelXP: (): number => {
      const characterStore = useCharacterStore();
      return characterStore.currentCharacter.nextLevelXP;
    },
    race: (): string => {
      const characterStore = useCharacterStore();
      return characterStore.currentCharacter.race;
    },
    XPProgress(): number {
      const levelStr: keyof typeof XPToLevel = `Level${this.level}`;
      return (this.currentXP - XPToLevel[levelStr]) / (this.nextLevelXP - XPToLevel[levelStr]);
    },
    XPRemainingToNextLevel(): number {
      return this.nextLevelXP - this.currentXP;
    },
  },

  actions: {
    setCharacterClass(value: string): void {
      const characterStore = useCharacterStore();
      characterStore.currentCharacter.characterClass = value;
    },
    setCurrentXP(value: number): void {
      const characterStore = useCharacterStore();
      characterStore.currentCharacter.currentXP = isNaN(value) ? 0 : value;
    },
    setGainedXP(value: number): void {
      this._gainedXP = value;
    },
    setLevel(value: Level): void {
      const characterStore = useCharacterStore();
      characterStore.currentCharacter.level = value;
    },
    setName(value: string): void {
      const characterStore = useCharacterStore();
      characterStore.currentCharacter.name = value;
    },
    setNextLevelXP(value: number): void {
      const characterStore = useCharacterStore();
      characterStore.currentCharacter.nextLevelXP = value;
    },
    setRace(value: string): void {
      const characterStore = useCharacterStore();
      characterStore.currentCharacter.race = value;
    },
  },
});
