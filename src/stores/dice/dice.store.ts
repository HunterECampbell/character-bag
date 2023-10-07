import { defineStore } from 'pinia';

export const useDiceStore = defineStore('dice', {
  actions: {
    rollDice({ howMany, diceType }: { howMany: number; diceType: number }): number {
      if (howMany === 0 || diceType === 0) return 0;

      const max: number = howMany * diceType;
      const min: number = howMany;

      return Math.floor(Math.random() * (max - min + 1) + min);
    },

    rollPercentDice(howMany: number): number {
      if (howMany === 0) return 0;

      const max: number = howMany * 100;
      const min: number = howMany * 10;

      return Math.floor((Math.random() * (max - min + 1) + min) / 10) * 10;
    },
  },
});
