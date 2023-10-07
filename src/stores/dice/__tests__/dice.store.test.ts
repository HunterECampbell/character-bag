import { createTestingPinia } from '@pinia/testing';

import { useDiceStore } from '@/stores/dice/dice.store';

describe('stores/dice/dice.store', () => {
  beforeEach(() => {
    createTestingPinia({ stubActions: false });
    vi.useFakeTimers();
  });

  describe('#actions', () => {
    describe('#rollDice', () => {
      it("Doesn't exceed the random generator boundaries", () => {
        const store = useDiceStore();

        for (let i = 0; i < 1000; i++) {
          const result = store.rollDice({ howMany: 1, diceType: 20 });

          expect(result).toBeLessThanOrEqual(20);
          expect(result).toBeGreaterThanOrEqual(1);
        }
      });

      it("Random tests don't exceed the random generator boundaries", () => {
        const store = useDiceStore();

        for (let i = 0; i < 1000; i++) {
          const howMany: number = Math.floor(Math.random() * (1000 - 1 + 1) + 1);
          const diceType: number = Math.floor(Math.random() * (100 - 20 + 1) + 1);

          const result = store.rollDice({ howMany, diceType });

          expect(result).toBeLessThanOrEqual(diceType * howMany);
          expect(result).toBeGreaterThanOrEqual(howMany);
        }
      });
    });

    describe('#rollPercentDice', () => {
      it("Doesn't exceed the random generator boundaries", () => {
        const store = useDiceStore();

        for (let i = 0; i < 1000; i++) {
          const result = store.rollPercentDice(1);

          expect(result).toBeLessThanOrEqual(100);
          expect(result).toBeGreaterThanOrEqual(10);
        }
      });

      it('Is always divisible by 10', () => {
        const store = useDiceStore();

        for (let i = 0; i < 1000; i++) {
          const result = store.rollPercentDice(1);

          expect(result % 10).toBe(0);
        }
      });

      it("Random tests don't exceed the random generator boundaries", () => {
        const store = useDiceStore();

        for (let i = 0; i < 1000; i++) {
          const howMany: number = Math.floor(Math.random() * (1000 - 1 + 1) + 1);

          const result = store.rollPercentDice(howMany);

          expect(result).toBeLessThanOrEqual(howMany * 100);
          expect(result).toBeGreaterThanOrEqual(howMany * 10);
          expect(result % 10).toBe(0);
        }
      });
    });
  });
});
