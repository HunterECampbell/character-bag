import { createTestingPinia } from '@pinia/testing';

import { useCharacterStore } from '@/stores/character/character.store';
import { useSpellsStore } from '../spells.store';

describe('stores/character/spells.store', () => {
  beforeEach(() => {
    createTestingPinia({ stubActions: false });
  });

  describe('#getters', () => {
    describe('#spellComponents', () => {
      it("Returns #character state's #_currentCharacter.spells", () => {
        const characterStore = useCharacterStore();
        const spellsStore = useSpellsStore();
        characterStore.$state._currentCharacter.spellComponents = 'Test Spell Components';
        expect(spellsStore.spellComponents).toBe(
          characterStore.$state._currentCharacter.spellComponents,
        );
      });
    });
  });

  describe('#actions', () => {
    describe('#setSpellComponents', () => {
      it("Sets #character state's #_currentCharacter.spellComponents", () => {
        const characterStore = useCharacterStore();
        const spellsStore = useSpellsStore();
        characterStore.$state._currentCharacter.spellComponents = '';
        const newSpellComponents = 'Test Spell Components';

        spellsStore.setSpellComponents(newSpellComponents);

        expect(characterStore.$state._currentCharacter.spellComponents).toBe(newSpellComponents);
      });
    });
  });
});
