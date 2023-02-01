import { createTestingPinia } from '@pinia/testing';

import { useCharacterStore } from '@/stores/character/character.store';
import { useQuickStatsStore } from '../quickStats.store';

describe('stores/character/quickStats.store', () => {
  beforeEach(() => {
    createTestingPinia({ stubActions: false });
  });

  describe('#getters', () => {
    describe('#armorClass', () => {
      it("Returns #character state's #_currentCharacter.armorClass", () => {
        const characterStore = useCharacterStore();
        const quickStatsStore = useQuickStatsStore();
        characterStore.$state._currentCharacter.armorClass = 10;
        expect(quickStatsStore.armorClass).toBe(characterStore.$state._currentCharacter.armorClass);
      });
    });

    describe('#initiative', () => {
      it("Returns #character state's #_currentCharacter.initiative", () => {
        const characterStore = useCharacterStore();
        const quickStatsStore = useQuickStatsStore();
        characterStore.$state._currentCharacter.initiative = 10;
        expect(quickStatsStore.initiative).toBe(characterStore.$state._currentCharacter.initiative);
      });
    });

    describe('#proficiencyBonus', () => {
      it("Returns #character state's #_currentCharacter.proficiencyBonus", () => {
        const characterStore = useCharacterStore();
        const quickStatsStore = useQuickStatsStore();
        characterStore.$state._currentCharacter.proficiencyBonus = 2;
        expect(quickStatsStore.proficiencyBonus).toBe(
          characterStore.$state._currentCharacter.proficiencyBonus,
        );
      });
    });

    describe('#speed', () => {
      it("Returns #character state's #_currentCharacter.speed", () => {
        const characterStore = useCharacterStore();
        const quickStatsStore = useQuickStatsStore();
        characterStore.$state._currentCharacter.speed = 10;
        expect(quickStatsStore.speed).toBe(characterStore.$state._currentCharacter.speed);
      });
    });
  });

  describe('#actions', () => {
    describe('#setArmorClass', () => {
      it("Sets #character state's #_currentCharacter.armorClass", () => {
        const characterStore = useCharacterStore();
        const quickStatsStore = useQuickStatsStore();
        characterStore.$state._currentCharacter.armorClass = 0;
        const newArmorClass = 10;

        quickStatsStore.setArmorClass(newArmorClass);

        expect(characterStore.$state._currentCharacter.armorClass).toBe(newArmorClass);
      });

      it("Prevents #character state's #_currentCharacter.armorClass from being less than 0", () => {
        const characterStore = useCharacterStore();
        const quickStatsStore = useQuickStatsStore();
        characterStore.$state._currentCharacter.armorClass = 10;

        quickStatsStore.setArmorClass(-10);

        expect(characterStore.$state._currentCharacter.armorClass).toBe(0);
      });

      it("Prevents #character state's #_currentCharacter.armorClass from being greater than 100", () => {
        const characterStore = useCharacterStore();
        const quickStatsStore = useQuickStatsStore();
        characterStore.$state._currentCharacter.armorClass = 10;

        quickStatsStore.setArmorClass(200);

        expect(characterStore.$state._currentCharacter.armorClass).toBe(100);
      });
    });

    describe('#setInitiative', () => {
      it("Sets #character state's #_currentCharacter.initiative", () => {
        const characterStore = useCharacterStore();
        const quickStatsStore = useQuickStatsStore();
        characterStore.$state._currentCharacter.initiative = 0;
        const newInitiative = 10;

        quickStatsStore.setInitiative(newInitiative);

        expect(characterStore.$state._currentCharacter.initiative).toBe(newInitiative);
      });

      it("Prevents #character state's #_currentCharacter.initiative from being less than 0", () => {
        const characterStore = useCharacterStore();
        const quickStatsStore = useQuickStatsStore();
        characterStore.$state._currentCharacter.initiative = 10;

        quickStatsStore.setInitiative(-10);

        expect(characterStore.$state._currentCharacter.initiative).toBe(0);
      });

      it("Prevents #character state's #_currentCharacter.initiative from being greater than 100", () => {
        const characterStore = useCharacterStore();
        const quickStatsStore = useQuickStatsStore();
        characterStore.$state._currentCharacter.initiative = 10;

        quickStatsStore.setInitiative(200);

        expect(characterStore.$state._currentCharacter.initiative).toBe(100);
      });
    });

    describe('#setSpeed', () => {
      it("Sets #character state's #_currentCharacter.speed", () => {
        const characterStore = useCharacterStore();
        const quickStatsStore = useQuickStatsStore();
        characterStore.$state._currentCharacter.speed = 0;
        const newSpeed = 10;

        quickStatsStore.setSpeed(newSpeed);

        expect(characterStore.$state._currentCharacter.speed).toBe(newSpeed);
      });

      it("Prevents #character state's #_currentCharacter.speed from being less than 0", () => {
        const characterStore = useCharacterStore();
        const quickStatsStore = useQuickStatsStore();
        characterStore.$state._currentCharacter.speed = 10;

        quickStatsStore.setSpeed(-10);

        expect(characterStore.$state._currentCharacter.speed).toBe(0);
      });

      it("Prevents #character state's #_currentCharacter.speed from being greater than 100", () => {
        const characterStore = useCharacterStore();
        const quickStatsStore = useQuickStatsStore();
        characterStore.$state._currentCharacter.speed = 10;

        quickStatsStore.setSpeed(200);

        expect(characterStore.$state._currentCharacter.speed).toBe(100);
      });
    });

    describe('#updateProficiencyBonus', () => {
      it("Sets #character state's #_currentCharacter.proficiencyBonus to 2 if #_currentCharacter.level is between the range of 1-4", () => {
        const characterStore = useCharacterStore();
        const quickStatsStore = useQuickStatsStore();

        characterStore.$state._currentCharacter.level = 1;
        characterStore.$state._currentCharacter.proficiencyBonus = 3;
        quickStatsStore.updateProficiencyBonus();

        expect(characterStore.$state._currentCharacter.proficiencyBonus).toBe(2);

        characterStore.$state._currentCharacter.level = 2;
        characterStore.$state._currentCharacter.proficiencyBonus = 3;
        quickStatsStore.updateProficiencyBonus();

        expect(characterStore.$state._currentCharacter.proficiencyBonus).toBe(2);

        characterStore.$state._currentCharacter.level = 3;
        characterStore.$state._currentCharacter.proficiencyBonus = 3;
        quickStatsStore.updateProficiencyBonus();

        expect(characterStore.$state._currentCharacter.proficiencyBonus).toBe(2);

        characterStore.$state._currentCharacter.level = 4;
        characterStore.$state._currentCharacter.proficiencyBonus = 3;
        quickStatsStore.updateProficiencyBonus();

        expect(characterStore.$state._currentCharacter.proficiencyBonus).toBe(2);
      });

      it("Sets #character state's #_currentCharacter.proficiencyBonus to 3 if #_currentCharacter.level is between the range of 5-8", () => {
        const characterStore = useCharacterStore();
        const quickStatsStore = useQuickStatsStore();

        characterStore.$state._currentCharacter.level = 5;
        characterStore.$state._currentCharacter.proficiencyBonus = 2;
        quickStatsStore.updateProficiencyBonus();

        expect(characterStore.$state._currentCharacter.proficiencyBonus).toBe(3);

        characterStore.$state._currentCharacter.level = 6;
        characterStore.$state._currentCharacter.proficiencyBonus = 2;
        quickStatsStore.updateProficiencyBonus();

        expect(characterStore.$state._currentCharacter.proficiencyBonus).toBe(3);

        characterStore.$state._currentCharacter.level = 7;
        characterStore.$state._currentCharacter.proficiencyBonus = 2;
        quickStatsStore.updateProficiencyBonus();

        expect(characterStore.$state._currentCharacter.proficiencyBonus).toBe(3);

        characterStore.$state._currentCharacter.level = 8;
        characterStore.$state._currentCharacter.proficiencyBonus = 2;
        quickStatsStore.updateProficiencyBonus();

        expect(characterStore.$state._currentCharacter.proficiencyBonus).toBe(3);
      });

      it("Sets #character state's #_currentCharacter.proficiencyBonus to 4 if #_currentCharacter.level is between the range of 9-12", () => {
        const characterStore = useCharacterStore();
        const quickStatsStore = useQuickStatsStore();

        characterStore.$state._currentCharacter.level = 9;
        characterStore.$state._currentCharacter.proficiencyBonus = 2;
        quickStatsStore.updateProficiencyBonus();

        expect(characterStore.$state._currentCharacter.proficiencyBonus).toBe(4);

        characterStore.$state._currentCharacter.level = 10;
        characterStore.$state._currentCharacter.proficiencyBonus = 2;
        quickStatsStore.updateProficiencyBonus();

        expect(characterStore.$state._currentCharacter.proficiencyBonus).toBe(4);

        characterStore.$state._currentCharacter.level = 11;
        characterStore.$state._currentCharacter.proficiencyBonus = 2;
        quickStatsStore.updateProficiencyBonus();

        expect(characterStore.$state._currentCharacter.proficiencyBonus).toBe(4);

        characterStore.$state._currentCharacter.level = 12;
        characterStore.$state._currentCharacter.proficiencyBonus = 2;
        quickStatsStore.updateProficiencyBonus();

        expect(characterStore.$state._currentCharacter.proficiencyBonus).toBe(4);
      });

      it("Sets #character state's #_currentCharacter.proficiencyBonus to 5 if #_currentCharacter.level is between the range of 13-16", () => {
        const characterStore = useCharacterStore();
        const quickStatsStore = useQuickStatsStore();

        characterStore.$state._currentCharacter.level = 13;
        characterStore.$state._currentCharacter.proficiencyBonus = 2;
        quickStatsStore.updateProficiencyBonus();

        expect(characterStore.$state._currentCharacter.proficiencyBonus).toBe(5);

        characterStore.$state._currentCharacter.level = 14;
        characterStore.$state._currentCharacter.proficiencyBonus = 2;
        quickStatsStore.updateProficiencyBonus();

        expect(characterStore.$state._currentCharacter.proficiencyBonus).toBe(5);

        characterStore.$state._currentCharacter.level = 15;
        characterStore.$state._currentCharacter.proficiencyBonus = 2;
        quickStatsStore.updateProficiencyBonus();

        expect(characterStore.$state._currentCharacter.proficiencyBonus).toBe(5);

        characterStore.$state._currentCharacter.level = 16;
        characterStore.$state._currentCharacter.proficiencyBonus = 2;
        quickStatsStore.updateProficiencyBonus();

        expect(characterStore.$state._currentCharacter.proficiencyBonus).toBe(5);
      });

      it("Sets #character state's #_currentCharacter.proficiencyBonus to 6 if #_currentCharacter.level is between the range of 17-20", () => {
        const characterStore = useCharacterStore();
        const quickStatsStore = useQuickStatsStore();

        characterStore.$state._currentCharacter.level = 17;
        characterStore.$state._currentCharacter.proficiencyBonus = 2;
        quickStatsStore.updateProficiencyBonus();

        expect(characterStore.$state._currentCharacter.proficiencyBonus).toBe(6);

        characterStore.$state._currentCharacter.level = 18;
        characterStore.$state._currentCharacter.proficiencyBonus = 2;
        quickStatsStore.updateProficiencyBonus();

        expect(characterStore.$state._currentCharacter.proficiencyBonus).toBe(6);

        characterStore.$state._currentCharacter.level = 19;
        characterStore.$state._currentCharacter.proficiencyBonus = 2;
        quickStatsStore.updateProficiencyBonus();

        expect(characterStore.$state._currentCharacter.proficiencyBonus).toBe(6);

        characterStore.$state._currentCharacter.level = 20;
        characterStore.$state._currentCharacter.proficiencyBonus = 2;
        quickStatsStore.updateProficiencyBonus();

        expect(characterStore.$state._currentCharacter.proficiencyBonus).toBe(6);
      });
    });
  });
});
