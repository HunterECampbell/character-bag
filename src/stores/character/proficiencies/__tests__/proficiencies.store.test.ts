import { createTestingPinia } from '@pinia/testing';

import { useCharacterStore } from '@/stores/character/character.store';
import { useProficienciesStore } from '../proficiencies.store';

describe('stores/character/proficiencies.store', () => {
  beforeEach(() => {
    createTestingPinia({ stubActions: false });
  });

  describe('#getters', () => {
    describe('#proficiencies', () => {
      it("Returns #character state's #_currentCharacter.proficiencies", () => {
        const characterStore = useCharacterStore();
        const proficienciesStore = useProficienciesStore();
        characterStore.$state._currentCharacter.proficiencies = 'Test Proficiencies';
        expect(proficienciesStore.proficiencies).toBe(
          characterStore.$state._currentCharacter.proficiencies,
        );
      });
    });
  });

  describe('#actions', () => {
    describe('#setProficiencies', () => {
      it("Sets #character state's #_currentCharacter.proficiencies", () => {
        const characterStore = useCharacterStore();
        const proficienciesStore = useProficienciesStore();
        characterStore.$state._currentCharacter.proficiencies = '';
        const newProficiencies = 'Test Proficiencies';

        proficienciesStore.setProficiencies(newProficiencies);

        expect(characterStore.$state._currentCharacter.proficiencies).toBe(newProficiencies);
      });
    });
  });
});
