import { createTestingPinia } from '@pinia/testing';

import { useCharacterStore } from '@/stores/character/character.store';
import { useSkillsStore } from '../skills.store';

describe('stores/character/skills.store', () => {
  beforeEach(() => {
    createTestingPinia({ stubActions: false });
  });

  describe('#getters', () => {
    describe('#acrobatics', () => {
      it("Returns #character state's #_currentCharacter.skills.acrobatics", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.acrobatics = 1;
        expect(skillsStore.acrobatics).toBe(
          characterStore.$state._currentCharacter.skills.acrobatics,
        );
      });
    });

    describe('#animalHandling', () => {
      it("Returns #character state's #_currentCharacter.skills.animalHandling", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.animalHandling = 1;
        expect(skillsStore.animalHandling).toBe(
          characterStore.$state._currentCharacter.skills.animalHandling,
        );
      });
    });

    describe('#arcana', () => {
      it("Returns #character state's #_currentCharacter.skills.arcana", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.arcana = 1;
        expect(skillsStore.arcana).toBe(characterStore.$state._currentCharacter.skills.arcana);
      });
    });

    describe('#athletics', () => {
      it("Returns #character state's #_currentCharacter.skills.athletics", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.athletics = 1;
        expect(skillsStore.athletics).toBe(
          characterStore.$state._currentCharacter.skills.athletics,
        );
      });
    });

    describe('#deception', () => {
      it("Returns #character state's #_currentCharacter.skills.deception", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.deception = 1;
        expect(skillsStore.deception).toBe(
          characterStore.$state._currentCharacter.skills.deception,
        );
      });
    });

    describe('#history', () => {
      it("Returns #character state's #_currentCharacter.skills.history", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.history = 1;
        expect(skillsStore.history).toBe(characterStore.$state._currentCharacter.skills.history);
      });
    });

    describe('#insight', () => {
      it("Returns #character state's #_currentCharacter.skills.insight", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.insight = 1;
        expect(skillsStore.insight).toBe(characterStore.$state._currentCharacter.skills.insight);
      });
    });

    describe('#intimidation', () => {
      it("Returns #character state's #_currentCharacter.skills.intimidation", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.intimidation = 1;
        expect(skillsStore.intimidation).toBe(
          characterStore.$state._currentCharacter.skills.intimidation,
        );
      });
    });

    describe('#investigation', () => {
      it("Returns #character state's #_currentCharacter.skills.investigation", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.investigation = 1;
        expect(skillsStore.investigation).toBe(
          characterStore.$state._currentCharacter.skills.investigation,
        );
      });
    });

    describe('#medicine', () => {
      it("Returns #character state's #_currentCharacter.skills.medicine", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.medicine = 1;
        expect(skillsStore.medicine).toBe(characterStore.$state._currentCharacter.skills.medicine);
      });
    });

    describe('#nature', () => {
      it("Returns #character state's #_currentCharacter.skills.nature", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.nature = 1;
        expect(skillsStore.nature).toBe(characterStore.$state._currentCharacter.skills.nature);
      });
    });

    describe('#perception', () => {
      it("Returns #character state's #_currentCharacter.skills.perception", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.perception = 1;
        expect(skillsStore.perception).toBe(
          characterStore.$state._currentCharacter.skills.perception,
        );
      });
    });

    describe('#performance', () => {
      it("Returns #character state's #_currentCharacter.skills.performance", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.performance = 1;
        expect(skillsStore.performance).toBe(
          characterStore.$state._currentCharacter.skills.performance,
        );
      });
    });

    describe('#persuasion', () => {
      it("Returns #character state's #_currentCharacter.skills.persuasion", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.persuasion = 1;
        expect(skillsStore.persuasion).toBe(
          characterStore.$state._currentCharacter.skills.persuasion,
        );
      });
    });

    describe('#religion', () => {
      it("Returns #character state's #_currentCharacter.skills.religion", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.religion = 1;
        expect(skillsStore.religion).toBe(characterStore.$state._currentCharacter.skills.religion);
      });
    });

    describe('#sleightOfHand', () => {
      it("Returns #character state's #_currentCharacter.skills.sleightOfHand", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.sleightOfHand = 1;
        expect(skillsStore.sleightOfHand).toBe(
          characterStore.$state._currentCharacter.skills.sleightOfHand,
        );
      });
    });

    describe('#stealth', () => {
      it("Returns #character state's #_currentCharacter.skills.stealth", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.stealth = 1;
        expect(skillsStore.stealth).toBe(characterStore.$state._currentCharacter.skills.stealth);
      });
    });

    describe('#survival', () => {
      it("Returns #character state's #_currentCharacter.skills.survival", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.survival = 1;
        expect(skillsStore.survival).toBe(characterStore.$state._currentCharacter.skills.survival);
      });
    });
  });

  describe('#actions', () => {
    describe('#calculateSkillBonus', () => {
      it('Calculates bonus based on ability ', () => {
        const skillsStore = useSkillsStore();

        let mock = 0;
        while (mock <= 30) {
          const retVal = skillsStore.calculateSkillBonus(mock);
          expect(retVal).toBe(Math.floor((mock - 10) / 2));
          mock++;
        }
      });
    });

    describe('#setAcrobatics', () => {
      it("Sets #character state's #_currentCharacter.skills.acrobatics", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.acrobatics = 0;
        const newAcrobatics = 1;

        skillsStore.setAcrobatics(newAcrobatics);

        expect(characterStore.$state._currentCharacter.skills.acrobatics).toBe(newAcrobatics);
      });

      it("Prevents #character state's #_currentCharacter.skills.acrobatics from being less than -5", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.acrobatics = 0;

        skillsStore.setAcrobatics(-10);

        expect(characterStore.$state._currentCharacter.skills.acrobatics).toBe(-5);
      });

      it("Prevents #character state's #_currentCharacter.skills.acrobatics from being greater than 10", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.acrobatics = 0;

        skillsStore.setAcrobatics(100);

        expect(characterStore.$state._currentCharacter.skills.acrobatics).toBe(10);
      });
    });

    describe('#setAnimalHandling', () => {
      it("Sets #character state's #_currentCharacter.skills.animalHandling", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.animalHandling = 0;
        const newAnimalHandling = 1;

        skillsStore.setAnimalHandling(newAnimalHandling);

        expect(characterStore.$state._currentCharacter.skills.animalHandling).toBe(
          newAnimalHandling,
        );
      });

      it("Prevents #character state's #_currentCharacter.skills.animalHandling from being less than -5", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.animalHandling = 0;

        skillsStore.setAnimalHandling(-10);

        expect(characterStore.$state._currentCharacter.skills.animalHandling).toBe(-5);
      });

      it("Prevents #character state's #_currentCharacter.skills.animalHandling from being greater than 10", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.animalHandling = 0;

        skillsStore.setAnimalHandling(100);

        expect(characterStore.$state._currentCharacter.skills.animalHandling).toBe(10);
      });
    });

    describe('#setArcana', () => {
      it("Sets #character state's #_currentCharacter.skills.arcana", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.arcana = 0;
        const newArcana = 1;

        skillsStore.setArcana(newArcana);

        expect(characterStore.$state._currentCharacter.skills.arcana).toBe(newArcana);
      });

      it("Prevents #character state's #_currentCharacter.skills.arcana from being less than -5", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.arcana = 0;

        skillsStore.setArcana(-10);

        expect(characterStore.$state._currentCharacter.skills.arcana).toBe(-5);
      });

      it("Prevents #character state's #_currentCharacter.skills.arcana from being greater than 10", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.arcana = 0;

        skillsStore.setArcana(100);

        expect(characterStore.$state._currentCharacter.skills.arcana).toBe(10);
      });
    });

    describe('#setAthletics', () => {
      it("Sets #character state's #_currentCharacter.skills.athletics", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.athletics = 0;
        const newAthletics = 1;

        skillsStore.setAthletics(newAthletics);

        expect(characterStore.$state._currentCharacter.skills.athletics).toBe(newAthletics);
      });

      it("Prevents #character state's #_currentCharacter.skills.athletics from being less than -5", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.athletics = 0;

        skillsStore.setAthletics(-10);

        expect(characterStore.$state._currentCharacter.skills.athletics).toBe(-5);
      });

      it("Prevents #character state's #_currentCharacter.skills.athletics from being greater than 10", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.athletics = 0;

        skillsStore.setAthletics(100);

        expect(characterStore.$state._currentCharacter.skills.athletics).toBe(10);
      });
    });

    describe('#setDeception', () => {
      it("Sets #character state's #_currentCharacter.skills.deception", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.deception = 0;
        const newDeception = 1;

        skillsStore.setDeception(newDeception);

        expect(characterStore.$state._currentCharacter.skills.deception).toBe(newDeception);
      });

      it("Prevents #character state's #_currentCharacter.skills.deception from being less than -5", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.deception = 0;

        skillsStore.setDeception(-10);

        expect(characterStore.$state._currentCharacter.skills.deception).toBe(-5);
      });

      it("Prevents #character state's #_currentCharacter.skills.deception from being greater than 10", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.deception = 0;

        skillsStore.setDeception(100);

        expect(characterStore.$state._currentCharacter.skills.deception).toBe(10);
      });
    });

    describe('#setHistory', () => {
      it("Sets #character state's #_currentCharacter.skills.history", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.history = 0;
        const newHistory = 1;

        skillsStore.setHistory(newHistory);

        expect(characterStore.$state._currentCharacter.skills.history).toBe(newHistory);
      });

      it("Prevents #character state's #_currentCharacter.skills.history from being less than -5", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.history = 0;

        skillsStore.setHistory(-10);

        expect(characterStore.$state._currentCharacter.skills.history).toBe(-5);
      });

      it("Prevents #character state's #_currentCharacter.skills.history from being greater than 10", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.history = 0;

        skillsStore.setHistory(100);

        expect(characterStore.$state._currentCharacter.skills.history).toBe(10);
      });
    });

    describe('#setInsight', () => {
      it("Sets #character state's #_currentCharacter.skills.insight", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.insight = 0;
        const newInsight = 1;

        skillsStore.setInsight(newInsight);

        expect(characterStore.$state._currentCharacter.skills.insight).toBe(newInsight);
      });

      it("Prevents #character state's #_currentCharacter.skills.insight from being less than -5", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.insight = 0;

        skillsStore.setInsight(-10);

        expect(characterStore.$state._currentCharacter.skills.insight).toBe(-5);
      });

      it("Prevents #character state's #_currentCharacter.skills.insight from being greater than 10", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.insight = 0;

        skillsStore.setInsight(100);

        expect(characterStore.$state._currentCharacter.skills.insight).toBe(10);
      });
    });

    describe('#setIntimidation', () => {
      it("Sets #character state's #_currentCharacter.skills.intimidation", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.intimidation = 0;
        const newIntimidation = 1;

        skillsStore.setIntimidation(newIntimidation);

        expect(characterStore.$state._currentCharacter.skills.intimidation).toBe(newIntimidation);
      });

      it("Prevents #character state's #_currentCharacter.skills.intimidation from being less than -5", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.intimidation = 0;

        skillsStore.setIntimidation(-10);

        expect(characterStore.$state._currentCharacter.skills.intimidation).toBe(-5);
      });

      it("Prevents #character state's #_currentCharacter.skills.intimidation from being greater than 10", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.intimidation = 0;

        skillsStore.setIntimidation(100);

        expect(characterStore.$state._currentCharacter.skills.intimidation).toBe(10);
      });
    });

    describe('#setInvestigation', () => {
      it("Sets #character state's #_currentCharacter.skills.investigation", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.investigation = 0;
        const newInvestigation = 1;

        skillsStore.setInvestigation(newInvestigation);

        expect(characterStore.$state._currentCharacter.skills.investigation).toBe(newInvestigation);
      });

      it("Prevents #character state's #_currentCharacter.skills.investigation from being less than -5", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.investigation = 0;

        skillsStore.setInvestigation(-10);

        expect(characterStore.$state._currentCharacter.skills.investigation).toBe(-5);
      });

      it("Prevents #character state's #_currentCharacter.skills.investigation from being greater than 10", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.investigation = 0;

        skillsStore.setInvestigation(100);

        expect(characterStore.$state._currentCharacter.skills.investigation).toBe(10);
      });
    });

    describe('#setMedicine', () => {
      it("Sets #character state's #_currentCharacter.skills.medicine", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.medicine = 0;
        const newMedicine = 1;

        skillsStore.setMedicine(newMedicine);

        expect(characterStore.$state._currentCharacter.skills.medicine).toBe(newMedicine);
      });

      it("Prevents #character state's #_currentCharacter.skills.medicine from being less than -5", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.medicine = 0;

        skillsStore.setMedicine(-10);

        expect(characterStore.$state._currentCharacter.skills.medicine).toBe(-5);
      });

      it("Prevents #character state's #_currentCharacter.skills.medicine from being greater than 10", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.medicine = 0;

        skillsStore.setMedicine(100);

        expect(characterStore.$state._currentCharacter.skills.medicine).toBe(10);
      });
    });

    describe('#setNature', () => {
      it("Sets #character state's #_currentCharacter.skills.nature", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.nature = 0;
        const newNature = 1;

        skillsStore.setNature(newNature);

        expect(characterStore.$state._currentCharacter.skills.nature).toBe(newNature);
      });

      it("Prevents #character state's #_currentCharacter.skills.nature from being less than -5", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.nature = 0;

        skillsStore.setNature(-10);

        expect(characterStore.$state._currentCharacter.skills.nature).toBe(-5);
      });

      it("Prevents #character state's #_currentCharacter.skills.nature from being greater than 10", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.nature = 0;

        skillsStore.setNature(100);

        expect(characterStore.$state._currentCharacter.skills.nature).toBe(10);
      });
    });

    describe('#setPerception', () => {
      it("Sets #character state's #_currentCharacter.skills.perception", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.perception = 0;
        const newPerception = 1;

        skillsStore.setPerception(newPerception);

        expect(characterStore.$state._currentCharacter.skills.perception).toBe(newPerception);
      });

      it("Prevents #character state's #_currentCharacter.skills.perception from being less than -5", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.perception = 0;

        skillsStore.setPerception(-10);

        expect(characterStore.$state._currentCharacter.skills.perception).toBe(-5);
      });

      it("Prevents #character state's #_currentCharacter.skills.perception from being greater than 10", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.perception = 0;

        skillsStore.setPerception(100);

        expect(characterStore.$state._currentCharacter.skills.perception).toBe(10);
      });
    });

    describe('#setPerformance', () => {
      it("Sets #character state's #_currentCharacter.skills.performance", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.performance = 0;
        const newPerformance = 1;

        skillsStore.setPerformance(newPerformance);

        expect(characterStore.$state._currentCharacter.skills.performance).toBe(newPerformance);
      });

      it("Prevents #character state's #_currentCharacter.skills.performance from being less than -5", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.performance = 0;

        skillsStore.setPerformance(-10);

        expect(characterStore.$state._currentCharacter.skills.performance).toBe(-5);
      });

      it("Prevents #character state's #_currentCharacter.skills.performance from being greater than 10", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.performance = 0;

        skillsStore.setPerformance(100);

        expect(characterStore.$state._currentCharacter.skills.performance).toBe(10);
      });
    });

    describe('#setPersuasion', () => {
      it("Sets #character state's #_currentCharacter.skills.persuasion", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.persuasion = 0;
        const newPersuasion = 1;

        skillsStore.setPersuasion(newPersuasion);

        expect(characterStore.$state._currentCharacter.skills.persuasion).toBe(newPersuasion);
      });

      it("Prevents #character state's #_currentCharacter.skills.persuasion from being less than -5", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.persuasion = 0;

        skillsStore.setPersuasion(-10);

        expect(characterStore.$state._currentCharacter.skills.persuasion).toBe(-5);
      });

      it("Prevents #character state's #_currentCharacter.skills.persuasion from being greater than 10", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.persuasion = 0;

        skillsStore.setPersuasion(100);

        expect(characterStore.$state._currentCharacter.skills.persuasion).toBe(10);
      });
    });

    describe('#setReligion', () => {
      it("Sets #character state's #_currentCharacter.skills.religion", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.religion = 0;
        const newReligion = 1;

        skillsStore.setReligion(newReligion);

        expect(characterStore.$state._currentCharacter.skills.religion).toBe(newReligion);
      });

      it("Prevents #character state's #_currentCharacter.skills.religion from being less than -5", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.religion = 0;

        skillsStore.setReligion(-10);

        expect(characterStore.$state._currentCharacter.skills.religion).toBe(-5);
      });

      it("Prevents #character state's #_currentCharacter.skills.religion from being greater than 10", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.religion = 0;

        skillsStore.setReligion(100);

        expect(characterStore.$state._currentCharacter.skills.religion).toBe(10);
      });
    });

    describe('#setSleightOfHand', () => {
      it("Sets #character state's #_currentCharacter.skills.sleightOfHand", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.sleightOfHand = 0;
        const newSleightOfHand = 1;

        skillsStore.setSleightOfHand(newSleightOfHand);

        expect(characterStore.$state._currentCharacter.skills.sleightOfHand).toBe(newSleightOfHand);
      });

      it("Prevents #character state's #_currentCharacter.skills.sleightOfHand from being less than -5", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.sleightOfHand = 0;

        skillsStore.setSleightOfHand(-10);

        expect(characterStore.$state._currentCharacter.skills.sleightOfHand).toBe(-5);
      });

      it("Prevents #character state's #_currentCharacter.skills.sleightOfHand from being greater than 10", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.sleightOfHand = 0;

        skillsStore.setSleightOfHand(100);

        expect(characterStore.$state._currentCharacter.skills.sleightOfHand).toBe(10);
      });
    });

    describe('#setStealth', () => {
      it("Sets #character state's #_currentCharacter.skills.stealth", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.stealth = 0;
        const newStealth = 1;

        skillsStore.setStealth(newStealth);

        expect(characterStore.$state._currentCharacter.skills.stealth).toBe(newStealth);
      });

      it("Prevents #character state's #_currentCharacter.skills.stealth from being less than -5", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.stealth = 0;

        skillsStore.setStealth(-10);

        expect(characterStore.$state._currentCharacter.skills.stealth).toBe(-5);
      });

      it("Prevents #character state's #_currentCharacter.skills.stealth from being greater than 10", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.stealth = 0;

        skillsStore.setStealth(100);

        expect(characterStore.$state._currentCharacter.skills.stealth).toBe(10);
      });
    });

    describe('#setSurvival', () => {
      it("Sets #character state's #_currentCharacter.skills.survival", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.survival = 0;
        const newSurvival = 1;

        skillsStore.setSurvival(newSurvival);

        expect(characterStore.$state._currentCharacter.skills.survival).toBe(newSurvival);
      });

      it("Prevents #character state's #_currentCharacter.skills.survival from being less than -5", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.survival = 0;

        skillsStore.setSurvival(-10);

        expect(characterStore.$state._currentCharacter.skills.survival).toBe(-5);
      });

      it("Prevents #character state's #_currentCharacter.skills.survival from being greater than 10", () => {
        const characterStore = useCharacterStore();
        const skillsStore = useSkillsStore();
        characterStore.$state._currentCharacter.skills.survival = 0;

        skillsStore.setSurvival(100);

        expect(characterStore.$state._currentCharacter.skills.survival).toBe(10);
      });
    });
  });
});
