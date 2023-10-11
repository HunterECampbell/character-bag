import { defineStore } from 'pinia';
import { useCharacterStore } from '../character.store';
import { constrainedNumberInput } from '@/utils';

export const useSkillsStore = defineStore('skillsStore', {
  persist: {
    storage: sessionStorage,
  },

  getters: {
    acrobatics: (): number => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.skills.acrobatics;
    },

    animalHandling: (): number => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.skills.animalHandling;
    },

    arcana: (): number => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.skills.arcana;
    },

    athletics: (): number => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.skills.athletics;
    },

    deception: (): number => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.skills.deception;
    },

    history: (): number => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.skills.history;
    },

    insight: (): number => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.skills.insight;
    },

    intimidation: (): number => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.skills.intimidation;
    },

    investigation: (): number => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.skills.investigation;
    },

    medicine: (): number => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.skills.medicine;
    },

    nature: (): number => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.skills.nature;
    },

    perception: (): number => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.skills.perception;
    },

    performance: (): number => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.skills.performance;
    },

    persuasion: (): number => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.skills.persuasion;
    },

    religion: (): number => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.skills.religion;
    },

    sleightOfHand: (): number => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.skills.sleightOfHand;
    },

    stealth: (): number => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.skills.stealth;
    },

    survival: (): number => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.skills.survival;
    },
  },

  actions: {
    calculateSkillBonus(value: number): number {
      return Math.floor((value - 10) / 2);
    },

    setAcrobatics(value: number): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.skills.acrobatics = isNaN(value)
        ? 0
        : constrainedNumberInput({ value, min: -5, max: 10 });
    },

    setAnimalHandling(value: number): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.skills.animalHandling = isNaN(value)
        ? 0
        : constrainedNumberInput({ value, min: -5, max: 10 });
    },

    setArcana(value: number): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.skills.arcana = isNaN(value)
        ? 0
        : constrainedNumberInput({ value, min: -5, max: 10 });
    },

    setAthletics(value: number): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.skills.athletics = isNaN(value)
        ? 0
        : constrainedNumberInput({ value, min: -5, max: 10 });
    },

    setDeception(value: number): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.skills.deception = isNaN(value)
        ? 0
        : constrainedNumberInput({ value, min: -5, max: 10 });
    },

    setHistory(value: number): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.skills.history = isNaN(value)
        ? 0
        : constrainedNumberInput({ value, min: -5, max: 10 });
    },

    setInsight(value: number): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.skills.insight = isNaN(value)
        ? 0
        : constrainedNumberInput({ value, min: -5, max: 10 });
    },

    setIntimidation(value: number): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.skills.intimidation = isNaN(value)
        ? 0
        : constrainedNumberInput({ value, min: -5, max: 10 });
    },

    setInvestigation(value: number): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.skills.investigation = isNaN(value)
        ? 0
        : constrainedNumberInput({ value, min: -5, max: 10 });
    },

    setMedicine(value: number): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.skills.medicine = isNaN(value)
        ? 0
        : constrainedNumberInput({ value, min: -5, max: 10 });
    },

    setNature(value: number): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.skills.nature = isNaN(value)
        ? 0
        : constrainedNumberInput({ value, min: -5, max: 10 });
    },

    setPerception(value: number): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.skills.perception = isNaN(value)
        ? 0
        : constrainedNumberInput({ value, min: -5, max: 10 });
    },

    setPerformance(value: number): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.skills.performance = isNaN(value)
        ? 0
        : constrainedNumberInput({ value, min: -5, max: 10 });
    },

    setPersuasion(value: number): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.skills.persuasion = isNaN(value)
        ? 0
        : constrainedNumberInput({ value, min: -5, max: 10 });
    },

    setReligion(value: number): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.skills.religion = isNaN(value)
        ? 0
        : constrainedNumberInput({ value, min: -5, max: 10 });
    },

    setSleightOfHand(value: number): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.skills.sleightOfHand = isNaN(value)
        ? 0
        : constrainedNumberInput({ value, min: -5, max: 10 });
    },

    setStealth(value: number): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.skills.stealth = isNaN(value)
        ? 0
        : constrainedNumberInput({ value, min: -5, max: 10 });
    },

    setSurvival(value: number): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.skills.survival = isNaN(value)
        ? 0
        : constrainedNumberInput({ value, min: -5, max: 10 });
    },
  },
});
