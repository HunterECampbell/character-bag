import { createTestingPinia } from '@pinia/testing';

import { useCharacterStore } from '@/stores/character/character.store';
import { useDeathSavesStore } from '../deathSaves.store';

describe('stores/character/deathSaves.store', () => {
  beforeEach(() => {
    createTestingPinia({ stubActions: false });
  });

  describe('#getters', () => {
    describe('#failedSaves', () => {
      it("Returns #character state's #_currentCharacter.deathSaves.failed", () => {
        const characterStore = useCharacterStore();
        const deathSavesStore = useDeathSavesStore();
        characterStore.$state._currentCharacter.deathSaves.failed = [false, false, false];
        expect(deathSavesStore.failedSaves).toEqual(
          characterStore.$state._currentCharacter.deathSaves.failed,
        );
      });
    });

    describe('#succeededSaves', () => {
      it("Returns #character state's #_currentCharacter.deathSaves.succeeded", () => {
        const characterStore = useCharacterStore();
        const deathSavesStore = useDeathSavesStore();
        characterStore.$state._currentCharacter.deathSaves.succeeded = [false, false, false];
        expect(deathSavesStore.succeededSaves).toEqual(
          characterStore.$state._currentCharacter.deathSaves.succeeded,
        );
      });
    });
  });

  describe('#actions', () => {
    describe('#resetFailedSaves', () => {
      it("Sets #character state's #_currentCharacter.deathSaves.failed to the default value", () => {
        const characterStore = useCharacterStore();
        const deathSavesStore = useDeathSavesStore();
        characterStore.$state._currentCharacter.deathSaves.failed = [true, true, true];

        deathSavesStore.resetFailedSaves();

        expect(characterStore.$state._currentCharacter.deathSaves.failed).toEqual([
          false,
          false,
          false,
        ]);
      });
    });

    describe('#resetSucceededSaves', () => {
      it("Sets #character state's #_currentCharacter.deathSaves.succeeded to the default value", () => {
        const characterStore = useCharacterStore();
        const deathSavesStore = useDeathSavesStore();
        characterStore.$state._currentCharacter.deathSaves.succeeded = [true, true, true];

        deathSavesStore.resetSucceededSaves();

        expect(characterStore.$state._currentCharacter.deathSaves.succeeded).toEqual([
          false,
          false,
          false,
        ]);
      });
    });

    describe('#toggleFailedSaveByIndex', () => {
      it("Sets #character state's #_currentCharacter.deathSaves.failed values by index", () => {
        const characterStore = useCharacterStore();
        const deathSavesStore = useDeathSavesStore();
        characterStore.$state._currentCharacter.deathSaves.failed = [false, false, false];

        deathSavesStore.toggleFailedSaveByIndex(1);

        expect(characterStore.$state._currentCharacter.deathSaves.failed).toEqual([
          false,
          true,
          false,
        ]);

        deathSavesStore.toggleFailedSaveByIndex(0);

        expect(characterStore.$state._currentCharacter.deathSaves.failed).toEqual([
          true,
          true,
          false,
        ]);

        deathSavesStore.toggleFailedSaveByIndex(2);

        expect(characterStore.$state._currentCharacter.deathSaves.failed).toEqual([
          true,
          true,
          true,
        ]);
      });
    });

    describe('#toggleSucceededSaveByIndex', () => {
      it("Sets #character state's #_currentCharacter.deathSaves.suceeded values by index", () => {
        const characterStore = useCharacterStore();
        const deathSavesStore = useDeathSavesStore();
        characterStore.$state._currentCharacter.deathSaves.succeeded = [false, false, false];

        deathSavesStore.toggleSucceededSaveByIndex(1);

        expect(characterStore.$state._currentCharacter.deathSaves.succeeded).toEqual([
          false,
          true,
          false,
        ]);

        deathSavesStore.toggleSucceededSaveByIndex(0);

        expect(characterStore.$state._currentCharacter.deathSaves.succeeded).toEqual([
          true,
          true,
          false,
        ]);

        deathSavesStore.toggleSucceededSaveByIndex(2);

        expect(characterStore.$state._currentCharacter.deathSaves.succeeded).toEqual([
          true,
          true,
          true,
        ]);
      });
    });
  });
});
