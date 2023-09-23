import { createTestingPinia } from '@pinia/testing';
import { HitDiceDieOptions } from '@/types';

import { useAbilityScoresStore } from '../../abilityScores/abilityScores.store';
import { useCharacterStore } from '@/stores/character/character.store';
import { initialState, useHealthAndRestsStore } from '../healthAndRests.store';

import type { HealthAndRestsStoreState } from '../healthAndRests.store';

describe('stores/character/healthAndRests.store', () => {
  beforeEach(() => {
    createTestingPinia({ initialState, stubActions: false });
  });

  describe('#state', () => {
    it('Initializes #HealthAndRests Store with #initialState', () => {
      const healthAndRestsStore = useHealthAndRestsStore();
      const state = healthAndRestsStore.$state;
      const expectedInitialState: HealthAndRestsStoreState = {
        _damageReceived: 0,
        _healthGained: 0,
        _shortRestDice: 6,
        _shortRestHitDice: 1,
        _shortRestRecovery: 0,
      };
      expect(state).toEqual(expectedInitialState);
    });
  });

  describe('#getters', () => {
    describe('#currentHP', () => {
      it("Returns #character state's #_currentCharacter.currentHP", () => {
        const characterStore = useCharacterStore();
        const healthAndRestsStore = useHealthAndRestsStore();
        characterStore.$state._currentCharacter.currentHP = 10;

        expect(healthAndRestsStore.currentHP).toBe(
          characterStore.$state._currentCharacter.currentHP,
        );
      });
    });

    describe('#damageReceived', () => {
      it("Returns #healthAndRests state's #_damageReceived", () => {
        const healthAndRestsStore = useHealthAndRestsStore();
        healthAndRestsStore.$state._damageReceived = 5;

        expect(healthAndRestsStore.damageReceived).toBe(healthAndRestsStore.$state._damageReceived);
      });
    });

    describe('#healthGained', () => {
      it("Returns #healthAndRests state's #_healthGained", () => {
        const healthAndRestsStore = useHealthAndRestsStore();
        healthAndRestsStore.$state._healthGained = 5;

        expect(healthAndRestsStore.healthGained).toBe(healthAndRestsStore.$state._healthGained);
      });
    });
    describe('#HPPercent', () => {
      it('Returns the correct percentages based on #currentHP and #totalMaxHP', () => {
        const characterStore = useCharacterStore();
        const healthAndRestsStore = useHealthAndRestsStore();
        characterStore.$state._currentCharacter.maxHP = 5;
        characterStore.$state._currentCharacter.temporaryHP = 5;
        characterStore.$state._currentCharacter.currentHP = 0;

        let progress = 0;
        while (healthAndRestsStore.currentHP < healthAndRestsStore.totalMaxHP) {
          healthAndRestsStore.setCurrentHP(progress);
          expect(healthAndRestsStore.HPPercent).toBe(
            healthAndRestsStore.currentHP / healthAndRestsStore.totalMaxHP,
          );
          progress++;
        }
      });
    });

    describe('#maxHP', () => {
      it("Returns #character state's #_currentCharacter.maxHP", () => {
        const characterStore = useCharacterStore();
        const healthAndRestsStore = useHealthAndRestsStore();
        characterStore.$state._currentCharacter.maxHP = 10;

        expect(healthAndRestsStore.maxHP).toBe(characterStore.$state._currentCharacter.maxHP);
      });
    });

    describe('#maximumHealing', () => {
      it('Returns the max amount of healing based on #currentHP and #totalMaxHP', () => {
        const characterStore = useCharacterStore();
        const healthAndRestsStore = useHealthAndRestsStore();
        characterStore.$state._currentCharacter.maxHP = 5;
        characterStore.$state._currentCharacter.temporaryHP = 5;
        characterStore.$state._currentCharacter.currentHP = 0;

        let progress = 0;
        while (healthAndRestsStore.currentHP < healthAndRestsStore.totalMaxHP) {
          healthAndRestsStore.setCurrentHP(progress);
          expect(healthAndRestsStore.maximumHealing).toBe(
            healthAndRestsStore.totalMaxHP - healthAndRestsStore.currentHP,
          );
          progress++;
        }
      });
    });

    describe('#remainingHitDice', () => {
      it("Returns #character state's #_currentCharacter.remainingHitDice", () => {
        const characterStore = useCharacterStore();
        const healthAndRestsStore = useHealthAndRestsStore();
        characterStore.$state._currentCharacter.remainingHitDice = 5;

        expect(healthAndRestsStore.remainingHitDice).toBe(
          characterStore.$state._currentCharacter.remainingHitDice,
        );
      });
    });

    describe('#shortRestDice', () => {
      it("Returns #healthAndRests state's #_shortRestDice", () => {
        const healthAndRestsStore = useHealthAndRestsStore();
        healthAndRestsStore.$state._shortRestDice = HitDiceDieOptions.D8;

        expect(healthAndRestsStore.shortRestDice).toBe(healthAndRestsStore.$state._shortRestDice);
      });
    });

    describe('#shortRestHitDice', () => {
      it("Returns #healthAndRests state's #_shortRestHitDice", () => {
        const healthAndRestsStore = useHealthAndRestsStore();
        healthAndRestsStore.$state._shortRestHitDice = 5;

        expect(healthAndRestsStore.shortRestHitDice).toBe(
          healthAndRestsStore.$state._shortRestHitDice,
        );
      });
    });

    describe('#shortRestRecovery', () => {
      it("Returns #healthAndRests state's #_shortRestRecovery", () => {
        const healthAndRestsStore = useHealthAndRestsStore();
        healthAndRestsStore.$state._shortRestRecovery = 5;

        expect(healthAndRestsStore.shortRestRecovery).toBe(
          healthAndRestsStore.$state._shortRestRecovery,
        );
      });
    });

    describe('#shortRestRecoveryProgress', () => {
      it('Returns the short rest recovery progress based on #_shortRestRecovery and #maximumHealing', () => {
        const characterStore = useCharacterStore();
        const healthAndRestsStore = useHealthAndRestsStore();
        characterStore.$state._currentCharacter.maxHP = 5;
        characterStore.$state._currentCharacter.temporaryHP = 5;
        characterStore.$state._currentCharacter.currentHP = 0;
        healthAndRestsStore.$state._shortRestRecovery = 0;

        let progress = 0;
        while (healthAndRestsStore.currentHP < healthAndRestsStore.totalMaxHP) {
          healthAndRestsStore.setCurrentHP(progress);
          expect(healthAndRestsStore.shortRestRecoveryProgress).toBe(
            healthAndRestsStore._shortRestRecovery / healthAndRestsStore.maximumHealing,
          );
          progress++;
        }
      });
    });

    describe('#temporaryHP', () => {
      it("Returns #character state's #_currentCharacter.temporaryHP", () => {
        const characterStore = useCharacterStore();
        const healthAndRestsStore = useHealthAndRestsStore();
        characterStore.$state._currentCharacter.temporaryHP = 10;

        expect(healthAndRestsStore.temporaryHP).toBe(
          characterStore.$state._currentCharacter.temporaryHP,
        );
      });
    });

    describe('#totalMaxHP', () => {
      it('Returns #maxHP + #temporaryHP', () => {
        const characterStore = useCharacterStore();
        const healthAndRestsStore = useHealthAndRestsStore();
        const max = 10;
        const temp = 5;
        characterStore.$state._currentCharacter.maxHP = max;
        characterStore.$state._currentCharacter.temporaryHP = temp;

        expect(healthAndRestsStore.totalMaxHP).toBe(max + temp);
      });
    });
  });

  describe('#actions', () => {
    describe('#autoRollShortRest', () => {
      it("Rolls a random value within correct range and sets #healthAndRestsStore state's _shortRestRecovery to that value", () => {
        const characterStore = useCharacterStore();
        const healthAndRestsStore = useHealthAndRestsStore();
        characterStore.$state._currentCharacter.maxHP = 10;
        characterStore.$state._currentCharacter.temporaryHP = 0;
        healthAndRestsStore.$state._shortRestHitDice = 1;
        healthAndRestsStore.$state._shortRestDice = HitDiceDieOptions.D6;

        for (let i = 0; i < 100; i++) {
          healthAndRestsStore.autoRollShortRest();
          expect(healthAndRestsStore.$state._shortRestRecovery).toBeGreaterThanOrEqual(
            healthAndRestsStore.$state._shortRestHitDice,
          );
          expect(healthAndRestsStore.$state._shortRestRecovery).toBeLessThanOrEqual(
            healthAndRestsStore.$state._shortRestDice,
          );
        }
      });

      it('Sets rolled value to #totalMaxHP if it is greater than #totalMaxHP', () => {
        const characterStore = useCharacterStore();
        const healthAndRestsStore = useHealthAndRestsStore();
        characterStore.$state._currentCharacter.maxHP = 1;
        characterStore.$state._currentCharacter.temporaryHP = 0;
        characterStore.$state._currentCharacter.currentHP = 0;
        healthAndRestsStore.$state._shortRestHitDice = 1;
        healthAndRestsStore.$state._shortRestDice = HitDiceDieOptions.D6;

        for (let i = 0; i < 100; i++) {
          healthAndRestsStore.autoRollShortRest();
          expect(healthAndRestsStore.$state._shortRestRecovery).toBe(
            healthAndRestsStore.totalMaxHP,
          );
        }
      });

      it("Adds constitution bonus by using #abilityScore store's #calculateAbilityScoreBonus with #constitution", () => {
        const abilityScoresStore = useAbilityScoresStore();
        const healthAndRestsStore = useHealthAndRestsStore();
        const spy = vi.spyOn(abilityScoresStore, 'calculateAbilityScoreBonus');

        healthAndRestsStore.autoRollShortRest();

        expect(spy).toHaveBeenCalled();
        expect(spy).toHaveBeenCalledWith(abilityScoresStore.constitution);
      });
    });
    describe('#setCurrentHP', () => {
      it("Sets #character state's #_currentCharacter.currentHP", () => {
        const characterStore = useCharacterStore();
        const healthAndRestsStore = useHealthAndRestsStore();
        characterStore.$state._currentCharacter.maxHP = 10;
        characterStore.$state._currentCharacter.currentHP = 0;
        const newHP = 10;

        healthAndRestsStore.setCurrentHP(newHP);

        expect(characterStore.$state._currentCharacter.currentHP).toBe(newHP);
      });

      it("Sets #character state's #_currentCharacter.currentHP to 0 if value is NaN", () => {
        const characterStore = useCharacterStore();
        const healthAndRestsStore = useHealthAndRestsStore();
        characterStore.$state._currentCharacter.currentHP = 10;

        // @ts-expect-error Passing in a string to make sure the test passes
        healthAndRestsStore.setCurrentHP('0--0');

        expect(characterStore.$state._currentCharacter.currentHP).toBe(0);
      });

      it("Prevents #character state's #_currentCharacter.currentHP from being less than 0", () => {
        const characterStore = useCharacterStore();
        const healthAndRestsStore = useHealthAndRestsStore();
        characterStore.$state._currentCharacter.maxHP = 10;
        characterStore.$state._currentCharacter.temporaryHP = 0;
        characterStore.$state._currentCharacter.currentHP = 10;

        healthAndRestsStore.setCurrentHP(-10);

        expect(characterStore._currentCharacter.currentHP).toBe(0);
      });

      it("Prevents #character state's #_currentCharacter.currentHP from being greater than #totalMaxHP", () => {
        const characterStore = useCharacterStore();
        const healthAndRestsStore = useHealthAndRestsStore();
        characterStore.$state._currentCharacter.maxHP = 10;
        characterStore.$state._currentCharacter.temporaryHP = 0;
        characterStore.$state._currentCharacter.currentHP = 10;

        healthAndRestsStore.setCurrentHP(20);

        expect(characterStore._currentCharacter.currentHP).toBe(10);
        expect(characterStore._currentCharacter.currentHP).toBe(healthAndRestsStore.totalMaxHP);
      });

      it("Reset #character state's #_currentCharacter.deathSaves if #_currentCharacter.currentHP is increased", () => {
        const characterStore = useCharacterStore();
        const healthAndRestsStore = useHealthAndRestsStore();
        characterStore.$state._currentCharacter.maxHP = 10;
        characterStore.$state._currentCharacter.temporaryHP = 0;
        characterStore.$state._currentCharacter.currentHP = 0;
        characterStore.$state._currentCharacter.deathSaves.succeeded = [true, true, true];
        characterStore.$state._currentCharacter.deathSaves.failed = [true, true, false];

        healthAndRestsStore.setCurrentHP(1);

        expect(characterStore.$state._currentCharacter.deathSaves.succeeded).toEqual([
          false,
          false,
          false,
        ]);
        expect(characterStore.$state._currentCharacter.deathSaves.failed).toEqual([
          false,
          false,
          false,
        ]);
      });

      it("Do not reset #character state's #_currentCharacter.deathSaves if #_currentCharacter.currentHP is decreased", () => {
        const characterStore = useCharacterStore();
        const healthAndRestsStore = useHealthAndRestsStore();
        characterStore.$state._currentCharacter.maxHP = 10;
        characterStore.$state._currentCharacter.temporaryHP = 0;
        characterStore.$state._currentCharacter.currentHP = 1;
        characterStore.$state._currentCharacter.deathSaves.succeeded = [true, true, true];
        characterStore.$state._currentCharacter.deathSaves.failed = [true, true, false];

        healthAndRestsStore.setCurrentHP(0);

        expect(characterStore.$state._currentCharacter.deathSaves.succeeded).toEqual([
          true,
          true,
          true,
        ]);
        expect(characterStore.$state._currentCharacter.deathSaves.failed).toEqual([
          true,
          true,
          false,
        ]);
      });
    });

    describe('#setDamageReceived', () => {
      it("Sets #healthAndRests state's #_damageReceived", () => {
        const healthAndRestsStore = useHealthAndRestsStore();
        healthAndRestsStore.$state._damageReceived = 0;
        const newDamage = 10;

        healthAndRestsStore.setDamageReceived(newDamage);

        expect(healthAndRestsStore.$state._damageReceived).toBe(newDamage);
      });

      it("Sets #healthAndRests state's #_damageReceived to 0 if value is NaN", () => {
        const healthAndRestsStore = useHealthAndRestsStore();
        healthAndRestsStore.$state._damageReceived = 10;

        // @ts-expect-error Passing in a string to make sure the test passes
        healthAndRestsStore.setDamageReceived('0--0');

        expect(healthAndRestsStore.$state._damageReceived).toBe(0);
      });

      it("Prevents #healthAndRests state's #_damageReceived from being less than 0", () => {
        const healthAndRestsStore = useHealthAndRestsStore();
        healthAndRestsStore.$state._damageReceived = 10;

        healthAndRestsStore.setDamageReceived(-10);

        expect(healthAndRestsStore.$state._damageReceived).toBe(0);
      });

      it("Prevents #healthAndRests state's #_damageReceived from being greater than #currentHP", () => {
        const characterStore = useCharacterStore();
        const healthAndRestsStore = useHealthAndRestsStore();
        characterStore.$state._currentCharacter.currentHP = 10;
        healthAndRestsStore.$state._damageReceived = 0;

        healthAndRestsStore.setDamageReceived(20);

        expect(healthAndRestsStore.$state._damageReceived).toBe(10);
        expect(healthAndRestsStore.$state._damageReceived).toBe(
          characterStore.currentCharacter.currentHP,
        );
      });
    });

    describe('#setHealthGained', () => {
      it("Sets #healthAndRests state's #_healthGained", () => {
        const healthAndRestsStore = useHealthAndRestsStore();
        healthAndRestsStore.$state._healthGained = 0;
        const newHealth = 10;

        healthAndRestsStore.setHealthGained(newHealth);

        expect(healthAndRestsStore.$state._healthGained).toBe(newHealth);
      });

      it("Sets #healthAndRests state's #_healthGained to 0 if value is NaN", () => {
        const healthAndRestsStore = useHealthAndRestsStore();
        healthAndRestsStore.$state._healthGained = 10;

        // @ts-expect-error Passing in a string to make sure the test passes
        healthAndRestsStore.setHealthGained('0--0');

        expect(healthAndRestsStore.$state._healthGained).toBe(0);
      });

      it("Prevents #healthAndRests state's #_healthGained from being less than 0", () => {
        const healthAndRestsStore = useHealthAndRestsStore();
        healthAndRestsStore.$state._healthGained = 10;

        healthAndRestsStore.setHealthGained(-10);

        expect(healthAndRestsStore.$state._healthGained).toBe(0);
      });

      it("Prevents #healthAndRests state's #_healthGained from being greater than #maximumHealing", () => {
        const characterStore = useCharacterStore();
        const healthAndRestsStore = useHealthAndRestsStore();
        characterStore.$state._currentCharacter.maxHP = 10;
        characterStore.$state._currentCharacter.temporaryHP = 0;
        characterStore.$state._currentCharacter.currentHP = 5;
        healthAndRestsStore.$state._healthGained = 0;

        healthAndRestsStore.setHealthGained(20);

        expect(healthAndRestsStore.$state._healthGained).toBe(5);
        expect(healthAndRestsStore.$state._healthGained).toBe(healthAndRestsStore.maximumHealing);
      });
    });

    describe('#setMaxHP', () => {
      it("Sets #character state's #_currentCharacter.maxHP", () => {
        const characterStore = useCharacterStore();
        const healthAndRestsStore = useHealthAndRestsStore();
        characterStore.$state._currentCharacter.maxHP = 0;
        const newHP = 10;

        healthAndRestsStore.setMaxHP(newHP);

        expect(characterStore.$state._currentCharacter.maxHP).toBe(newHP);
      });

      it("Sets #character state's #_currentCharacter.maxHP to 0 if value is NaN", () => {
        const characterStore = useCharacterStore();
        const healthAndRestsStore = useHealthAndRestsStore();
        characterStore.$state._currentCharacter.maxHP = 10;

        // @ts-expect-error Passing in a string to make sure the test passes
        healthAndRestsStore.setMaxHP('0--0');

        expect(characterStore.$state._currentCharacter.maxHP).toBe(0);
      });

      it("Prevents #character state's #_currentCharacter.maxHP from being less than 0", () => {
        const characterStore = useCharacterStore();
        const healthAndRestsStore = useHealthAndRestsStore();
        characterStore.$state._currentCharacter.maxHP = 10;
        characterStore.$state._currentCharacter.temporaryHP = 0;
        characterStore.$state._currentCharacter.currentHP = 10;

        healthAndRestsStore.setMaxHP(-10);

        expect(characterStore.$state._currentCharacter.maxHP).toBe(0);
      });

      it("Sets #character state's #_currentCharacter.currentHP to #totalMaxHP if #setMaxHP puts #totalMaxHP less than #_currentCharacter.currentHP", () => {
        const characterStore = useCharacterStore();
        const healthAndRestsStore = useHealthAndRestsStore();
        characterStore.$state._currentCharacter.maxHP = 10;
        characterStore.$state._currentCharacter.temporaryHP = 10;
        characterStore.$state._currentCharacter.currentHP = 20;

        healthAndRestsStore.setMaxHP(5);

        expect(characterStore._currentCharacter.currentHP).toBe(15);
        expect(characterStore._currentCharacter.currentHP).toBe(healthAndRestsStore.totalMaxHP);
      });
    });

    describe('#setRemainingHitDice', () => {
      it("Sets #character state's #_currentCharacter.remainingHitDice", () => {
        const characterStore = useCharacterStore();
        const healthAndRestsStore = useHealthAndRestsStore();
        characterStore.$state._currentCharacter.remainingHitDice = 0;
        const newDice = 2;

        healthAndRestsStore.setRemainingHitDice(newDice);

        expect(characterStore.$state._currentCharacter.remainingHitDice).toBe(newDice);
      });
    });

    describe('#setShortRestDice', () => {
      it("Sets #healthAndRests state's #_shortRestDice", () => {
        const healthAndRestsStore = useHealthAndRestsStore();
        healthAndRestsStore.$state._shortRestDice = HitDiceDieOptions.D6;

        healthAndRestsStore.setShortRestDice(HitDiceDieOptions.D8);

        expect(healthAndRestsStore.$state._shortRestDice).toBe(HitDiceDieOptions.D8);
      });
    });

    describe('#setShortRestHitDice', () => {
      it("Sets #healthAndRests state's #_shortRestHitDice", () => {
        const healthAndRestsStore = useHealthAndRestsStore();
        healthAndRestsStore.$state._shortRestHitDice = 1;
        const newDice = 2;

        healthAndRestsStore.setShortRestHitDice(newDice);

        expect(healthAndRestsStore.$state._shortRestHitDice).toBe(newDice);
      });
    });

    describe('#setShortRestRecovery', () => {
      it("Sets #healthAndRests state's #_shortRestRecovery", () => {
        const healthAndRestsStore = useHealthAndRestsStore();
        healthAndRestsStore.$state._shortRestRecovery = 0;
        const newRecovery = 5;

        healthAndRestsStore.setShortRestRecovery(newRecovery);

        expect(healthAndRestsStore.$state._shortRestRecovery).toBe(newRecovery);
      });

      it("Sets #healthAndRests state's #_shortRestRecovery to 0 if value is NaN", () => {
        const healthAndRestsStore = useHealthAndRestsStore();
        healthAndRestsStore.$state._shortRestRecovery = 10;

        // @ts-expect-error Passing in a string to make sure the test passes
        healthAndRestsStore.setShortRestRecovery('0--0');

        expect(healthAndRestsStore.$state._shortRestRecovery).toBe(0);
      });

      it("Prevents #healthAndRests state's #_shortRestRecovery from being less than 0", () => {
        const characterStore = useCharacterStore();
        const healthAndRestsStore = useHealthAndRestsStore();
        characterStore.$state._currentCharacter.maxHP = 10;
        characterStore.$state._currentCharacter.temporaryHP = 0;
        characterStore.$state._currentCharacter.currentHP = 10;

        healthAndRestsStore.setShortRestRecovery(-10);

        expect(healthAndRestsStore.$state._shortRestRecovery).toBe(0);
      });

      it("Prevents #healthAndRests state's #_shortRestRecovery from being greater than #maximumHealing", () => {
        const characterStore = useCharacterStore();
        const healthAndRestsStore = useHealthAndRestsStore();
        characterStore.$state._currentCharacter.maxHP = 10;
        characterStore.$state._currentCharacter.temporaryHP = 0;
        characterStore.$state._currentCharacter.currentHP = 5;

        healthAndRestsStore.setShortRestRecovery(5);

        expect(healthAndRestsStore.$state._shortRestRecovery).toBe(5);
        expect(healthAndRestsStore.$state._shortRestRecovery).toBe(
          healthAndRestsStore.maximumHealing,
        );
      });
    });

    describe('#setTemporaryHP', () => {
      it("Sets #character state's #_currentCharacter.temporaryHP", () => {
        const characterStore = useCharacterStore();
        const healthAndRestsStore = useHealthAndRestsStore();
        characterStore.$state._currentCharacter.temporaryHP = 0;
        const newHP = 10;

        healthAndRestsStore.setTemporaryHP(newHP);

        expect(characterStore.$state._currentCharacter.temporaryHP).toBe(newHP);
      });

      it("Sets #character state's #_currentCharacter.temporaryHP to 0 if value is NaN", () => {
        const characterStore = useCharacterStore();
        const healthAndRestsStore = useHealthAndRestsStore();
        characterStore.$state._currentCharacter.temporaryHP = 10;

        // @ts-expect-error Passing in a string to make sure the test passes
        healthAndRestsStore.setTemporaryHP('0--0');

        expect(characterStore.$state._currentCharacter.temporaryHP).toBe(0);
      });

      it("Prevents #character state's #_currentCharacter.temporaryHP from being less than negative #_currentCharacter.maxHP", () => {
        const characterStore = useCharacterStore();
        const healthAndRestsStore = useHealthAndRestsStore();
        characterStore.$state._currentCharacter.maxHP = 10;
        characterStore.$state._currentCharacter.temporaryHP = 0;
        characterStore.$state._currentCharacter.currentHP = 10;

        healthAndRestsStore.setTemporaryHP(-20);

        expect(characterStore.$state._currentCharacter.temporaryHP).toBe(-10);
        expect(characterStore.$state._currentCharacter.temporaryHP).toBe(
          -characterStore.$state._currentCharacter.maxHP,
        );
      });

      it("Sets #character state's #_currentCharacter.currentHP to #totalMaxHP if #setTemporaryHP puts #totalMaxHP less than #_currentCharacter.currentHP", () => {
        const characterStore = useCharacterStore();
        const healthAndRestsStore = useHealthAndRestsStore();
        characterStore.$state._currentCharacter.maxHP = 10;
        characterStore.$state._currentCharacter.temporaryHP = 10;
        characterStore.$state._currentCharacter.currentHP = 20;

        healthAndRestsStore.setTemporaryHP(5);

        expect(characterStore._currentCharacter.currentHP).toBe(15);
        expect(characterStore._currentCharacter.currentHP).toBe(healthAndRestsStore.totalMaxHP);

        healthAndRestsStore.setTemporaryHP(-5);

        expect(characterStore._currentCharacter.currentHP).toBe(5);
        expect(characterStore._currentCharacter.currentHP).toBe(healthAndRestsStore.totalMaxHP);
      });
    });

    describe('#takeLongRest', () => {
      it("Sets #character state's #_currentCharacter.currentHP to #totalMaxHP", () => {
        const characterStore = useCharacterStore();
        const healthAndRestsStore = useHealthAndRestsStore();
        characterStore.$state._currentCharacter.maxHP = 10;
        characterStore.$state._currentCharacter.temporaryHP = 0;
        characterStore.$state._currentCharacter.currentHP = 2;

        healthAndRestsStore.takeLongRest();

        expect(characterStore.$state._currentCharacter.currentHP).toBe(10);
        expect(characterStore.$state._currentCharacter.currentHP).toBe(
          healthAndRestsStore.totalMaxHP,
        );
      });

      it("Sets #character state's #_currentCharacter.remainingHitDice to 1/2 of total hit dice (#_currentCharacter.level)", () => {
        const characterStore = useCharacterStore();
        const healthAndRestsStore = useHealthAndRestsStore();
        characterStore.$state._currentCharacter.level = 10;
        characterStore.$state._currentCharacter.remainingHitDice = 0;

        healthAndRestsStore.takeLongRest();

        expect(characterStore.$state._currentCharacter.remainingHitDice).toBe(5);
        expect(characterStore.$state._currentCharacter.remainingHitDice).toBe(
          characterStore.$state._currentCharacter.level / 2,
        );

        healthAndRestsStore.takeLongRest();

        expect(characterStore.$state._currentCharacter.remainingHitDice).toBe(10);
        expect(characterStore.$state._currentCharacter.remainingHitDice).toBe(
          characterStore.$state._currentCharacter.level,
        );
      });

      it("If setting #character state's #_currentCharacter.remainingHitDice to 1/2 of total hit dice is greater than total, then set it to total", () => {
        const characterStore = useCharacterStore();
        const healthAndRestsStore = useHealthAndRestsStore();
        characterStore.$state._currentCharacter.level = 5;
        characterStore.$state._currentCharacter.remainingHitDice = 0;

        healthAndRestsStore.takeLongRest();
        healthAndRestsStore.takeLongRest();
        healthAndRestsStore.takeLongRest();

        expect(characterStore.$state._currentCharacter.remainingHitDice).toBe(5);
      });

      it('Resets used spell slots', () => {
        const characterStore = useCharacterStore();
        const healthAndRestsStore = useHealthAndRestsStore();
        characterStore.$state._currentCharacter.spellSlotsUsed = {
          1: [1],
          2: [1, 1],
          3: [1, 1, 1],
          4: [1, 1, 1, 1],
          5: [1, 1, 1, 1, 1],
          6: [1, 1, 1, 1, 1, 1],
          7: [1, 1, 1, 1, 1, 1, 1],
          8: [1, 1, 1, 1, 1, 1, 1, 1],
          9: [1, 1, 1, 1, 1, 1, 1, 1, 1],
        };

        healthAndRestsStore.takeLongRest();

        expect(characterStore.$state._currentCharacter.spellSlotsUsed).toEqual({
          1: [0],
          2: [0, 0],
          3: [0, 0, 0],
          4: [0, 0, 0, 0],
          5: [0, 0, 0, 0, 0],
          6: [0, 0, 0, 0, 0, 0],
          7: [0, 0, 0, 0, 0, 0, 0],
          8: [0, 0, 0, 0, 0, 0, 0, 0],
          9: [0, 0, 0, 0, 0, 0, 0, 0, 0],
        });
      });
    });

    describe('#takeShortRest', () => {
      it("Increases #character store's #_currentCharacter.currentHP based on #healthAndRests store's #_shortRestRecovery", () => {
        const characterStore = useCharacterStore();
        const healthAndRestsStore = useHealthAndRestsStore();
        characterStore.$state._currentCharacter.maxHP = 10;
        characterStore.$state._currentCharacter.temporaryHP = 0;
        characterStore.$state._currentCharacter.currentHP = 0;
        healthAndRestsStore.$state._shortRestRecovery = 5;

        healthAndRestsStore.takeShortRest();

        expect(characterStore.$state._currentCharacter.currentHP).toBe(5);

        healthAndRestsStore.$state._shortRestRecovery = 2;
        healthAndRestsStore.takeShortRest();

        expect(characterStore.$state._currentCharacter.currentHP).toBe(7);
      });

      it("If #healthAndRests store's #_shortRestRecovery is greater than #totalMaxHP, set #character store's #_currentCharacter.currentHP to #totalMaxHP", () => {
        const characterStore = useCharacterStore();
        const healthAndRestsStore = useHealthAndRestsStore();
        characterStore.$state._currentCharacter.maxHP = 7;
        characterStore.$state._currentCharacter.temporaryHP = 0;
        characterStore.$state._currentCharacter.currentHP = 0;
        characterStore.$state._currentCharacter.remainingHitDice = 10;
        healthAndRestsStore.$state._shortRestRecovery = 5;

        healthAndRestsStore.takeShortRest();
        healthAndRestsStore.$state._shortRestRecovery = 5;
        healthAndRestsStore.takeShortRest();

        expect(characterStore.$state._currentCharacter.currentHP).toBe(7);
      });

      it("Reduces #character store's #_currentCharacter.remainingHitDice by #healthAndRests store's #_shortRestHitDice", () => {
        const characterStore = useCharacterStore();
        const healthAndRestsStore = useHealthAndRestsStore();
        characterStore.$state._currentCharacter.remainingHitDice = 5;
        healthAndRestsStore.$state._shortRestHitDice = 2;

        healthAndRestsStore.takeShortRest();

        expect(characterStore.$state._currentCharacter.remainingHitDice).toBe(3);
      });

      it("If #character store's #_currentCharachter.remainingHitDice is less than 0, set it to 0", () => {
        const characterStore = useCharacterStore();
        const healthAndRestsStore = useHealthAndRestsStore();
        characterStore.$state._currentCharacter.remainingHitDice = 5;
        healthAndRestsStore.$state._shortRestHitDice = 2;

        healthAndRestsStore.takeShortRest();
        healthAndRestsStore.$state._shortRestHitDice = 2;
        healthAndRestsStore.takeShortRest();
        healthAndRestsStore.$state._shortRestHitDice = 2;
        healthAndRestsStore.takeShortRest();

        expect(characterStore.$state._currentCharacter.remainingHitDice).toBe(0);
      });

      it('Only updates values if there are available hit dice', () => {
        const characterStore = useCharacterStore();
        const healthAndRestsStore = useHealthAndRestsStore();
        characterStore.$state._currentCharacter.maxHP = 10;
        characterStore.$state._currentCharacter.temporaryHP = 0;
        characterStore.$state._currentCharacter.currentHP = 2;
        characterStore.$state._currentCharacter.remainingHitDice = 0;
        healthAndRestsStore.$state._shortRestHitDice = 2;
        healthAndRestsStore.$state._shortRestRecovery = 5;

        healthAndRestsStore.takeShortRest();

        expect(characterStore.$state._currentCharacter.currentHP).toBe(2);
        expect(characterStore.$state._currentCharacter.remainingHitDice).toBe(0);
      });

      it("Sets #healthAndRests store's #_shortRestHitDice, #_shortRestDice, and #_shortRestRecovery to their defaults", () => {
        const healthAndRestsStore = useHealthAndRestsStore();
        healthAndRestsStore.$state._shortRestHitDice = 10;
        healthAndRestsStore.$state._shortRestDice = HitDiceDieOptions.D12;
        healthAndRestsStore.$state._shortRestRecovery = 20;

        healthAndRestsStore.takeShortRest();

        expect(healthAndRestsStore.$state._shortRestHitDice).toBe(1);
        expect(healthAndRestsStore.$state._shortRestDice).toBe(HitDiceDieOptions.D6);
        expect(healthAndRestsStore.$state._shortRestRecovery).toBe(0);
      });
    });
  });
});
