import { defineStore } from 'pinia';
import { useAbilityScoresStore } from '../abilityScores/abilityScores.store';
import { useCharacterStore } from '../character.store';
import { useDeathSavesStore } from '../deathSaves/deathSaves.store';
import { useSpellsStore } from '../spells/spells.store';
import type { HitDiceDie, Level } from '@/types';
import { HitDiceDieOptions } from '@/types';
import { constrainedNumberInput } from '@/utils';

export interface HealthAndRestsStoreState {
  _damageReceived: number;
  _healthGained: number;
  _shortRestDice: HitDiceDie;
  _shortRestHitDice: Level;
  _shortRestRecovery: number;
}
export const initialState: HealthAndRestsStoreState = {
  _damageReceived: 0,
  _healthGained: 0,
  _shortRestDice: HitDiceDieOptions.D6,
  _shortRestHitDice: 1,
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

    shortRestDice: (state: HealthAndRestsStoreState): HitDiceDie => {
      return state._shortRestDice;
    },

    shortRestHitDice: (state: HealthAndRestsStoreState): Level => {
      return state._shortRestHitDice;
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
    autoRollShortRest(): void {
      const abilityScoresStore = useAbilityScoresStore();

      let value =
        Math.floor(Math.random() * (this.maximumHealing - this.shortRestHitDice + 1)) +
        this.shortRestHitDice;
      value += abilityScoresStore.calculateAbilityScoreBonus(abilityScoresStore.constitution);
      if (value > this.totalMaxHP) value = this.totalMaxHP;

      this.setShortRestRecovery(value);
    },

    setCurrentHP(value: number): void {
      const characterStore = useCharacterStore();
      const deathSavesStore = useDeathSavesStore();
      const originalHP = this.currentHP;
      characterStore._currentCharacter.currentHP = isNaN(value)
        ? 0
        : constrainedNumberInput({ value, max: this.totalMaxHP });
      if (this.currentHP > originalHP) deathSavesStore.resetSaves();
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
      characterStore._currentCharacter.remainingHitDice = constrainedNumberInput({ value });
    },

    setShortRestDice(value: HitDiceDie): void {
      this._shortRestDice = value;
    },

    setShortRestHitDice(value: Level): void {
      this._shortRestHitDice = value;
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

    takeLongRest(): void {
      const characterStore = useCharacterStore();
      const spellsStore = useSpellsStore();

      this.setCurrentHP(this.totalMaxHP);

      let hitDiceValue = this.remainingHitDice;
      hitDiceValue += Math.ceil(characterStore._currentCharacter.level / 2);
      if (hitDiceValue > characterStore._currentCharacter.level)
        hitDiceValue = characterStore._currentCharacter.level;
      this.setRemainingHitDice(hitDiceValue);

      spellsStore.resetUsedSpellSlots();
    },

    takeShortRest(): void {
      if (this.remainingHitDice > 0) {
        this.setCurrentHP(this.currentHP + this.shortRestRecovery);

        this.setRemainingHitDice(this.remainingHitDice - this.shortRestHitDice);
      }

      this.setShortRestHitDice(1);
      this.setShortRestDice(HitDiceDieOptions.D6);
      this.setShortRestRecovery(0);
    },
  },
});
