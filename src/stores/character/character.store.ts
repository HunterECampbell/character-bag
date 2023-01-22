import { defineStore } from 'pinia';
import { emptyCharacterMock } from '@/mocks/allCharacters';
import type { BasicCharacter, Character } from '@/types';

import { createNewAPI, getAllCharactersAPI, getCharacterAPI } from './character.api';

export interface CharacterStoreState {
  _allCharacters: BasicCharacter[];
  _currentCharacter: Character;
}
export const initialState: CharacterStoreState = {
  _allCharacters: [],
  _currentCharacter: emptyCharacterMock,
};

export const useCharacterStore = defineStore('character', {
  persist: {
    storage: sessionStorage,
  },

  state: (): CharacterStoreState => initialState,

  getters: {
    allCharacters: (state) => {
      return state._allCharacters;
    },
    currentCharacter: (state) => {
      return state._currentCharacter;
    },
  },

  actions: {
    async createNewCharacter(userUUID: string, characterUUID: string): Promise<void> {
      await createNewAPI(userUUID, characterUUID);

      const characterData: Character = {
        uuid: characterUUID,
        name: '',
        race: '',
        characterClass: '',
      };
      this.setCurrentCharacterData(characterData);
    },
    async getAllCharacters(userUUID: string): Promise<void> {
      const res = await getAllCharactersAPI(userUUID);
      this.setAllCharacters(res);
    },
    async getCharacter(userUUID: string, characterUUID: string): Promise<void> {
      const res = await getCharacterAPI(userUUID, characterUUID);
      this.setCurrentCharacterData(res);
    },
    setAllCharacters(payload: BasicCharacter[]) {
      this._allCharacters = payload;
    },
    setCurrentCharacterData(payload: Character) {
      this._currentCharacter = payload;
    },
  },
});
