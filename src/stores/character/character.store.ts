import { defineStore } from 'pinia';
import { emptyCharacterMock } from '@/mocks/allCharacters';

import {
  createNewAPI,
  deleteCharacterAPI,
  getAllCharactersAPI,
  getCharacterAPI,
  reorderCharactersAPI,
  saveCharacterAPI,
} from './character.api';

import type { AbbreviatedCharacter, BasicCharacter, Character } from '@/types';

export interface CharacterStoreState {
  _allCharacters: BasicCharacter[];
  _currentCharacter: Character;
}
export const initialState: CharacterStoreState = {
  _allCharacters: [],
  _currentCharacter: { ...emptyCharacterMock },
};

export const useCharacterStore = defineStore('character', {
  persist: {
    storage: sessionStorage,
  },

  state: (): CharacterStoreState => initialState,

  getters: {
    allCharacters: (state: CharacterStoreState): BasicCharacter[] => {
      return state._allCharacters;
    },
    currentCharacter: (state: CharacterStoreState): Character => {
      return state._currentCharacter;
    },
  },

  actions: {
    async createNewCharacter(userID: string, characterUUID: string): Promise<void> {
      await createNewAPI(userID, characterUUID);

      const characterData: Character = {
        ...emptyCharacterMock,
        uuid: characterUUID,
      };
      this.setCurrentCharacterData(characterData);
    },
    async deleteCharacter(userID: string, characterUUID: string): Promise<void> {
      await deleteCharacterAPI(userID, characterUUID);
    },
    async getAllCharacters(userID: string): Promise<void> {
      const res = await getAllCharactersAPI(userID);
      this.setAllCharacters(res);
    },
    async getCharacter(userID: string, characterUUID: string): Promise<void> {
      const res = await getCharacterAPI(userID, characterUUID);
      this.setCurrentCharacterData(res);
    },
    async reorderCharacters(userID: string): Promise<void> {
      let ordinalCount = 1;
      this._allCharacters.forEach((character) => {
        character.ordinal = ordinalCount;
        ordinalCount++;
      });

      const abbreviatedCharacters: AbbreviatedCharacter[] = this._allCharacters.map(
        (character) => ({ uuid: character.uuid, ordinal: character.ordinal }),
      );

      await reorderCharactersAPI(userID, abbreviatedCharacters);
    },
    async saveCharacter(userID: string, character: Character): Promise<void> {
      await saveCharacterAPI(userID, character);
    },
    setAllCharacters(payload: BasicCharacter[]): void {
      this._allCharacters = payload;
    },
    setCurrentCharacterData(payload: Character): void {
      this._currentCharacter = payload;
    },
  },
});
