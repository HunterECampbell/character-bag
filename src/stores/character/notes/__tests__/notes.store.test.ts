import { createTestingPinia } from '@pinia/testing';

import { useCharacterStore } from '@/stores/character/character.store';
import { useNotesStore } from '../notes.store';

describe('stores/character/notes.store', () => {
  beforeEach(() => {
    createTestingPinia({ stubActions: false });
  });

  describe('#getters', () => {
    describe('#notes', () => {
      it("Returns #character state's #_currentCharacter.notes", () => {
        const characterStore = useCharacterStore();
        const notesStore = useNotesStore();
        characterStore.$state._currentCharacter.proficiencies = 'Test Notes';
        expect(notesStore.notes).toBe(characterStore.$state._currentCharacter.notes);
      });
    });
  });

  describe('#actions', () => {
    describe('#setNotes', () => {
      it("Sets #character state's #_currentCharacter.notes", () => {
        const characterStore = useCharacterStore();
        const notesStore = useNotesStore();
        characterStore.$state._currentCharacter.notes = '';
        const newNotes = 'Test Notes';

        notesStore.setNotes(newNotes);

        expect(characterStore.$state._currentCharacter.notes).toBe(newNotes);
      });
    });
  });
});
