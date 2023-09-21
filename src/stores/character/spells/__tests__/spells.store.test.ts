import { createTestingPinia } from '@pinia/testing';

import { useCharacterStore } from '@/stores/character/character.store';
import { initialState, useSpellsStore, type SpellStoreState } from '../spells.store';
import { mockSpellbook } from '../__mocks__/mocks';

import * as api from '../spells.api';
import type { Spellbook } from '@/types';

vi.mock('../spells.api', () => {
  return {
    createSpellbook: vi.fn(),
    getSpellbook: vi.fn(),
    saveSpellbook: vi.fn(),
  };
});

describe('stores/character/spells/spells.store', () => {
  beforeEach(() => {
    createTestingPinia({ initialState, stubActions: false });
  });

  afterEach(() => {
    vi.clearAllMocks();
    vi.restoreAllMocks();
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
    describe('#cantrips', () => {
      it("Returns #spell state's cantrips with #character state's #_currentCharacter.characterUUID", () => {
        const characterStore = useCharacterStore();
        const spellsStore = useSpellsStore();
        characterStore.$state._currentCharacter.characterUUID = '1';
        spellsStore.$state._spellbook = mockSpellbook;
        expect(spellsStore.cantrips).toEqual([
          spellsStore.$state._spellbook.spellbook[1],
          spellsStore.$state._spellbook.spellbook[0],
        ]);
      });
    });

    describe('#level1Spells', () => {
      it("Returns #spell state's Level 1 Spells with #character state's #_currentCharacter.characterUUID", () => {
        const characterStore = useCharacterStore();
        const spellsStore = useSpellsStore();
        characterStore.$state._currentCharacter.characterUUID = '1';
        spellsStore.$state._spellbook = mockSpellbook;
        expect(spellsStore.level1Spells).toEqual([spellsStore.$state._spellbook.spellbook[2]]);
      });
    });

    describe('#level2Spells', () => {
      it("Returns #spell state's Level 2 Spells with #character state's #_currentCharacter.characterUUID", () => {
        const characterStore = useCharacterStore();
        const spellsStore = useSpellsStore();
        characterStore.$state._currentCharacter.characterUUID = '1';
        spellsStore.$state._spellbook = mockSpellbook;
        expect(spellsStore.level2Spells).toEqual([]);
      });
    });

    describe('#level3Spells', () => {
      it("Returns #spell state's Level 3 Spells with #character state's #_currentCharacter.characterUUID", () => {
        const characterStore = useCharacterStore();
        const spellsStore = useSpellsStore();
        characterStore.$state._currentCharacter.characterUUID = '1';
        spellsStore.$state._spellbook = mockSpellbook;
        expect(spellsStore.level3Spells).toEqual([]);
      });
    });

    describe('#level4Spells', () => {
      it("Returns #spell state's Level 4 Spells with #character state's #_currentCharacter.characterUUID", () => {
        const characterStore = useCharacterStore();
        const spellsStore = useSpellsStore();
        characterStore.$state._currentCharacter.characterUUID = '1';
        spellsStore.$state._spellbook = mockSpellbook;
        expect(spellsStore.level4Spells).toEqual([]);
      });
    });

    describe('#level5Spells', () => {
      it("Returns #spell state's Level 5 Spells with #character state's #_currentCharacter.characterUUID", () => {
        const characterStore = useCharacterStore();
        const spellsStore = useSpellsStore();
        characterStore.$state._currentCharacter.characterUUID = '1';
        spellsStore.$state._spellbook = mockSpellbook;
        expect(spellsStore.level5Spells).toEqual([]);
      });
    });

    describe('#level6Spells', () => {
      it("Returns #spell state's Level 6 Spells with #character state's #_currentCharacter.characterUUID", () => {
        const characterStore = useCharacterStore();
        const spellsStore = useSpellsStore();
        characterStore.$state._currentCharacter.characterUUID = '2';
        spellsStore.$state._spellbook = mockSpellbook;
        expect(spellsStore.level6Spells).toEqual([spellsStore.$state._spellbook.spellbook[3]]);
      });
    });

    describe('#level7Spells', () => {
      it("Returns #spell state's Level 7 Spells with #character state's #_currentCharacter.characterUUID", () => {
        const characterStore = useCharacterStore();
        const spellsStore = useSpellsStore();
        characterStore.$state._currentCharacter.characterUUID = '1';
        spellsStore.$state._spellbook = mockSpellbook;
        expect(spellsStore.level7Spells).toEqual([]);
      });
    });

    describe('#level8Spells', () => {
      it("Returns #spell state's Level 8 Spells with #character state's #_currentCharacter.characterUUID", () => {
        const characterStore = useCharacterStore();
        const spellsStore = useSpellsStore();
        characterStore.$state._currentCharacter.characterUUID = '1';
        spellsStore.$state._spellbook = mockSpellbook;
        expect(spellsStore.level8Spells).toEqual([]);
      });
    });

    describe('#level9Spells', () => {
      it("Returns #spell state's Level 9 Spells with #character state's #_currentCharacter.characterUUID", () => {
        const characterStore = useCharacterStore();
        const spellsStore = useSpellsStore();
        characterStore.$state._currentCharacter.characterUUID = '1';
        spellsStore.$state._spellbook = mockSpellbook;
        expect(spellsStore.level9Spells).toEqual([]);
      });
    });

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
    describe('#createSpellbook', () => {
      it('Calls the #api.createSpellbook', async () => {
        const retSpellbook: Spellbook = { userID: '1', spellbook: [] };
        vi.mocked(api.createSpellbook).mockResolvedValue(retSpellbook);
        const characterStore = useCharacterStore();
        const spellsStore = useSpellsStore();
        characterStore._currentCharacter.userID = '1';
        spellsStore._spellbook = { userID: '', spellbook: [] };
        const { userID } = characterStore._currentCharacter;

        await spellsStore.createSpellbook();

        expect(api.createSpellbook).toHaveBeenCalledOnce();
        expect(api.createSpellbook).toHaveBeenCalledWith(userID);
        expect(spellsStore._spellbook).toEqual(retSpellbook);
      });
    });

    describe('#getSpellbook', () => {
      it('Calls the #api.getSpellbook', async () => {
        vi.mocked(api.getSpellbook).mockResolvedValue(mockSpellbook);
        const characterStore = useCharacterStore();
        const spellsStore = useSpellsStore();
        characterStore._currentCharacter.userID = '1';
        spellsStore._spellbook = { userID: '', spellbook: [] };
        const { userID } = characterStore._currentCharacter;

        await spellsStore.getSpellbook();

        expect(api.getSpellbook).toHaveBeenCalledOnce();
        expect(api.getSpellbook).toHaveBeenCalledWith(userID);
        expect(spellsStore._spellbook).toEqual(mockSpellbook);
      });
    });

    describe('#saveSpellbook', () => {
      it('Calls the #api.saveSpellbook', async () => {
        vi.mocked(api.saveSpellbook);
        const spellsStore = useSpellsStore();
        spellsStore._spellbook = { userID: '', spellbook: [] };

        await spellsStore.saveSpellbook(mockSpellbook);

        expect(api.saveSpellbook).toHaveBeenCalledOnce();
        expect(api.saveSpellbook).toHaveBeenCalledWith(mockSpellbook);
      });
    });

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
