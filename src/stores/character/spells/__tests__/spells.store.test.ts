import { createTestingPinia } from '@pinia/testing';

import { useCharacterStore } from '@/stores/character/character.store';
import { useSpellsStore } from '../spells.store';

describe('stores/character/spells.store', () => {
  beforeEach(() => {
    createTestingPinia({ stubActions: false });
  });

  describe('#getters', () => {
    describe('#spells', () => {
      it("Returns #character state's #_currentCharacter.spells", () => {
        const characterStore = useCharacterStore();
        const spellsStore = useSpellsStore();
        characterStore.$state._currentCharacter.spells = 'Test Spells';
        expect(spellsStore.spells).toBe(characterStore.$state._currentCharacter.spells);
      });
    });
  });

  describe('#actions', () => {
    describe('#setSpells', () => {
      it("Sets #character state's #_currentCharacter.spells", () => {
        const characterStore = useCharacterStore();
        const spellsStore = useSpellsStore();
        characterStore.$state._currentCharacter.spells = '';
        const newSpells = 'Test Spells';

        spellsStore.setSpells(newSpells);

        expect(characterStore.$state._currentCharacter.spells).toBe(newSpells);
      });
    });
  });
});
