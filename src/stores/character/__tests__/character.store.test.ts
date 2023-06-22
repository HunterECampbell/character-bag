import { createTestingPinia } from '@pinia/testing';

import { initialState, useCharacterStore } from '@/stores/character/character.store';
import type { CharacterStoreState } from '@/stores/character/character.store';
import { allCharactersMock, characterMock, emptyCharacterMock } from '@/mocks/allCharacters';

import * as api from '../character.api';
import * as mock from '../__mocks__/mocks';

vi.mock('../character.api', () => {
  return {
    createNewCharacter: vi.fn(),
    deleteCharacter: vi.fn(),
    getAllCharacters: vi.fn(),
    getCharacter: vi.fn(),
    reorderCharacters: vi.fn(),
    saveCharacter: vi.fn(),
  };
});

describe('stores/character/character.store', () => {
  beforeEach(() => {
    createTestingPinia({ initialState, stubActions: false });
    window.sessionStorage.clear();
  });

  afterEach(() => {
    vi.clearAllMocks();
    vi.restoreAllMocks();
  });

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
    describe('#createNewCharacter', () => {
      it('Calls the #api.createNew', async () => {
        vi.mocked(api.createNewCharacter);
        const store = useCharacterStore();

        await store.createNewCharacter(mock.userID);

        expect(api.createNewCharacter).toHaveBeenCalled();
        expect(api.createNewCharacter).toHaveBeenCalledWith(mock.userID);
      });

      it('Calls #setCurrentCharacterData with empty character data', async () => {
        const store = useCharacterStore();
        const spy = vi.spyOn(store, 'setCurrentCharacterData');

        await store.createNewCharacter(mock.userID);

        expect(spy).toHaveBeenCalled();
        expect(spy).toHaveBeenCalledWith({
          ...emptyCharacterMock,
          uuid: mock.characterUUID,
        });
      });
    });

    describe('#deleteCharacter', () => {
      it('Calls the #api.deleteCharacter', async () => {
        vi.mocked(api.deleteCharacter);
        const store = useCharacterStore();

        await store.deleteCharacter({ userID: mock.userID, characterUUID: mock.characterUUID });

        expect(api.deleteCharacter).toHaveBeenCalled();
        expect(api.deleteCharacter).toHaveBeenCalledWith({
          userID: mock.userID,
          characterUUID: mock.characterUUID,
        });
      });
    });

    describe.only('#getAllCharacters', () => {
      it('Calls the #api.getAllCharacters', async () => {
        vi.mocked(api.getAllCharacters).mockResolvedValue([
          {
            userID: '123',
            characterUUID: 'abc',
            ordinal: 1,
            name: 'test',
            race: 'test',
            characterClass: 'test',
          },
        ]);
        const store = useCharacterStore();

        await store.getAllCharacters(mock.userID);

        expect(api.getAllCharacters).toHaveBeenCalled();
        expect(api.getAllCharacters).toHaveBeenCalledWith(mock.userID);
      });

      it('Calls #setAllCharacters with characters array', async () => {
        vi.mocked(api.getAllCharacters).mockResolvedValue(allCharactersMock);
        const store = useCharacterStore();
        const spy = vi.spyOn(store, 'setAllCharacters');

        await store.getAllCharacters(mock.userID);

        expect(spy).toHaveBeenCalled();
        expect(spy).toHaveBeenCalledWith(allCharactersMock);
      });
    });

    describe('#getCharacter', () => {
      it('Calls the #api.getCharacter', async () => {
        vi.mocked(api.getCharacter);
        const store = useCharacterStore();

        await store.getCharacter({ userID: mock.userID, characterUUID: mock.characterUUID });

        expect(api.getCharacter).toHaveBeenCalled();
        expect(api.getCharacter).toHaveBeenCalledWith({
          userID: mock.userID,
          characterUUID: mock.characterUUID,
        });
      });

      it('Calls #setCurrentCharacterData with character data', async () => {
        const store = useCharacterStore();
        const spy = vi.spyOn(store, 'setCurrentCharacterData');

        await store.getCharacter({ userID: mock.userID, characterUUID: mock.characterUUID });

        expect(spy).toHaveBeenCalled();
        expect(spy).toHaveBeenCalledWith(characterMock(mock.characterUUID));
      });
    });

    describe('#reorderCharacters', () => {
      it('Calls #api.reorderCharacters with updated ordinal data', async () => {
        vi.mocked(api.reorderCharacters);
        const store = useCharacterStore();
        store.setAllCharacters(allCharactersMock);
        store.$state._allCharacters[0].ordinal = 2;
        store.$state._allCharacters[1].ordinal = 1;

        await store.reorderCharacters();

        expect(api.reorderCharacters).toHaveBeenCalled();
        expect(api.reorderCharacters).toHaveBeenCalledWith([
          { uuid: store.$state._allCharacters[0].characterUUID, ordinal: 1 },
          { uuid: store.$state._allCharacters[1].characterUUID, ordinal: 2 },
        ]);
      });
    });

    describe('#saveCharacter', () => {
      it('Calls the #api.saveCharacter', async () => {
        vi.mocked(api.saveCharacter);
        const store = useCharacterStore();
        const character = emptyCharacterMock;
        character.characterUUID = mock.characterUUID;
        character.name = 'Test';

        await store.saveCharacter(character);

        expect(api.saveCharacter).toHaveBeenCalled();
        expect(api.saveCharacter).toHaveBeenCalledWith(character);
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

        store.setCurrentCharacterData(characterMock(mock.characterUUID));

        expect(state._currentCharacter).toEqual(characterMock(mock.characterUUID));
      });
    });
  });
});
