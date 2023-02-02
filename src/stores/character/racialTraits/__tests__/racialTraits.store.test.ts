import { createTestingPinia } from '@pinia/testing';

import { useCharacterStore } from '@/stores/character/character.store';
import { useRacialTraitsStore } from '../racialTraits.store';

describe('stores/character/racialTraits.store', () => {
  beforeEach(() => {
    createTestingPinia({ stubActions: false });
  });

  describe('#getters', () => {
    describe('#racialTraits', () => {
      it("Returns #character state's #_currentCharacter.racialTraits", () => {
        const characterStore = useCharacterStore();
        const racialTraitsStore = useRacialTraitsStore();
        characterStore.$state._currentCharacter.racialTraits = 'Test Racial Traits';
        expect(racialTraitsStore.racialTraits).toBe(
          characterStore.$state._currentCharacter.racialTraits,
        );
      });
    });
  });

  describe('#actions', () => {
    describe('#setRacialTraits', () => {
      it("Sets #character state's #_currentCharacter.racialTraits", () => {
        const characterStore = useCharacterStore();
        const racialTraitsStore = useRacialTraitsStore();
        characterStore.$state._currentCharacter.racialTraits = '';
        const newRacialTraits = 'Test Racial Traits';

        racialTraitsStore.setRacialTraits(newRacialTraits);

        expect(characterStore.$state._currentCharacter.racialTraits).toBe(newRacialTraits);
      });
    });
  });
});
