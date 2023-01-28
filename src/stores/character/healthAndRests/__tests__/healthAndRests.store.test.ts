import { createTestingPinia } from '@pinia/testing';

import { useCharacterStore } from '@/stores/character/character.store';
import { initialState, useHealthAndRestsStore } from '../healthAndRests.store';

import type { HealthAndRestsStoreState } from '../healthAndRests.store';

describe('stores/character/nameAndXP.store', () => {
  beforeEach(() => {
    createTestingPinia({ initialState, stubActions: false });
  });

  // describe('#state', () => {
  //   it('Initializes HealthAndRests Store with initialState', () => {
  //     const healthAndRestsStore = useHealthAndRestsStore();
  //     const state = healthAndRestsStore.$state;
  //     const expectedInitialState: HealthAndRestsStoreState = {};
  //     expect(state).toEqual(expectedInitialState);
  //   });
  // });

  describe('#getters', () => {
    describe('#currentHP', () => {
      it("Returns character state's #_currentCharacter.currentHP", () => {
        const characterStore = useCharacterStore();
        const healthAndRestsStore = useHealthAndRestsStore();
        characterStore.$state._currentCharacter.currentHP = 10;

        expect(healthAndRestsStore.currentHP).toBe(
          characterStore.$state._currentCharacter.currentHP,
        );
      });
    });
  });

  describe('#actions', async () => {
    describe('#setCurrentHP', () => {
      it("Sets character state's #_currentCharacter.currentHP", () => {
        const characterStore = useCharacterStore();
        const healthAndRestsStore = useHealthAndRestsStore();
        characterStore.$state._currentCharacter.currentHP = 0;
        const newHP = 10;

        healthAndRestsStore.setCurrentHP(newHP);

        expect(characterStore.$state._currentCharacter.currentHP).toBe(newHP);
      });

      it("Sets character state's #_currentCharacter.currentHP to 0 if value is NaN", () => {
        // ! TODO: Not working
        const characterStore = useCharacterStore();
        const healthAndRestsStore = useHealthAndRestsStore();
        characterStore.$state._currentCharacter.currentHP = 10;

        healthAndRestsStore.setCurrentHP(parseInt('0--0'));

        expect(characterStore.$state._currentCharacter.currentHP).toBe(0);
      });

      // TODO: totalMAXHP
      // it("Prevents #currentHP from being greater than #totalMaxHP", () => {});
    });
  });
});
