import { createTestingPinia } from '@pinia/testing';

import { initialState, useCharacterStore } from '@/stores/character/character.store';
import { useSpellsStore, type SpellStoreState } from '../spells.store';
import { mockSpellbook } from '../mocks';

describe('stores/character/spells.store', () => {
  beforeEach(() => {
    createTestingPinia({ initialState, stubActions: false });
  });

  describe('#state', () => {
    it('Initializes Spell Store with #initialState', () => {
      const spellsStore = useSpellsStore();
      const state = spellsStore.$state;
      const expectedInitialState: SpellStoreState = {
        _spellbook: {
          userID: '',
          spellbook: [],
        },
      };

      expect(state).toEqual(expectedInitialState);
    });
  });

  describe('#getters', () => {
    describe('#spellbook', () => {
      it("Returns #spells state's #spellbook", () => {
        const spellsStore = useSpellsStore();
        spellsStore.$state._spellbook = mockSpellbook;
        expect(spellsStore.spellbook).toBe(spellsStore.$state._spellbook);
      });
    });

    describe('#spellComponents', () => {
      it("Returns #character state's #_currentCharacter.spellComponents", () => {
        const characterStore = useCharacterStore();
        const spellsStore = useSpellsStore();
        characterStore.$state._currentCharacter.spellComponents = 'Test Spell Components';
        expect(spellsStore.spellComponents).toBe(
          characterStore.$state._currentCharacter.spellComponents,
        );
      });
    });

    describe('#spellSlotsTotal', () => {
      it("Returns #character state's #_currentCharacter.spellSlotsTotal", () => {
        const characterStore = useCharacterStore();
        const spellsStore = useSpellsStore();
        characterStore.$state._currentCharacter.spellSlotsTotal = {
          1: 0,
          2: 0,
          3: 0,
          4: 0,
          5: 0,
          6: 0,
          7: 0,
          8: 0,
          9: 0,
        };
        expect(spellsStore.spellSlotsTotal).toBe(
          characterStore.$state._currentCharacter.spellSlotsTotal,
        );
      });
    });

    describe('#spellSlotsUsed', () => {
      it("Returns #character state's #_currentCharacter.spellSlotsUsed", () => {
        const characterStore = useCharacterStore();
        const spellsStore = useSpellsStore();
        characterStore.$state._currentCharacter.spellSlotsUsed = {
          1: 0,
          2: 0,
          3: 0,
          4: 0,
          5: 0,
          6: 0,
          7: 0,
          8: 0,
          9: 0,
        };
        expect(spellsStore.spellSlotsUsed).toBe(
          characterStore.$state._currentCharacter.spellSlotsUsed,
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
