import { createTestingPinia } from '@pinia/testing';

import { useCharacterStore } from '@/stores/character/character.store';
import { useAbilityScoresStore } from '../abilityScores.store';

describe('stores/character/abilityScores.store', () => {
  beforeEach(() => {
    createTestingPinia({ stubActions: false });
  });

  describe('#getters', () => {
    describe('#charisma', () => {
      it("Returns #character state's #_currentCharacter.abilityScores.charisma", () => {
        const characterStore = useCharacterStore();
        const abilityScoresStore = useAbilityScoresStore();
        characterStore.$state._currentCharacter.abilityScores.charisma = 10;
        expect(abilityScoresStore.charisma).toBe(
          characterStore.$state._currentCharacter.abilityScores.charisma,
        );
      });
    });

    describe('#constitution', () => {
      it("Returns #character state's #_currentCharacter.abilityScores.constitution", () => {
        const characterStore = useCharacterStore();
        const abilityScoresStore = useAbilityScoresStore();
        characterStore.$state._currentCharacter.abilityScores.constitution = 10;
        expect(abilityScoresStore.constitution).toBe(
          characterStore.$state._currentCharacter.abilityScores.constitution,
        );
      });
    });

    describe('#dexterity', () => {
      it("Returns #character state's #_currentCharacter.abilityScores.dexterity", () => {
        const characterStore = useCharacterStore();
        const abilityScoresStore = useAbilityScoresStore();
        characterStore.$state._currentCharacter.abilityScores.dexterity = 10;
        expect(abilityScoresStore.dexterity).toBe(
          characterStore.$state._currentCharacter.abilityScores.dexterity,
        );
      });
    });

    describe('#intelligence', () => {
      it("Returns #character state's #_currentCharacter.abilityScores.intelligence", () => {
        const characterStore = useCharacterStore();
        const abilityScoresStore = useAbilityScoresStore();
        characterStore.$state._currentCharacter.abilityScores.intelligence = 10;
        expect(abilityScoresStore.intelligence).toBe(
          characterStore.$state._currentCharacter.abilityScores.intelligence,
        );
      });
    });

    describe('#strength', () => {
      it("Returns #character state's #_currentCharacter.abilityScores.strength", () => {
        const characterStore = useCharacterStore();
        const abilityScoresStore = useAbilityScoresStore();
        characterStore.$state._currentCharacter.abilityScores.strength = 10;
        expect(abilityScoresStore.strength).toBe(
          characterStore.$state._currentCharacter.abilityScores.strength,
        );
      });
    });

    describe('#wisdom', () => {
      it("Returns #character state's #_currentCharacter.abilityScores.wisdom", () => {
        const characterStore = useCharacterStore();
        const abilityScoresStore = useAbilityScoresStore();
        characterStore.$state._currentCharacter.abilityScores.wisdom = 10;
        expect(abilityScoresStore.wisdom).toBe(
          characterStore.$state._currentCharacter.abilityScores.wisdom,
        );
      });
    });
  });

  describe('#actions', () => {
    describe('#calculateAbilityScoreBonus', () => {
      it('Calculates bonus based on ability ', () => {
        const abilityScoresStore = useAbilityScoresStore();

        let mock = 0;
        while (mock <= 30) {
          const retVal = abilityScoresStore.calculateAbilityScoreBonus(mock);
          expect(retVal).toBe(Math.floor((mock - 10) / 2));
          mock++;
        }
      });
    });

    describe('#setCharisma', () => {
      it("Sets #character state's #_currentCharacter.abilityScores.charisma", () => {
        const characterStore = useCharacterStore();
        const abilityScoresStore = useAbilityScoresStore();
        characterStore.$state._currentCharacter.abilityScores.charisma = 0;
        const newCharisma = 10;

        abilityScoresStore.setCharisma(newCharisma);

        expect(characterStore.$state._currentCharacter.abilityScores.charisma).toBe(newCharisma);
      });

      it("Prevents #character state's #_currentCharacter.abilityScores.charisma from being less than 0", () => {
        const characterStore = useCharacterStore();
        const abilityScoresStore = useAbilityScoresStore();
        characterStore.$state._currentCharacter.abilityScores.charisma = 10;

        abilityScoresStore.setCharisma(-10);

        expect(characterStore.$state._currentCharacter.abilityScores.charisma).toBe(0);
      });

      it("Prevents #character state's #_currentCharacter.abilityScores.charisma from being greater than 30", () => {
        const characterStore = useCharacterStore();
        const abilityScoresStore = useAbilityScoresStore();
        characterStore.$state._currentCharacter.abilityScores.charisma = 10;

        abilityScoresStore.setCharisma(100);

        expect(characterStore.$state._currentCharacter.abilityScores.charisma).toBe(30);
      });
    });

    describe('#setConstitution', () => {
      it("Sets #character state's #_currentCharacter.abilityScores.constitution", () => {
        const characterStore = useCharacterStore();
        const abilityScoresStore = useAbilityScoresStore();
        characterStore.$state._currentCharacter.abilityScores.constitution = 0;
        const newConstitution = 10;

        abilityScoresStore.setConstitution(newConstitution);

        expect(characterStore.$state._currentCharacter.abilityScores.constitution).toBe(
          newConstitution,
        );
      });

      it("Prevents #character state's #_currentCharacter.abilityScores.constitution from being less than 0", () => {
        const characterStore = useCharacterStore();
        const abilityScoresStore = useAbilityScoresStore();
        characterStore.$state._currentCharacter.abilityScores.constitution = 10;

        abilityScoresStore.setConstitution(-10);

        expect(characterStore.$state._currentCharacter.abilityScores.constitution).toBe(0);
      });

      it("Prevents #character state's #_currentCharacter.abilityScores.constitution from being greater than 30", () => {
        const characterStore = useCharacterStore();
        const abilityScoresStore = useAbilityScoresStore();
        characterStore.$state._currentCharacter.abilityScores.constitution = 10;

        abilityScoresStore.setConstitution(100);

        expect(characterStore.$state._currentCharacter.abilityScores.constitution).toBe(30);
      });
    });

    describe('#setDexterity', () => {
      it("Sets #character state's #_currentCharacter.abilityScores.dexterity", () => {
        const characterStore = useCharacterStore();
        const abilityScoresStore = useAbilityScoresStore();
        characterStore.$state._currentCharacter.abilityScores.dexterity = 0;
        const newDexterity = 10;

        abilityScoresStore.setDexterity(newDexterity);

        expect(characterStore.$state._currentCharacter.abilityScores.dexterity).toBe(newDexterity);
      });

      it("Prevents #character state's #_currentCharacter.abilityScores.dexterity from being less than 0", () => {
        const characterStore = useCharacterStore();
        const abilityScoresStore = useAbilityScoresStore();
        characterStore.$state._currentCharacter.abilityScores.dexterity = 10;

        abilityScoresStore.setDexterity(-10);

        expect(characterStore.$state._currentCharacter.abilityScores.dexterity).toBe(0);
      });

      it("Prevents #character state's #_currentCharacter.abilityScores.dexterity from being greater than 30", () => {
        const characterStore = useCharacterStore();
        const abilityScoresStore = useAbilityScoresStore();
        characterStore.$state._currentCharacter.abilityScores.dexterity = 10;

        abilityScoresStore.setDexterity(100);

        expect(characterStore.$state._currentCharacter.abilityScores.dexterity).toBe(30);
      });
    });

    describe('#setIntelligence', () => {
      it("Sets #character state's #_currentCharacter.abilityScores.intelligence", () => {
        const characterStore = useCharacterStore();
        const abilityScoresStore = useAbilityScoresStore();
        characterStore.$state._currentCharacter.abilityScores.intelligence = 0;
        const newIntelligence = 10;

        abilityScoresStore.setIntelligence(newIntelligence);

        expect(characterStore.$state._currentCharacter.abilityScores.intelligence).toBe(
          newIntelligence,
        );
      });

      it("Prevents #character state's #_currentCharacter.abilityScores.intelligence from being less than 0", () => {
        const characterStore = useCharacterStore();
        const abilityScoresStore = useAbilityScoresStore();
        characterStore.$state._currentCharacter.abilityScores.intelligence = 10;

        abilityScoresStore.setIntelligence(-10);

        expect(characterStore.$state._currentCharacter.abilityScores.intelligence).toBe(0);
      });

      it("Prevents #character state's #_currentCharacter.abilityScores.intelligence from being greater than 30", () => {
        const characterStore = useCharacterStore();
        const abilityScoresStore = useAbilityScoresStore();
        characterStore.$state._currentCharacter.abilityScores.intelligence = 10;

        abilityScoresStore.setIntelligence(100);

        expect(characterStore.$state._currentCharacter.abilityScores.intelligence).toBe(30);
      });
    });

    describe('#setStrength', () => {
      it("Sets #character state's #_currentCharacter.abilityScores.strength", () => {
        const characterStore = useCharacterStore();
        const abilityScoresStore = useAbilityScoresStore();
        characterStore.$state._currentCharacter.abilityScores.strength = 0;
        const newStrength = 10;

        abilityScoresStore.setStrength(newStrength);

        expect(characterStore.$state._currentCharacter.abilityScores.strength).toBe(newStrength);
      });

      it("Prevents #character state's #_currentCharacter.abilityScores.strength from being less than 0", () => {
        const characterStore = useCharacterStore();
        const abilityScoresStore = useAbilityScoresStore();
        characterStore.$state._currentCharacter.abilityScores.strength = 10;

        abilityScoresStore.setStrength(-10);

        expect(characterStore.$state._currentCharacter.abilityScores.strength).toBe(0);
      });

      it("Prevents #character state's #_currentCharacter.abilityScores.strength from being greater than 30", () => {
        const characterStore = useCharacterStore();
        const abilityScoresStore = useAbilityScoresStore();
        characterStore.$state._currentCharacter.abilityScores.strength = 10;

        abilityScoresStore.setStrength(100);

        expect(characterStore.$state._currentCharacter.abilityScores.strength).toBe(30);
      });
    });

    describe('#setWisdom', () => {
      it("Sets #character state's #_currentCharacter.abilityScores.wisdom", () => {
        const characterStore = useCharacterStore();
        const abilityScoresStore = useAbilityScoresStore();
        characterStore.$state._currentCharacter.abilityScores.wisdom = 0;
        const newWisdom = 10;

        abilityScoresStore.setWisdom(newWisdom);

        expect(characterStore.$state._currentCharacter.abilityScores.wisdom).toBe(newWisdom);
      });

      it("Prevents #character state's #_currentCharacter.abilityScores.wisdom from being less than 0", () => {
        const characterStore = useCharacterStore();
        const abilityScoresStore = useAbilityScoresStore();
        characterStore.$state._currentCharacter.abilityScores.wisdom = 10;

        abilityScoresStore.setWisdom(-10);

        expect(characterStore.$state._currentCharacter.abilityScores.wisdom).toBe(0);
      });

      it("Prevents #character state's #_currentCharacter.abilityScores.wisdom from being greater than 30", () => {
        const characterStore = useCharacterStore();
        const abilityScoresStore = useAbilityScoresStore();
        characterStore.$state._currentCharacter.abilityScores.wisdom = 10;

        abilityScoresStore.setWisdom(100);

        expect(characterStore.$state._currentCharacter.abilityScores.wisdom).toBe(30);
      });
    });
  });
});
