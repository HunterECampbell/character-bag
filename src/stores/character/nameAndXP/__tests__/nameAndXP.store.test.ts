import { createTestingPinia } from '@pinia/testing';

import { useCharacterStore } from '@/stores/character/character.store';
import { useQuickStatsStore } from '../../quickStats/quickStats.store';
import { initialState, useNameAndXPStore } from '../nameAndXP.store';

import { XPToLevel } from '@/consts';
import type { NameAndXPStoreState } from '../nameAndXP.store';

describe('stores/character/nameAndXP.store', () => {
  beforeEach(() => {
    createTestingPinia({ initialState, stubActions: false });
  });

  describe('#state', () => {
    it('Initializes #NameAndXP Store with #initialState', () => {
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
      it("Returns #character state's #_currentCharacter.characterClass", () => {
        const characterStore = useCharacterStore();
        const nameAndXPStore = useNameAndXPStore();
        characterStore.$state._currentCharacter.characterClass = 'Barbarian';

        expect(nameAndXPStore.characterClass).toBe(
          characterStore.$state._currentCharacter.characterClass,
        );
      });
    });

    describe('#currentXP', () => {
      it("Returns #character state's #_currentCharacter.currentXP", () => {
        const characterStore = useCharacterStore();
        const nameAndXPStore = useNameAndXPStore();
        characterStore.$state._currentCharacter.currentXP = 100;

        expect(nameAndXPStore.currentXP).toBe(characterStore.$state._currentCharacter.currentXP);
      });
    });

    describe('#gainedXP', () => {
      it("Returns #nameAndXP state's #_gainedXP", () => {
        const nameAndXPStore = useNameAndXPStore();
        nameAndXPStore.$state._gainedXP = 100;

        expect(nameAndXPStore.gainedXP).toBe(nameAndXPStore.$state._gainedXP);
      });
    });

    describe('#level', () => {
      it("Returns #character state's #_currentCharacter.level", () => {
        const characterStore = useCharacterStore();
        const nameAndXPStore = useNameAndXPStore();
        characterStore.$state._currentCharacter.currentXP = 2;

        expect(nameAndXPStore.level).toBe(characterStore.$state._currentCharacter.level);
      });
    });

    describe('#name', () => {
      it("Returns #character state's #_currentCharacter.name", () => {
        const characterStore = useCharacterStore();
        const nameAndXPStore = useNameAndXPStore();
        characterStore.$state._currentCharacter.name = 'Ragnar';

        expect(nameAndXPStore.name).toBe(characterStore.$state._currentCharacter.name);
      });
    });

    describe('#nextLevelXP', () => {
      it("Returns #character state's #_currentCharacter.nextLevelXP", () => {
        const characterStore = useCharacterStore();
        const nameAndXPStore = useNameAndXPStore();
        characterStore.$state._currentCharacter.nextLevelXP = 300;

        expect(nameAndXPStore.nextLevelXP).toBe(
          characterStore.$state._currentCharacter.nextLevelXP,
        );
      });
    });

    describe('#race', () => {
      it("Returns #character state's #_currentCharacter.race", () => {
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
        characterStore.$state._currentCharacter.currentXP = 900;
        characterStore.$state._currentCharacter.nextLevelXP = 1800;

        let progress = 0;
        while (nameAndXPStore.currentXP < nameAndXPStore.nextLevelXP) {
          nameAndXPStore.setCurrentXP(progress);
          expect(nameAndXPStore.XPProgress).toBe(
            (nameAndXPStore.currentXP - XPToLevel[`Level${nameAndXPStore.level}`]) /
              (nameAndXPStore.nextLevelXP - XPToLevel[`Level${nameAndXPStore.level}`]),
          );
          progress += 10;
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

  describe('#actions', () => {
    describe('#addXP', () => {
      it("Adds XP to #character state's #_currentXP", () => {
        const characterStore = useCharacterStore();
        const nameAndXPStore = useNameAndXPStore();
        characterStore.$state._currentCharacter.currentXP = 0;
        const newXP = 100;

        nameAndXPStore._gainedXP = newXP;
        nameAndXPStore.addXP();

        expect(characterStore.$state._currentCharacter.currentXP).toBe(newXP);

        nameAndXPStore._gainedXP = newXP;
        nameAndXPStore.addXP();

        expect(characterStore.$state._currentCharacter.currentXP).toBe(newXP * 2);
      });

      it("Clears #nameAndXP state's #_gainedXP", () => {
        const characterStore = useCharacterStore();
        const nameAndXPStore = useNameAndXPStore();
        characterStore.$state._currentCharacter.currentXP = 0;
        const newXP = 100;

        nameAndXPStore._gainedXP = newXP;
        nameAndXPStore.addXP();

        expect(nameAndXPStore.$state._gainedXP).toBe(0);
      });
    });

    describe('#calculateLevel', () => {
      it("Sets #character state's level to 1 if XP is below level 2's requirements", () => {
        const characterStore = useCharacterStore();
        const nameAndXPStore = useNameAndXPStore();
        characterStore.$state._currentCharacter.level = 2;
        characterStore.$state._currentCharacter.currentXP = XPToLevel.Level1;

        nameAndXPStore.calculateLevel();

        expect(characterStore.$state._currentCharacter.level).toBe(1);
      });

      it("Sets #character state's #_currentCharacter.level to 2 if XP is below level 3's requirements", () => {
        const characterStore = useCharacterStore();
        const nameAndXPStore = useNameAndXPStore();
        characterStore.$state._currentCharacter.level = 1;
        characterStore.$state._currentCharacter.currentXP = XPToLevel.Level2;

        nameAndXPStore.calculateLevel();

        expect(characterStore.$state._currentCharacter.level).toBe(2);
      });

      it("Sets #character state's #_currentCharacter.level to 3 if XP is below level 4's requirements", () => {
        const characterStore = useCharacterStore();
        const nameAndXPStore = useNameAndXPStore();
        characterStore.$state._currentCharacter.level = 1;
        characterStore.$state._currentCharacter.currentXP = XPToLevel.Level3;

        nameAndXPStore.calculateLevel();

        expect(characterStore.$state._currentCharacter.level).toBe(3);
      });

      it("Sets #character state's #_currentCharacter.level to 4 if XP is below level 5's requirements", () => {
        const characterStore = useCharacterStore();
        const nameAndXPStore = useNameAndXPStore();
        characterStore.$state._currentCharacter.level = 1;
        characterStore.$state._currentCharacter.currentXP = XPToLevel.Level4;

        nameAndXPStore.calculateLevel();

        expect(characterStore.$state._currentCharacter.level).toBe(4);
      });

      it("Sets #character state's #_currentCharacter.level to 5 if XP is below level 6's requirements", () => {
        const characterStore = useCharacterStore();
        const nameAndXPStore = useNameAndXPStore();
        characterStore.$state._currentCharacter.level = 1;
        characterStore.$state._currentCharacter.currentXP = XPToLevel.Level5;

        nameAndXPStore.calculateLevel();

        expect(characterStore.$state._currentCharacter.level).toBe(5);
      });

      it("Sets #character state's #_currentCharacter.level to 6 if XP is below level 7's requirements", () => {
        const characterStore = useCharacterStore();
        const nameAndXPStore = useNameAndXPStore();
        characterStore.$state._currentCharacter.level = 1;
        characterStore.$state._currentCharacter.currentXP = XPToLevel.Level6;

        nameAndXPStore.calculateLevel();

        expect(characterStore.$state._currentCharacter.level).toBe(6);
      });

      it("Sets #character state's #_currentCharacter.level to 7 if XP is below level 8's requirements", () => {
        const characterStore = useCharacterStore();
        const nameAndXPStore = useNameAndXPStore();
        characterStore.$state._currentCharacter.level = 1;
        characterStore.$state._currentCharacter.currentXP = XPToLevel.Level7;

        nameAndXPStore.calculateLevel();

        expect(characterStore.$state._currentCharacter.level).toBe(7);
      });

      it("Sets #character state's #_currentCharacter.level to 8 if XP is below level 9's requirements", () => {
        const characterStore = useCharacterStore();
        const nameAndXPStore = useNameAndXPStore();
        characterStore.$state._currentCharacter.level = 1;
        characterStore.$state._currentCharacter.currentXP = XPToLevel.Level8;

        nameAndXPStore.calculateLevel();

        expect(characterStore.$state._currentCharacter.level).toBe(8);
      });

      it("Sets #character state's #_currentCharacter.level to 9 if XP is below level 10's requirements", () => {
        const characterStore = useCharacterStore();
        const nameAndXPStore = useNameAndXPStore();
        characterStore.$state._currentCharacter.level = 1;
        characterStore.$state._currentCharacter.currentXP = XPToLevel.Level9;

        nameAndXPStore.calculateLevel();

        expect(characterStore.$state._currentCharacter.level).toBe(9);
      });

      it("Sets #character state's #_currentCharacter.level to 10 if XP is below level 11's requirements", () => {
        const characterStore = useCharacterStore();
        const nameAndXPStore = useNameAndXPStore();
        characterStore.$state._currentCharacter.level = 1;
        characterStore.$state._currentCharacter.currentXP = XPToLevel.Level10;

        nameAndXPStore.calculateLevel();

        expect(characterStore.$state._currentCharacter.level).toBe(10);
      });

      it("Sets #character state's #_currentCharacter.level to 11 if XP is below level 12's requirements", () => {
        const characterStore = useCharacterStore();
        const nameAndXPStore = useNameAndXPStore();
        characterStore.$state._currentCharacter.level = 1;
        characterStore.$state._currentCharacter.currentXP = XPToLevel.Level11;

        nameAndXPStore.calculateLevel();

        expect(characterStore.$state._currentCharacter.level).toBe(11);
      });

      it("Sets #character state's #_currentCharacter.level to 12 if XP is below level 13's requirements", () => {
        const characterStore = useCharacterStore();
        const nameAndXPStore = useNameAndXPStore();
        characterStore.$state._currentCharacter.level = 1;
        characterStore.$state._currentCharacter.currentXP = XPToLevel.Level12;

        nameAndXPStore.calculateLevel();

        expect(characterStore.$state._currentCharacter.level).toBe(12);
      });

      it("Sets #character state's #_currentCharacter.level to 13 if XP is below level 14's requirements", () => {
        const characterStore = useCharacterStore();
        const nameAndXPStore = useNameAndXPStore();
        characterStore.$state._currentCharacter.level = 1;
        characterStore.$state._currentCharacter.currentXP = XPToLevel.Level13;

        nameAndXPStore.calculateLevel();

        expect(characterStore.$state._currentCharacter.level).toBe(13);
      });

      it("Sets #character state's #_currentCharacter.level to 14 if XP is below level 15's requirements", () => {
        const characterStore = useCharacterStore();
        const nameAndXPStore = useNameAndXPStore();
        characterStore.$state._currentCharacter.level = 1;
        characterStore.$state._currentCharacter.currentXP = XPToLevel.Level14;

        nameAndXPStore.calculateLevel();

        expect(characterStore.$state._currentCharacter.level).toBe(14);
      });

      it("Sets #character state's #_currentCharacter.level to 15 if XP is below level 16's requirements", () => {
        const characterStore = useCharacterStore();
        const nameAndXPStore = useNameAndXPStore();
        characterStore.$state._currentCharacter.level = 1;
        characterStore.$state._currentCharacter.currentXP = XPToLevel.Level15;

        nameAndXPStore.calculateLevel();

        expect(characterStore.$state._currentCharacter.level).toBe(15);
      });

      it("Sets #character state's #_currentCharacter.level to 16 if XP is below level 17's requirements", () => {
        const characterStore = useCharacterStore();
        const nameAndXPStore = useNameAndXPStore();
        characterStore.$state._currentCharacter.level = 1;
        characterStore.$state._currentCharacter.currentXP = XPToLevel.Level16;

        nameAndXPStore.calculateLevel();

        expect(characterStore.$state._currentCharacter.level).toBe(16);
      });

      it("Sets #character state's #_currentCharacter.level to 17 if XP is below level 18's requirements", () => {
        const characterStore = useCharacterStore();
        const nameAndXPStore = useNameAndXPStore();
        characterStore.$state._currentCharacter.level = 1;
        characterStore.$state._currentCharacter.currentXP = XPToLevel.Level17;

        nameAndXPStore.calculateLevel();

        expect(characterStore.$state._currentCharacter.level).toBe(17);
      });

      it("Sets #character state's #_currentCharacter.level to 18 if XP is below level 19's requirements", () => {
        const characterStore = useCharacterStore();
        const nameAndXPStore = useNameAndXPStore();
        characterStore.$state._currentCharacter.level = 1;
        characterStore.$state._currentCharacter.currentXP = XPToLevel.Level18;

        nameAndXPStore.calculateLevel();

        expect(characterStore.$state._currentCharacter.level).toBe(18);
      });

      it("Sets #character state's #_currentCharacter.level to 19 if XP is below level 20's requirements", () => {
        const characterStore = useCharacterStore();
        const nameAndXPStore = useNameAndXPStore();
        characterStore.$state._currentCharacter.level = 1;
        characterStore.$state._currentCharacter.currentXP = XPToLevel.Level19;

        nameAndXPStore.calculateLevel();

        expect(characterStore.$state._currentCharacter.level).toBe(19);
      });

      it("Sets #character state's #_currentCharacter.level to 20 if XP is greater than level 20's requirements", () => {
        const characterStore = useCharacterStore();
        const nameAndXPStore = useNameAndXPStore();
        characterStore.$state._currentCharacter.level = 1;
        characterStore.$state._currentCharacter.currentXP = XPToLevel.Level20;

        nameAndXPStore.calculateLevel();

        expect(characterStore.$state._currentCharacter.level).toBe(20);
      });

      it("Sets #character state's #_currentCharacter.nextLevelXP to one greater than the calculated level", () => {
        const characterStore = useCharacterStore();
        const nameAndXPStore = useNameAndXPStore();
        characterStore.$state._currentCharacter.level = 1;
        characterStore.$state._currentCharacter.currentXP = XPToLevel.Level2;
        characterStore.$state._currentCharacter.nextLevelXP = XPToLevel.Level2;

        nameAndXPStore.calculateLevel();

        expect(characterStore.$state._currentCharacter.nextLevelXP).toBe(XPToLevel.Level3);
      });

      it("Increments #character store's #_shortRestHitDice on level up", () => {
        const characterStore = useCharacterStore();
        const nameAndXPStore = useNameAndXPStore();
        characterStore.$state._currentCharacter.level = 1;
        characterStore.$state._currentCharacter.currentXP = XPToLevel.Level2;
        characterStore.$state._currentCharacter.remainingHitDice = 1;

        nameAndXPStore.calculateLevel();

        expect(characterStore.$state._currentCharacter.remainingHitDice).toBe(2);
      });

      it("Decrements #character store's #_shortRestHitDice on level down", () => {
        const characterStore = useCharacterStore();
        const nameAndXPStore = useNameAndXPStore();
        characterStore.$state._currentCharacter.level = 2;
        characterStore.$state._currentCharacter.currentXP = XPToLevel.Level1;
        characterStore.$state._currentCharacter.remainingHitDice = 1;

        nameAndXPStore.calculateLevel();

        expect(characterStore.$state._currentCharacter.remainingHitDice).toBe(0);
      });

      it("Calls #quickStats store's #updateProficiencyBonus()", () => {
        const nameAndXPStore = useNameAndXPStore();
        const quickStatsStore = useQuickStatsStore();
        const spy = vi.spyOn(quickStatsStore, 'updateProficiencyBonus');

        nameAndXPStore.calculateLevel();

        expect(spy).toHaveBeenCalled();
      });
    });

    describe('#setCharacterClass', () => {
      it("Sets #character state's #_currentCharacter.characterClass", () => {
        const characterStore = useCharacterStore();
        const nameAndXPStore = useNameAndXPStore();
        characterStore.$state._currentCharacter.characterClass = '';
        const characterClass = 'Barbarian';

        nameAndXPStore.setCharacterClass(characterClass);

        expect(characterStore.$state._currentCharacter.characterClass).toBe(characterClass);
      });
    });

    describe('#setCurrentXP', () => {
      it("Sets #character state's #_currentCharacter.currentXP", () => {
        const characterStore = useCharacterStore();
        const nameAndXPStore = useNameAndXPStore();
        characterStore.$state._currentCharacter.currentXP = 0;
        const currentXP = 100;

        nameAndXPStore.setCurrentXP(currentXP);

        expect(characterStore.$state._currentCharacter.currentXP).toBe(currentXP);
      });

      it("Sets #character state's #_currentCharacter.currentXP to 0 if value is NaN", () => {
        const characterStore = useCharacterStore();
        const nameAndXPStore = useNameAndXPStore();
        characterStore.$state._currentCharacter.currentXP = 10;

        // @ts-expect-error Passing in a string to make sure the test passes
        nameAndXPStore.setCurrentXP('0--0');

        expect(characterStore.$state._currentCharacter.currentXP).toBe(0);
      });

      it("Prevents #character state's #_currentCharacter.currentXP from being less than 0", () => {
        const characterStore = useCharacterStore();
        const nameAndXPStore = useNameAndXPStore();
        characterStore.$state._currentCharacter.currentXP = 10;

        nameAndXPStore.setCurrentXP(-10);

        expect(characterStore.$state._currentCharacter.currentXP).toBe(0);
      });
    });

    describe('#setGainedXP', () => {
      it("Sets #nameAndXP state's #_gainedXP", () => {
        const nameAndXPStore = useNameAndXPStore();
        nameAndXPStore.$state._gainedXP = 0;
        const gainedXP = 100;

        nameAndXPStore.setGainedXP(gainedXP);

        expect(nameAndXPStore.$state._gainedXP).toBe(gainedXP);
      });

      it("Sets #nameAndXP state's #_gainedXP to 0 if value is NaN", () => {
        const nameAndXPStore = useNameAndXPStore();
        nameAndXPStore.$state._gainedXP = 10;

        // @ts-expect-error Passing in a string to make sure the test passes
        nameAndXPStore.setGainedXP('0--0');

        expect(nameAndXPStore.$state._gainedXP).toBe(0);
      });

      it("Prevents #nameAndXP state's #_gainedXP from being less than 0", () => {
        const nameAndXPStore = useNameAndXPStore();
        nameAndXPStore.$state._gainedXP = 10;

        nameAndXPStore.setGainedXP(-10);

        expect(nameAndXPStore.$state._gainedXP).toBe(0);
      });
    });

    describe('#setLevel', () => {
      it("Sets #character state's #_currentCharacter.level", () => {
        const characterStore = useCharacterStore();
        const nameAndXPStore = useNameAndXPStore();
        characterStore.$state._currentCharacter.level = 1;
        const level = 20;

        nameAndXPStore.setLevel(level);

        expect(characterStore.$state._currentCharacter.level).toBe(level);
      });
    });

    describe('#setName', () => {
      it("Sets #character state's #_currentCharacter.name", () => {
        const characterStore = useCharacterStore();
        const nameAndXPStore = useNameAndXPStore();
        characterStore.$state._currentCharacter.name = '';
        const name = 'Ragnar';

        nameAndXPStore.setName(name);

        expect(characterStore.$state._currentCharacter.name).toBe(name);
      });
    });

    describe('#setNextLevelXP', () => {
      it("Sets #character state's #_currentCharacter.nextLevelXP", () => {
        const characterStore = useCharacterStore();
        const nameAndXPStore = useNameAndXPStore();
        characterStore.$state._currentCharacter.nextLevelXP = 0;
        const nextLevelXP = 300;

        nameAndXPStore.setNextLevelXP(nextLevelXP);

        expect(characterStore.$state._currentCharacter.nextLevelXP).toBe(nextLevelXP);
      });
    });

    describe('#setRace', () => {
      it("Sets #character state's #_currentCharacter.race", () => {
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
