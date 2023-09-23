import { createTestingPinia } from '@pinia/testing';

import { useCharacterStore } from '@/stores/character/character.store';
import { initialState, useSpellsStore, type SpellStoreState } from '../spells.store';
import { mockSpellbook } from '../__mocks__/mocks';

import * as api from '../spells.api';
import type { Spell, SpellSlotsTotal, SpellSlotsUsed, Spellbook } from '@/types';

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
    describe('#allCantrips', () => {
      it('Returns all cantrips from the #_spellbook', () => {
        const spellsStore = useSpellsStore();
        spellsStore.$state._spellbook = mockSpellbook;
        expect(spellsStore.allCantrips).toEqual([
          spellsStore.$state._spellbook.spellbook[1],
          spellsStore.$state._spellbook.spellbook[0],
        ]);
      });
    });

    describe('#allLevel1Spells', () => {
      it('Returns all level 1 spells from the #_spellbook', () => {
        const spellsStore = useSpellsStore();
        spellsStore.$state._spellbook = mockSpellbook;
        expect(spellsStore.allLevel1Spells).toEqual([spellsStore.$state._spellbook.spellbook[2]]);
      });
    });

    describe('#allLevel2Spells', () => {
      it('Returns all level 2 spells from the #_spellbook', () => {
        const spellsStore = useSpellsStore();
        spellsStore.$state._spellbook = mockSpellbook;
        expect(spellsStore.allLevel2Spells).toEqual([]);
      });
    });

    describe('#allLevel3Spells', () => {
      it('Returns all level 3 spells from the #_spellbook', () => {
        const spellsStore = useSpellsStore();
        spellsStore.$state._spellbook = mockSpellbook;
        expect(spellsStore.allLevel3Spells).toEqual([]);
      });
    });

    describe('#allLevel4Spells', () => {
      it('Returns all level 4 spells from the #_spellbook', () => {
        const spellsStore = useSpellsStore();
        spellsStore.$state._spellbook = mockSpellbook;
        expect(spellsStore.allLevel4Spells).toEqual([]);
      });
    });

    describe('#allLevel5Spells', () => {
      it('Returns all level 5 spells from the #_spellbook', () => {
        const spellsStore = useSpellsStore();
        spellsStore.$state._spellbook = mockSpellbook;
        expect(spellsStore.allLevel5Spells).toEqual([]);
      });
    });

    describe('#allLevel6Spells', () => {
      it('Returns all level 6 spells from the #_spellbook', () => {
        const spellsStore = useSpellsStore();
        spellsStore.$state._spellbook = mockSpellbook;
        expect(spellsStore.allLevel6Spells).toEqual([spellsStore.$state._spellbook.spellbook[3]]);
      });
    });

    describe('#allLevel7Spells', () => {
      it('Returns all level 7 spells from the #_spellbook', () => {
        const spellsStore = useSpellsStore();
        spellsStore.$state._spellbook = mockSpellbook;
        expect(spellsStore.allLevel7Spells).toEqual([]);
      });
    });

    describe('#allLevel8Spells', () => {
      it('Returns all level 8 spells from the #_spellbook', () => {
        const spellsStore = useSpellsStore();
        spellsStore.$state._spellbook = mockSpellbook;
        expect(spellsStore.allLevel8Spells).toEqual([]);
      });
    });

    describe('#allLevel9Spells', () => {
      it('Returns all level 9 spells from the #_spellbook', () => {
        const spellsStore = useSpellsStore();
        spellsStore.$state._spellbook = mockSpellbook;
        expect(spellsStore.allLevel9Spells).toEqual([]);
      });
    });

    describe('#currentCantrips', () => {
      it("Returns #spell state's cantrips with #character state's #_currentCharacter.characterUUID", () => {
        const characterStore = useCharacterStore();
        const spellsStore = useSpellsStore();
        characterStore.$state._currentCharacter.characterUUID = '1';
        spellsStore.$state._spellbook = mockSpellbook;
        expect(spellsStore.currentCantrips).toEqual([
          spellsStore.$state._spellbook.spellbook[1],
          spellsStore.$state._spellbook.spellbook[0],
        ]);
      });
    });

    describe('#currentLevel1Spells', () => {
      it("Returns #spell state's Level 1 Spells with #character state's #_currentCharacter.characterUUID", () => {
        const characterStore = useCharacterStore();
        const spellsStore = useSpellsStore();
        characterStore.$state._currentCharacter.characterUUID = '1';
        spellsStore.$state._spellbook = mockSpellbook;
        expect(spellsStore.currentLevel1Spells).toEqual([
          spellsStore.$state._spellbook.spellbook[2],
        ]);
      });
    });

    describe('#currentLevel2Spells', () => {
      it("Returns #spell state's Level 2 Spells with #character state's #_currentCharacter.characterUUID", () => {
        const characterStore = useCharacterStore();
        const spellsStore = useSpellsStore();
        characterStore.$state._currentCharacter.characterUUID = '1';
        spellsStore.$state._spellbook = mockSpellbook;
        expect(spellsStore.currentLevel2Spells).toEqual([]);
      });
    });

    describe('#currentLevel3Spells', () => {
      it("Returns #spell state's Level 3 Spells with #character state's #_currentCharacter.characterUUID", () => {
        const characterStore = useCharacterStore();
        const spellsStore = useSpellsStore();
        characterStore.$state._currentCharacter.characterUUID = '1';
        spellsStore.$state._spellbook = mockSpellbook;
        expect(spellsStore.currentLevel3Spells).toEqual([]);
      });
    });

    describe('#currentLevel4Spells', () => {
      it("Returns #spell state's Level 4 Spells with #character state's #_currentCharacter.characterUUID", () => {
        const characterStore = useCharacterStore();
        const spellsStore = useSpellsStore();
        characterStore.$state._currentCharacter.characterUUID = '1';
        spellsStore.$state._spellbook = mockSpellbook;
        expect(spellsStore.currentLevel4Spells).toEqual([]);
      });
    });

    describe('#currentLevel5Spells', () => {
      it("Returns #spell state's Level 5 Spells with #character state's #_currentCharacter.characterUUID", () => {
        const characterStore = useCharacterStore();
        const spellsStore = useSpellsStore();
        characterStore.$state._currentCharacter.characterUUID = '1';
        spellsStore.$state._spellbook = mockSpellbook;
        expect(spellsStore.currentLevel5Spells).toEqual([]);
      });
    });

    describe('#currentLevel6Spells', () => {
      it("Returns #spell state's Level 6 Spells with #character state's #_currentCharacter.characterUUID", () => {
        const characterStore = useCharacterStore();
        const spellsStore = useSpellsStore();
        characterStore.$state._currentCharacter.characterUUID = '2';
        spellsStore.$state._spellbook = mockSpellbook;
        expect(spellsStore.currentLevel6Spells).toEqual([
          spellsStore.$state._spellbook.spellbook[3],
        ]);
      });
    });

    describe('#currentLevel7Spells', () => {
      it("Returns #spell state's Level 7 Spells with #character state's #_currentCharacter.characterUUID", () => {
        const characterStore = useCharacterStore();
        const spellsStore = useSpellsStore();
        characterStore.$state._currentCharacter.characterUUID = '1';
        spellsStore.$state._spellbook = mockSpellbook;
        expect(spellsStore.currentLevel7Spells).toEqual([]);
      });
    });

    describe('#currentLevel8Spells', () => {
      it("Returns #spell state's Level 8 Spells with #character state's #_currentCharacter.characterUUID", () => {
        const characterStore = useCharacterStore();
        const spellsStore = useSpellsStore();
        characterStore.$state._currentCharacter.characterUUID = '1';
        spellsStore.$state._spellbook = mockSpellbook;
        expect(spellsStore.currentLevel8Spells).toEqual([]);
      });
    });

    describe('#currentLevel9Spells', () => {
      it("Returns #spell state's Level 9 Spells with #character state's #_currentCharacter.characterUUID", () => {
        const characterStore = useCharacterStore();
        const spellsStore = useSpellsStore();
        characterStore.$state._currentCharacter.characterUUID = '1';
        spellsStore.$state._spellbook = mockSpellbook;
        expect(spellsStore.currentLevel9Spells).toEqual([]);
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
          1: [],
          2: [],
          3: [],
          4: [],
          5: [],
          6: [],
          7: [],
          8: [],
          9: [],
        };
        expect(spellsStore.spellSlotsUsed).toBe(
          characterStore.$state._currentCharacter.spellSlotsUsed,
        );
      });
    });
  });

  describe('#actions', () => {
    describe('#addSpell', () => {
      it('Add spell to #_spellbook if it is a new spell', () => {
        const spellsStore = useSpellsStore();
        spellsStore._spellbook = { userID: '', spellbook: [] };

        spellsStore.addSpell(mockSpellbook.spellbook[0]);

        expect(
          spellsStore._spellbook.spellbook[spellsStore._spellbook.spellbook.length - 1],
        ).toEqual(mockSpellbook.spellbook[0]);
      });

      it('Does not add spell to #_spellbook if it already exists', () => {
        const spellsStore = useSpellsStore();
        spellsStore._spellbook = { userID: '', spellbook: [mockSpellbook.spellbook[0]] };

        spellsStore.addSpell(mockSpellbook.spellbook[0]);

        expect(spellsStore._spellbook.spellbook.length).toBe(1);
      });
    });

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

    describe('#learnSpell', () => {
      it('Adds #_currentCharacter to specified spell', () => {
        const characterStore = useCharacterStore();
        const spellsStore = useSpellsStore();
        characterStore._currentCharacter.characterUUID = 'mock-uuid';
        const { characterUUID } = characterStore._currentCharacter;
        spellsStore._spellbook = { userID: '', spellbook: [mockSpellbook.spellbook[0]] };

        spellsStore.learnSpell({
          spellUUID: spellsStore._spellbook.spellbook[0].spellUUID,
          characterUUID,
        });

        expect(
          spellsStore._spellbook.spellbook[0].characterUUIDs.includes(characterUUID),
        ).toBeTruthy();
      });

      it('If character already knows the spell, does not add them again', () => {
        const characterStore = useCharacterStore();
        const spellsStore = useSpellsStore();
        characterStore._currentCharacter.characterUUID = 'mock-uuid';
        const { characterUUID } = characterStore._currentCharacter;
        spellsStore._spellbook = { userID: '', spellbook: [mockSpellbook.spellbook[0]] };

        spellsStore.learnSpell({
          spellUUID: spellsStore._spellbook.spellbook[0].spellUUID,
          characterUUID,
        });
        spellsStore.learnSpell({
          spellUUID: spellsStore._spellbook.spellbook[0].spellUUID,
          characterUUID,
        });

        expect(spellsStore._spellbook.spellbook[0].characterUUIDs).toEqual(['1', characterUUID]);
      });

      it('If spell is not found, does not add character to last spell in spellbook', () => {
        const characterStore = useCharacterStore();
        const spellsStore = useSpellsStore();
        characterStore._currentCharacter.characterUUID = 'mock-uuid';
        const { characterUUID } = characterStore._currentCharacter;
        spellsStore._spellbook = { userID: '', spellbook: [mockSpellbook.spellbook[1]] };

        spellsStore.learnSpell({
          spellUUID: 'fake-uuid',
          characterUUID,
        });

        expect(
          spellsStore._spellbook.spellbook[
            spellsStore._spellbook.spellbook.length - 1
          ].characterUUIDs.includes(characterUUID),
        ).toBeFalsy();
      });
    });

    describe('#resetUsedSpellSlots', () => {
      it('Sets all used spell slots back to 0', () => {
        const characterStore = useCharacterStore();
        const spellsStore = useSpellsStore();
        characterStore.$state._currentCharacter.spellSlotsUsed = {
          1: [1],
          2: [1, 1],
          3: [1, 1, 1],
          4: [1, 1, 1, 1],
          5: [1, 1, 1, 1, 1],
          6: [1, 1, 1, 1, 1, 1],
          7: [1, 1, 1, 1, 1, 1, 1],
          8: [1, 1, 1, 1, 1, 1, 1, 1],
          9: [1, 1, 1, 1, 1, 1, 1, 1, 1],
        };

        spellsStore.resetUsedSpellSlots();

        expect(characterStore.$state._currentCharacter.spellSlotsUsed).toEqual({
          1: [0],
          2: [0, 0],
          3: [0, 0, 0],
          4: [0, 0, 0, 0],
          5: [0, 0, 0, 0, 0],
          6: [0, 0, 0, 0, 0, 0],
          7: [0, 0, 0, 0, 0, 0, 0],
          8: [0, 0, 0, 0, 0, 0, 0, 0],
          9: [0, 0, 0, 0, 0, 0, 0, 0, 0],
        });
      });

      it("Doesn't do anything to an empty used spell slot", () => {
        const characterStore = useCharacterStore();
        const spellsStore = useSpellsStore();
        const emptyUsedSpellSlots = {
          1: [],
          2: [],
          3: [],
          4: [],
          5: [],
          6: [],
          7: [],
          8: [],
          9: [],
        };
        characterStore.$state._currentCharacter.spellSlotsUsed = emptyUsedSpellSlots;

        spellsStore.resetUsedSpellSlots();

        expect(characterStore.$state._currentCharacter.spellSlotsUsed).toEqual(emptyUsedSpellSlots);
      });
    });

    describe('#saveSpellbook', () => {
      it('Calls the #api.saveSpellbook', async () => {
        vi.mocked(api.saveSpellbook);
        const spellsStore = useSpellsStore();
        spellsStore._spellbook = mockSpellbook;

        await spellsStore.saveSpellbook();

        expect(api.saveSpellbook).toHaveBeenCalledOnce();
        expect(api.saveSpellbook).toHaveBeenCalledWith(spellsStore._spellbook);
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

    describe('#setSpellSlotsTotal', () => {
      it("Sets #character state's #_currentCharacter.spellSlotsTotal", () => {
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
        const newSpellSlotsTotal: SpellSlotsTotal = {
          1: 1,
          2: 2,
          3: 3,
          4: 4,
          5: 5,
          6: 6,
          7: 7,
          8: 8,
          9: 9,
        };

        spellsStore.setSpellSlotsTotal(newSpellSlotsTotal);

        expect(characterStore.$state._currentCharacter.spellSlotsTotal).toEqual(newSpellSlotsTotal);
      });
    });

    describe('#setSpellSlotsUsed', () => {
      it("Sets #character state's #_currentCharacter.spellSlotsUsed", () => {
        const characterStore = useCharacterStore();
        const spellsStore = useSpellsStore();
        characterStore.$state._currentCharacter.spellSlotsUsed = {
          1: [],
          2: [],
          3: [],
          4: [],
          5: [],
          6: [],
          7: [],
          8: [],
          9: [],
        };
        const newSpellSlotsUsed: SpellSlotsUsed = {
          1: [1],
          2: [1, 1],
          3: [1, 1, 1],
          4: [0, 0, 0, 0],
          5: [0, 0, 0, 0, 0],
          6: [0, 0, 0, 0, 0, 0],
          7: [1, 1, 1, 1, 1, 1, 1],
          8: [1, 1, 1, 1, 1, 1, 1, 1],
          9: [0, 0, 0, 0, 0, 0, 0, 0, 0],
        };

        spellsStore.setSpellSlotsUsed(newSpellSlotsUsed);

        expect(characterStore.$state._currentCharacter.spellSlotsUsed).toEqual(newSpellSlotsUsed);
      });
    });

    describe('#unlearnSpell', () => {
      it('Removes #_currentCharacter from specified spell', () => {
        const characterStore = useCharacterStore();
        const spellsStore = useSpellsStore();
        characterStore._currentCharacter.characterUUID =
          mockSpellbook.spellbook[0].characterUUIDs[0];
        const { characterUUID } = characterStore._currentCharacter;
        spellsStore._spellbook = mockSpellbook;

        expect(
          spellsStore._spellbook.spellbook[0].characterUUIDs.includes(characterUUID),
        ).toBeTruthy();

        spellsStore.unlearnSpell({
          spellUUID: spellsStore._spellbook.spellbook[0].spellUUID,
          characterUUID,
        });

        expect(
          spellsStore._spellbook.spellbook[0].characterUUIDs.includes(characterUUID),
        ).toBeFalsy();
      });

      it('If spell is not found, does not remove any characters from the last spell in the spellbook', () => {
        const characterStore = useCharacterStore();
        const spellsStore = useSpellsStore();
        characterStore._currentCharacter.characterUUID =
          mockSpellbook.spellbook[0].characterUUIDs[0];
        const { characterUUID } = characterStore._currentCharacter;
        spellsStore._spellbook = mockSpellbook;

        spellsStore.unlearnSpell({
          spellUUID: 'fake-uuid',
          characterUUID,
        });

        expect(
          spellsStore._spellbook.spellbook[spellsStore._spellbook.spellbook.length - 1]
            .characterUUIDs.length,
        ).toBe(2);
      });

      it("If character is not found in spell's #characterUUIDs, does not remove any characters from the spell", () => {
        const spellsStore = useSpellsStore();
        spellsStore._spellbook = mockSpellbook;

        spellsStore.unlearnSpell({
          spellUUID: spellsStore._spellbook.spellbook[1].spellUUID,
          characterUUID: 'fake-uuid',
        });

        expect(spellsStore._spellbook.spellbook[1].characterUUIDs.length).toBe(3);
      });
    });

    describe('#updateSpell', () => {
      it('Updates existing spell', () => {
        const spellsStore = useSpellsStore();
        spellsStore._spellbook = { userID: '', spellbook: [mockSpellbook.spellbook[0]] };
        const updatedSpell: Spell = mockSpellbook.spellbook[0];
        updatedSpell.spellName = 'updated name';

        spellsStore.updateSpell(updatedSpell);

        expect(spellsStore._spellbook.spellbook[0]).toEqual(updatedSpell);
      });

      it("Doesn't update any spells if spell wasn't found", () => {
        const spellsStore = useSpellsStore();
        spellsStore._spellbook = { userID: '', spellbook: [mockSpellbook.spellbook[0]] };
        const fakeSpell: Spell = mockSpellbook.spellbook[1];
        fakeSpell.spellUUID = 'fake-uuid';

        spellsStore.updateSpell(fakeSpell);

        expect(spellsStore._spellbook.spellbook[0]).toEqual(mockSpellbook.spellbook[0]);
      });
    });
  });
});
