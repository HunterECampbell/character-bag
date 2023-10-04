import { defineStore } from 'pinia';

export const useDiceStore = defineStore('dice', {
  actions: {
    rollDice({ howMany, diceType }: { howMany: number; diceType: number }): number {
      const max: number = howMany * diceType;
      const min: number = howMany;

      return Math.floor(Math.random() * (max - min + 1) + min);
    },
  },
});
