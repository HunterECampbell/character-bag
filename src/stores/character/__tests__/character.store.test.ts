import { createTestingPinia } from '@pinia/testing';

import { initialState, useCharacterStore } from '@/stores/character/character.store';
import type { CharacterStoreState } from '@/stores/character/character.store';
import { server } from '@/mocks/handlers-server';
import { allCharactersMock, characterMock, emptyCharacterMock } from '@/mocks/allCharacters';

const userID = '123';
const characterUUID = '2dfebc13-2cdc-441f-9298-ebd22bb6815b';

describe('stores/character/character.store', () => {
  beforeEach(() => {
    createTestingPinia({ initialState, stubActions: false });
    window.sessionStorage.clear();
  });
  afterEach(() => server.resetHandlers());
  beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
  afterAll(() => server.close());

  describe('#state', () => {
    it('Initializes Character Store with #initialState', () => {
      const store = useCharacterStore();
      const state = store.$state;
      const expectedInitialState: CharacterStoreState = {
        _allCharacters: [],
        _currentCharacter: emptyCharacterMock,
      };
      expect(state).toEqual(expectedInitialState);
    });
  });

  describe('#getters', () => {
    describe('#userData', () => {
      it("Returns state's #_allCharacters", () => {
        const store = useCharacterStore();
        expect(store.allCharacters).toBe(store.$state._allCharacters);
      });

      it("Returns state's #_currentCharacter", () => {
        const store = useCharacterStore();
        expect(store.currentCharacter).toBe(store.$state._currentCharacter);
      });
    });
  });

  describe('#actions', async () => {
    const api = await import('@/stores/character/character.api');

    describe('#createNewCharacter', () => {
      it('Calls the #createNewAPI', async () => {
        const store = useCharacterStore();
        const spy = vi.spyOn(api, 'createNewAPI');

        await store.createNewCharacter(userID, characterUUID);
        expect(spy).toHaveBeenCalled();
        expect(spy).toHaveBeenCalledWith(userID, characterUUID);
      });

      it('Calls #setCurrentCharacterData with empty character data', async () => {
        const store = useCharacterStore();
        const spy = vi.spyOn(store, 'setCurrentCharacterData');

        await store.createNewCharacter(userID, characterUUID);
        expect(spy).toHaveBeenCalled();
        expect(spy).toHaveBeenCalledWith({
          ...emptyCharacterMock,
          uuid: characterUUID,
        });
      });
    });

    describe('#deleteCharacter', () => {
      it('Calls the #deleteCharacterAPI', async () => {
        const store = useCharacterStore();
        const spy = vi.spyOn(api, 'deleteCharacterAPI');

        await store.deleteCharacter(userID, characterUUID);
        expect(spy).toHaveBeenCalled();
        expect(spy).toHaveBeenCalledWith(userID, characterUUID);
      });
    });

    describe('#getAllCharacters', () => {
      it('Calls the #getAllCharactersAPI', async () => {
        const store = useCharacterStore();
        const spy = vi.spyOn(api, 'getAllCharactersAPI');

        await store.getAllCharacters(userID);
        expect(spy).toHaveBeenCalled();
        expect(spy).toHaveBeenCalledWith(userID);
      });

      it('Calls #setAllCharacters with characters array', async () => {
        const store = useCharacterStore();
        const spy = vi.spyOn(store, 'setAllCharacters');

        await store.getAllCharacters(userID);
        expect(spy).toHaveBeenCalled();
        expect(spy).toHaveBeenCalledWith(allCharactersMock);
      });
    });

    describe('#getCharacter', () => {
      it('Calls the #getCharacterAPI', async () => {
        const store = useCharacterStore();
        const spy = vi.spyOn(api, 'getCharacterAPI');

        await store.getCharacter(userID, characterUUID);
        expect(spy).toHaveBeenCalled();
        expect(spy).toHaveBeenCalledWith(userID, characterUUID);
      });

      it('Calls #setCurrentCharacterData with character data', async () => {
        const store = useCharacterStore();
        const spy = vi.spyOn(store, 'setCurrentCharacterData');

        await store.getCharacter(userID, characterUUID);
        expect(spy).toHaveBeenCalled();
        expect(spy).toHaveBeenCalledWith(characterMock(characterUUID));
      });
    });

    describe('#reorderCharacters', () => {
      it('Calls #reorderCharactersAPI with updated ordinal data', async () => {
        const store = useCharacterStore();
        const spy = vi.spyOn(api, 'reorderCharactersAPI');

        store.setAllCharacters(allCharactersMock);
        store.$state._allCharacters[0].ordinal = 2;
        store.$state._allCharacters[1].ordinal = 1;

        await store.reorderCharacters(userID);

        expect(spy).toHaveBeenCalled();
        expect(spy).toHaveBeenCalledWith(userID, [
          { uuid: store.$state._allCharacters[0].uuid, ordinal: 1 },
          { uuid: store.$state._allCharacters[1].uuid, ordinal: 2 },
        ]);
      });
    });

    describe('#saveCharacter', () => {
      it('Calls the #saveCharacterAPI', async () => {
        const store = useCharacterStore();
        const spy = vi.spyOn(api, 'saveCharacterAPI');
        const character = emptyCharacterMock;
        character.uuid = characterUUID;
        character.name = 'Test';

        await store.saveCharacter(userID, character);
        expect(spy).toHaveBeenCalled();
        expect(spy).toHaveBeenCalledWith(userID, character);
      });
    });

    describe('#setAllCharacters', () => {
      it('Sets #_allCharacters to the payload', () => {
        const store = useCharacterStore();
        const state = store.$state;
        state._allCharacters = [];

        store.setAllCharacters(allCharactersMock);
        expect(state._allCharacters).toEqual(allCharactersMock);
      });
    });

    describe('#setCurrentCharacterData', () => {
      it('Sets #_currentCharacter to the payload', () => {
        const store = useCharacterStore();
        const state = store.$state;
        state._currentCharacter = emptyCharacterMock;

        store.setCurrentCharacterData(characterMock(characterUUID));
        expect(state._currentCharacter).toEqual(characterMock(characterUUID));
      });
    });
  });
});
