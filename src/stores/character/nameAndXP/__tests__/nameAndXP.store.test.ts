import { createTestingPinia } from '@pinia/testing';

import { initialState, useCharacterStore } from '@/stores/character/character.store';
import { useNameAndXPStore } from '../nameAndXP.store';

import type { NameAndXPStoreState } from '../nameAndXP.store';

describe('stores/character/nameAndXP.store', () => {
  beforeEach(() => {
    createTestingPinia({ initialState, stubActions: false });
  });

  describe('#state', () => {
    it('Initializes NameAndXP Store with initialState', () => {
      const nameAndXPStore = useNameAndXPStore();
      const state = nameAndXPStore.$state;
      const expectedInitialState: NameAndXPStoreState = {
        _gainedXP: 0,
      };
      expect(state).toEqual(expectedInitialState);
    });
  });

  describe('#getters', () => {
    describe('#characterClass', () => {
      it("Returns character state's #_currentCharacter.characterClass", () => {
        const characterStore = useCharacterStore();
        const nameAndXPStore = useNameAndXPStore();
        characterStore.$state._currentCharacter.characterClass = 'Barbarian';

        expect(nameAndXPStore.characterClass).toBe(
          characterStore.$state._currentCharacter.characterClass,
        );
      });
    });

    describe('#currentXP', () => {
      it("Returns character state's #_currentCharacter.currentXP", () => {
        const characterStore = useCharacterStore();
        const nameAndXPStore = useNameAndXPStore();
        characterStore.$state._currentCharacter.currentXP = 100;

        expect(nameAndXPStore.currentXP).toBe(characterStore.$state._currentCharacter.currentXP);
      });
    });

    describe('#gainedXP', () => {
      it("Returns nameAndXP state's #_gainedXP", () => {
        const nameAndXPStore = useNameAndXPStore();
        nameAndXPStore.$state._gainedXP = 100;

        expect(nameAndXPStore.gainedXP).toBe(nameAndXPStore.$state._gainedXP);
      });
    });

    describe('#level', () => {
      it("Returns character state's #_currentCharacter.level", () => {
        const characterStore = useCharacterStore();
        const nameAndXPStore = useNameAndXPStore();
        characterStore.$state._currentCharacter.currentXP = 2;

        expect(nameAndXPStore.level).toBe(characterStore.$state._currentCharacter.level);
      });
    });

    describe('#name', () => {
      it("Returns character state's #_currentCharacter.name", () => {
        const characterStore = useCharacterStore();
        const nameAndXPStore = useNameAndXPStore();
        characterStore.$state._currentCharacter.name = 'Ragnar';

        expect(nameAndXPStore.name).toBe(characterStore.$state._currentCharacter.name);
      });
    });

    describe('#nextLevelXP', () => {
      it("Returns character state's #_currentCharacter.nextLevelXP", () => {
        const characterStore = useCharacterStore();
        const nameAndXPStore = useNameAndXPStore();
        characterStore.$state._currentCharacter.nextLevelXP = 300;

        expect(nameAndXPStore.nextLevelXP).toBe(
          characterStore.$state._currentCharacter.nextLevelXP,
        );
      });
    });

    describe('#race', () => {
      it("Returns character state's #_currentCharacter.race", () => {
        const characterStore = useCharacterStore();
        const nameAndXPStore = useNameAndXPStore();
        characterStore.$state._currentCharacter.race = 'Aarakocra';

        expect(nameAndXPStore.race).toBe(characterStore.$state._currentCharacter.race);
      });
    });

    describe('#XPProgress', () => {
      it('Returns the correct percentages based on #currentXP and #nextLevelXP', () => {
        const characterStore = useCharacterStore();
        const nameAndXPStore = useNameAndXPStore();
        characterStore.$state._currentCharacter.currentXP = 0;
        characterStore.$state._currentCharacter.nextLevelXP = 100;

        let progress = 0;
        while (nameAndXPStore.currentXP < nameAndXPStore.nextLevelXP) {
          nameAndXPStore.setCurrentXP(parseInt((progress * 100).toFixed()));
          expect(nameAndXPStore.XPProgress).toBe(parseFloat(progress.toFixed(1)));
          progress += 0.1;
        }
      });
    });

    describe('#XPRemainingToNextLevel', () => {
      it('Returns remaining XP to next level', () => {
        const characterStore = useCharacterStore();
        const nameAndXPStore = useNameAndXPStore();
        characterStore.$state._currentCharacter.currentXP = 0;
        characterStore.$state._currentCharacter.nextLevelXP = 300;

        let progress = 0;
        while (nameAndXPStore.currentXP < nameAndXPStore.nextLevelXP) {
          nameAndXPStore.setCurrentXP(progress);
          expect(nameAndXPStore.XPRemainingToNextLevel).toBe(300 - progress);
          progress += 50;
        }
      });
    });
  });

  describe('#actions', async () => {
    describe('#setCharacterClass', () => {
      it("Sets character state's #_currentCharacter.characterClass", () => {
        const characterStore = useCharacterStore();
        const nameAndXPStore = useNameAndXPStore();
        characterStore.$state._currentCharacter.characterClass = '';
        const characterClass = 'Barbarian';

        nameAndXPStore.setCharacterClass(characterClass);

        expect(characterStore.$state._currentCharacter.characterClass).toBe(characterClass);
      });
    });

    describe('#setCurrentXP', () => {
      it("Sets character state's #_currentCharacter.currentXP", () => {
        const characterStore = useCharacterStore();
        const nameAndXPStore = useNameAndXPStore();
        characterStore.$state._currentCharacter.currentXP = 0;
        const currentXP = 100;

        nameAndXPStore.setCurrentXP(currentXP);

        expect(characterStore.$state._currentCharacter.currentXP).toBe(currentXP);
      });

      it("Sets character state's #_currentCharacter.currentXP to 0 if value is NaN", () => {
        const characterStore = useCharacterStore();
        const nameAndXPStore = useNameAndXPStore();
        characterStore.$state._currentCharacter.currentXP = 0;

        nameAndXPStore.setCurrentXP(parseInt('0--0'));

        expect(characterStore.$state._currentCharacter.currentXP).toBe(0);
      });
    });

    describe('#setGainedXP', () => {
      it("Sets nameAndXP state's #_gainedXP", () => {
        const nameAndXPStore = useNameAndXPStore();
        nameAndXPStore.$state._gainedXP = 0;
        const gainedXP = 100;

        nameAndXPStore.setGainedXP(gainedXP);

        expect(nameAndXPStore.$state._gainedXP).toBe(gainedXP);
      });
    });

    describe('#setLevel', () => {
      it("Sets character state's #_currentCharacter.level", () => {
        const characterStore = useCharacterStore();
        const nameAndXPStore = useNameAndXPStore();
        characterStore.$state._currentCharacter.level = 1;
        const level = 20;

        nameAndXPStore.setLevel(level);

        expect(characterStore.$state._currentCharacter.level).toBe(level);
      });
    });

    describe('#setName', () => {
      it("Sets character state's #_currentCharacter.name", () => {
        const characterStore = useCharacterStore();
        const nameAndXPStore = useNameAndXPStore();
        characterStore.$state._currentCharacter.name = '';
        const name = 'Ragnar';

        nameAndXPStore.setName(name);

        expect(characterStore.$state._currentCharacter.name).toBe(name);
      });
    });

    describe('#setNextLevelXP', () => {
      it("Sets character state's #_currentCharacter.nextLevelXP", () => {
        const characterStore = useCharacterStore();
        const nameAndXPStore = useNameAndXPStore();
        characterStore.$state._currentCharacter.nextLevelXP = 0;
        const nextLevelXP = 300;

        nameAndXPStore.setNextLevelXP(nextLevelXP);

        expect(characterStore.$state._currentCharacter.nextLevelXP).toBe(nextLevelXP);
      });
    });

    describe('#setRace', () => {
      it("Sets character state's #_currentCharacter.race", () => {
        const characterStore = useCharacterStore();
        const nameAndXPStore = useNameAndXPStore();
        characterStore.$state._currentCharacter.race = '';
        const race = 'Aarakocra';

        nameAndXPStore.setRace(race);

        expect(characterStore.$state._currentCharacter.race).toBe(race);
      });
    });
  });
});
