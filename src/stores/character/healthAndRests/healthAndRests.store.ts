import { defineStore } from 'pinia';
import { useCharacterStore } from '../character.store';
import { constrainedNumberInput } from '@/utils';

export interface HealthAndRestsStoreState {
  _damageReceived: number;
  _healthGained: number;
  _shortRestRecovery: number;
}
export const initialState: HealthAndRestsStoreState = {
  _damageReceived: 0,
  _healthGained: 0,
  _shortRestRecovery: 0,
};

export const useHealthAndRestsStore = defineStore('healthAndRests', {
  persist: {
    storage: sessionStorage,
  },

  state: (): HealthAndRestsStoreState => initialState,

  getters: {
    currentHP: (): number => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.currentHP;
    },
    damageReceived: (state: HealthAndRestsStoreState): number => {
      return state._damageReceived;
    },
    healthGained: (state: HealthAndRestsStoreState): number => {
      return state._healthGained;
    },
    HPPercent(): number {
      return this.currentHP / this.totalMaxHP;
    },
    maxHP: (): number => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.maxHP;
    },
    maximumHealing(): number {
      return this.totalMaxHP - this.currentHP;
    },
    remainingHitDice: (): number => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.remainingHitDice;
    },
    shortRestRecovery: (state: HealthAndRestsStoreState): number => {
      return state._shortRestRecovery;
    },
    shortRestRecoveryProgress(state: HealthAndRestsStoreState): number {
      return state._shortRestRecovery / this.maximumHealing;
    },
    temporaryHP: (): number => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.temporaryHP;
    },
    totalMaxHP(): number {
      return this.maxHP + this.temporaryHP;
    },
  },

  actions: {
    setCurrentHP(value: number): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.currentHP = isNaN(value)
        ? 0
        : constrainedNumberInput({ value, max: this.totalMaxHP });
    },
    setDamageReceived(value: number): void {
      this._damageReceived = isNaN(value)
        ? 0
        : constrainedNumberInput({ value, max: this.currentHP });
    },
    setHealthGained(value: number): void {
      this._healthGained = isNaN(value)
        ? 0
        : constrainedNumberInput({ value, max: this.maximumHealing });
    },
    setMaxHP(value: number): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.maxHP = isNaN(value) ? 0 : constrainedNumberInput({ value });
      if (this.currentHP > this.totalMaxHP) this.setCurrentHP(this.totalMaxHP);
    },
    setRemainingHitDice(value: number): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.remainingHitDice = value;
    },
    setShortRestRecovery(value: number): void {
      this._shortRestRecovery = isNaN(value)
        ? 0
        : constrainedNumberInput({ value, max: this.maximumHealing });
    },
    setTemporaryHP(value: number): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.temporaryHP = isNaN(value)
        ? 0
        : constrainedNumberInput({ value, min: -this.maxHP });
      if (this.currentHP > this.totalMaxHP) this.setCurrentHP(this.totalMaxHP);
    },
  },
});
