import { createTestingPinia } from '@pinia/testing';
import { AlignmentOptions } from '@/types';

import { useCharacterStore } from '@/stores/character/character.store';
import { useDescriptionStore } from '../description.store';

describe('stores/character/description.store', () => {
  beforeEach(() => {
    createTestingPinia({ stubActions: false });
  });

  describe('#getters', () => {
    describe('#alignment', () => {
      it("Returns #character state's #_currentCharacter.alignment", () => {
        const characterStore = useCharacterStore();
        const descriptionStore = useDescriptionStore();
        characterStore.$state._currentCharacter.alignment = AlignmentOptions.ChaoticEvil;
        expect(descriptionStore.alignment).toBe(characterStore.$state._currentCharacter.alignment);
      });
    });

    describe('#background', () => {
      it("Returns #character state's #_currentCharacter.background", () => {
        const characterStore = useCharacterStore();
        const descriptionStore = useDescriptionStore();
        characterStore.$state._currentCharacter.background = 'Test Background';
        expect(descriptionStore.background).toBe(
          characterStore.$state._currentCharacter.background,
        );
      });
    });

    describe('#description', () => {
      it("Returns #character state's #_currentCharacter.description", () => {
        const characterStore = useCharacterStore();
        const descriptionStore = useDescriptionStore();
        characterStore.$state._currentCharacter.description = 'Test Description';
        expect(descriptionStore.description).toBe(
          characterStore.$state._currentCharacter.description,
        );
      });
    });

    describe('#languages', () => {
      it("Returns #character state's #_currentCharacter.languages", () => {
        const characterStore = useCharacterStore();
        const descriptionStore = useDescriptionStore();
        characterStore.$state._currentCharacter.languages = 'Test Languages';
        expect(descriptionStore.languages).toBe(characterStore.$state._currentCharacter.languages);
      });
    });
  });

  describe('#actions', () => {
    describe('#setAlignment', () => {
      it("Sets #character state's #_currentCharacter.alignment", () => {
        const characterStore = useCharacterStore();
        const descriptionStore = useDescriptionStore();
        characterStore.$state._currentCharacter.alignment = AlignmentOptions.Neutral;
        const newAlignment = AlignmentOptions.ChaoticGood;

        descriptionStore.setAlignment(newAlignment);

        expect(characterStore.$state._currentCharacter.alignment).toBe(newAlignment);
      });
    });

    describe('#setBackground', () => {
      it("Sets #character state's #_currentCharacter.background", () => {
        const characterStore = useCharacterStore();
        const descriptionStore = useDescriptionStore();
        characterStore.$state._currentCharacter.background = '';
        const newBackground = 'Test Background';

        descriptionStore.setBackground(newBackground);

        expect(characterStore.$state._currentCharacter.background).toBe(newBackground);
      });
    });

    describe('#setDescription', () => {
      it("Sets #character state's #_currentCharacter.description", () => {
        const characterStore = useCharacterStore();
        const descriptionStore = useDescriptionStore();
        characterStore.$state._currentCharacter.description = '';
        const newDescription = 'Test Description';

        descriptionStore.setDescription(newDescription);

        expect(characterStore.$state._currentCharacter.description).toBe(newDescription);
      });
    });

    describe('#setLanguages', () => {
      it("Sets #character state's #_currentCharacter.languages", () => {
        const characterStore = useCharacterStore();
        const descriptionStore = useDescriptionStore();
        characterStore.$state._currentCharacter.languages = '';
        const newLanguages = 'Test Languages';

        descriptionStore.setLanguages(newLanguages);

        expect(characterStore.$state._currentCharacter.languages).toBe(newLanguages);
      });
    });
  });
});
