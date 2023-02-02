import { createTestingPinia } from '@pinia/testing';

import { useCharacterStore } from '@/stores/character/character.store';
import { useClassFeaturesStore } from '../classFeatures.store';

describe('stores/character/classFeatures.store', () => {
  beforeEach(() => {
    createTestingPinia({ stubActions: false });
  });

  describe('#getters', () => {
    describe('#classFeatures', () => {
      it("Returns #character state's #_currentCharacter.classFeatures", () => {
        const characterStore = useCharacterStore();
        const classFeaturesStore = useClassFeaturesStore();
        characterStore.$state._currentCharacter.classFeatures = 'Test Class Features';
        expect(classFeaturesStore.classFeatures).toBe(
          characterStore.$state._currentCharacter.classFeatures,
        );
      });
    });
  });

  describe('#actions', () => {
    describe('#setClassFeatures', () => {
      it("Sets #character state's #_currentCharacter.classFeatures", () => {
        const characterStore = useCharacterStore();
        const classFeaturesStore = useClassFeaturesStore();
        characterStore.$state._currentCharacter.classFeatures = '';
        const newClassFeatures = 'Test Class Features';

        classFeaturesStore.setClassFeatures(newClassFeatures);

        expect(characterStore.$state._currentCharacter.classFeatures).toBe(newClassFeatures);
      });
    });
  });
});
