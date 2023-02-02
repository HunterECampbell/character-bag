import { createTestingPinia } from '@pinia/testing';

import { useCharacterStore } from '@/stores/character/character.store';
import { useAbilityScores } from '../abilityScores.store';

describe('stores/character/abilityScores.store', () => {
  beforeEach(() => {
    createTestingPinia({ stubActions: false });
  });

  describe('#getters', () => {
    describe('#charismaLevel', () => {
      it("Returns #character state's #_currentCharacter.abilityScores.charisma", () => {
        const characterStore = useCharacterStore();
        const abilityScoresStore = useAbilityScores();
        characterStore.$state._currentCharacter.abilityScores.charisma = 10;
        expect(abilityScoresStore.charismaLevel).toBe(
          characterStore.$state._currentCharacter.abilityScores.charisma,
        );
      });
    });

    describe('#constitutionLevel', () => {
      it("Returns #character state's #_currentCharacter.abilityScores.constitution", () => {
        const characterStore = useCharacterStore();
        const abilityScoresStore = useAbilityScores();
        characterStore.$state._currentCharacter.abilityScores.constitution = 10;
        expect(abilityScoresStore.constitutionLevel).toBe(
          characterStore.$state._currentCharacter.abilityScores.constitution,
        );
      });
    });

    describe('#dexterityLevel', () => {
      it("Returns #character state's #_currentCharacter.abilityScores.dexterity", () => {
        const characterStore = useCharacterStore();
        const abilityScoresStore = useAbilityScores();
        characterStore.$state._currentCharacter.abilityScores.dexterity = 10;
        expect(abilityScoresStore.dexterityLevel).toBe(
          characterStore.$state._currentCharacter.abilityScores.dexterity,
        );
      });
    });

    describe('#intelligenceLevel', () => {
      it("Returns #character state's #_currentCharacter.abilityScores.intelligence", () => {
        const characterStore = useCharacterStore();
        const abilityScoresStore = useAbilityScores();
        characterStore.$state._currentCharacter.abilityScores.intelligence = 10;
        expect(abilityScoresStore.intelligenceLevel).toBe(
          characterStore.$state._currentCharacter.abilityScores.intelligence,
        );
      });
    });

    describe('#strengthLevel', () => {
      it("Returns #character state's #_currentCharacter.abilityScores.strength", () => {
        const characterStore = useCharacterStore();
        const abilityScoresStore = useAbilityScores();
        characterStore.$state._currentCharacter.abilityScores.strength = 10;
        expect(abilityScoresStore.strengthLevel).toBe(
          characterStore.$state._currentCharacter.abilityScores.strength,
        );
      });
    });

    describe('#wisdomLevel', () => {
      it("Returns #character state's #_currentCharacter.abilityScores.wisdom", () => {
        const characterStore = useCharacterStore();
        const abilityScoresStore = useAbilityScores();
        characterStore.$state._currentCharacter.abilityScores.wisdom = 10;
        expect(abilityScoresStore.wisdomLevel).toBe(
          characterStore.$state._currentCharacter.abilityScores.wisdom,
        );
      });
    });
  });

  describe('#actions', () => {
    describe('#calculateAbilityScoreBonus', () => {
      it('Calculates bonus based on ability level', () => {
        const abilityScoresStore = useAbilityScores();

        let mockLevel = 0;
        while (mockLevel <= 30) {
          const retVal = abilityScoresStore.calculateAbilityScoreBonus(mockLevel);
          expect(retVal).toBe(Math.floor((mockLevel - 10) / 2));
          mockLevel++;
        }
      });
    });

    describe('#setCharismaLevel', () => {
      it("Sets #character state's #_currentCharacter.abilityScores.charisma", () => {
        const characterStore = useCharacterStore();
        const abilityScoresStore = useAbilityScores();
        characterStore.$state._currentCharacter.abilityScores.charisma = 0;
        const newCharisma = 10;

        abilityScoresStore.setCharismaLevel(newCharisma);

        expect(characterStore.$state._currentCharacter.abilityScores.charisma).toBe(newCharisma);
      });

      it("Prevents #character state's #_currentCharacter.abilityScores.charisma from being less than 0", () => {
        const characterStore = useCharacterStore();
        const abilityScoresStore = useAbilityScores();
        characterStore.$state._currentCharacter.abilityScores.charisma = 10;

        abilityScoresStore.setCharismaLevel(-10);

        expect(characterStore.$state._currentCharacter.abilityScores.charisma).toBe(0);
      });

      it("Prevents #character state's #_currentCharacter.abilityScores.charisma from being greater than 30", () => {
        const characterStore = useCharacterStore();
        const abilityScoresStore = useAbilityScores();
        characterStore.$state._currentCharacter.abilityScores.charisma = 10;

        abilityScoresStore.setCharismaLevel(100);

        expect(characterStore.$state._currentCharacter.abilityScores.charisma).toBe(30);
      });
    });

    describe('#setConstitutionLevel', () => {
      it("Sets #character state's #_currentCharacter.abilityScores.constitution", () => {
        const characterStore = useCharacterStore();
        const abilityScoresStore = useAbilityScores();
        characterStore.$state._currentCharacter.abilityScores.constitution = 0;
        const newConstitution = 10;

        abilityScoresStore.setConstitutionLevel(newConstitution);

        expect(characterStore.$state._currentCharacter.abilityScores.constitution).toBe(
          newConstitution,
        );
      });

      it("Prevents #character state's #_currentCharacter.abilityScores.constitution from being less than 0", () => {
        const characterStore = useCharacterStore();
        const abilityScoresStore = useAbilityScores();
        characterStore.$state._currentCharacter.abilityScores.constitution = 10;

        abilityScoresStore.setConstitutionLevel(-10);

        expect(characterStore.$state._currentCharacter.abilityScores.constitution).toBe(0);
      });

      it("Prevents #character state's #_currentCharacter.abilityScores.constitution from being greater than 30", () => {
        const characterStore = useCharacterStore();
        const abilityScoresStore = useAbilityScores();
        characterStore.$state._currentCharacter.abilityScores.constitution = 10;

        abilityScoresStore.setConstitutionLevel(100);

        expect(characterStore.$state._currentCharacter.abilityScores.constitution).toBe(30);
      });
    });

    describe('#setDexterityLevel', () => {
      it("Sets #character state's #_currentCharacter.abilityScores.dexterity", () => {
        const characterStore = useCharacterStore();
        const abilityScoresStore = useAbilityScores();
        characterStore.$state._currentCharacter.abilityScores.dexterity = 0;
        const newDexterity = 10;

        abilityScoresStore.setDexterityLevel(newDexterity);

        expect(characterStore.$state._currentCharacter.abilityScores.dexterity).toBe(newDexterity);
      });

      it("Prevents #character state's #_currentCharacter.abilityScores.dexterity from being less than 0", () => {
        const characterStore = useCharacterStore();
        const abilityScoresStore = useAbilityScores();
        characterStore.$state._currentCharacter.abilityScores.dexterity = 10;

        abilityScoresStore.setDexterityLevel(-10);

        expect(characterStore.$state._currentCharacter.abilityScores.dexterity).toBe(0);
      });

      it("Prevents #character state's #_currentCharacter.abilityScores.dexterity from being greater than 30", () => {
        const characterStore = useCharacterStore();
        const abilityScoresStore = useAbilityScores();
        characterStore.$state._currentCharacter.abilityScores.dexterity = 10;

        abilityScoresStore.setDexterityLevel(100);

        expect(characterStore.$state._currentCharacter.abilityScores.dexterity).toBe(30);
      });
    });

    describe('#setIntelligenceLevel', () => {
      it("Sets #character state's #_currentCharacter.abilityScores.intelligence", () => {
        const characterStore = useCharacterStore();
        const abilityScoresStore = useAbilityScores();
        characterStore.$state._currentCharacter.abilityScores.intelligence = 0;
        const newIntelligence = 10;

        abilityScoresStore.setIntelligenceLevel(newIntelligence);

        expect(characterStore.$state._currentCharacter.abilityScores.intelligence).toBe(
          newIntelligence,
        );
      });

      it("Prevents #character state's #_currentCharacter.abilityScores.intelligence from being less than 0", () => {
        const characterStore = useCharacterStore();
        const abilityScoresStore = useAbilityScores();
        characterStore.$state._currentCharacter.abilityScores.intelligence = 10;

        abilityScoresStore.setIntelligenceLevel(-10);

        expect(characterStore.$state._currentCharacter.abilityScores.intelligence).toBe(0);
      });

      it("Prevents #character state's #_currentCharacter.abilityScores.intelligence from being greater than 30", () => {
        const characterStore = useCharacterStore();
        const abilityScoresStore = useAbilityScores();
        characterStore.$state._currentCharacter.abilityScores.intelligence = 10;

        abilityScoresStore.setIntelligenceLevel(100);

        expect(characterStore.$state._currentCharacter.abilityScores.intelligence).toBe(30);
      });
    });

    describe('#setStrengthLevel', () => {
      it("Sets #character state's #_currentCharacter.abilityScores.strength", () => {
        const characterStore = useCharacterStore();
        const abilityScoresStore = useAbilityScores();
        characterStore.$state._currentCharacter.abilityScores.strength = 0;
        const newStrength = 10;

        abilityScoresStore.setStrengthLevel(newStrength);

        expect(characterStore.$state._currentCharacter.abilityScores.strength).toBe(newStrength);
      });

      it("Prevents #character state's #_currentCharacter.abilityScores.strength from being less than 0", () => {
        const characterStore = useCharacterStore();
        const abilityScoresStore = useAbilityScores();
        characterStore.$state._currentCharacter.abilityScores.strength = 10;

        abilityScoresStore.setStrengthLevel(-10);

        expect(characterStore.$state._currentCharacter.abilityScores.strength).toBe(0);
      });

      it("Prevents #character state's #_currentCharacter.abilityScores.strength from being greater than 30", () => {
        const characterStore = useCharacterStore();
        const abilityScoresStore = useAbilityScores();
        characterStore.$state._currentCharacter.abilityScores.strength = 10;

        abilityScoresStore.setStrengthLevel(100);

        expect(characterStore.$state._currentCharacter.abilityScores.strength).toBe(30);
      });
    });

    describe('#setWisdomLevel', () => {
      it("Sets #character state's #_currentCharacter.abilityScores.wisdom", () => {
        const characterStore = useCharacterStore();
        const abilityScoresStore = useAbilityScores();
        characterStore.$state._currentCharacter.abilityScores.wisdom = 0;
        const newWisdom = 10;

        abilityScoresStore.setWisdomLevel(newWisdom);

        expect(characterStore.$state._currentCharacter.abilityScores.wisdom).toBe(newWisdom);
      });

      it("Prevents #character state's #_currentCharacter.abilityScores.wisdom from being less than 0", () => {
        const characterStore = useCharacterStore();
        const abilityScoresStore = useAbilityScores();
        characterStore.$state._currentCharacter.abilityScores.wisdom = 10;

        abilityScoresStore.setWisdomLevel(-10);

        expect(characterStore.$state._currentCharacter.abilityScores.wisdom).toBe(0);
      });

      it("Prevents #character state's #_currentCharacter.abilityScores.wisdom from being greater than 30", () => {
        const characterStore = useCharacterStore();
        const abilityScoresStore = useAbilityScores();
        characterStore.$state._currentCharacter.abilityScores.wisdom = 10;

        abilityScoresStore.setWisdomLevel(100);

        expect(characterStore.$state._currentCharacter.abilityScores.wisdom).toBe(30);
      });
    });
  });
});
