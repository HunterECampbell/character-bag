import { defineStore } from 'pinia';
import type { BasicCharacter, Character } from '@/types';

import { createNewAPI, getAllCharactersAPI } from './character.api';

export interface CharacterStoreState {
  _allCharacters: BasicCharacter[];
  _currentCharacter: Character;
}
export const initialState: CharacterStoreState = {
  _allCharacters: [],
  _currentCharacter: {
    uuid: '',
    name: '',
    race: '',
    characterClass: '',
  },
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
      this.setCharacterData(characterData);
    },
    async getAllCharacters(userUUID: string): Promise<void> {
      const res = await getAllCharactersAPI(userUUID);
      this.setAllCharacters(res);
    },
    setAllCharacters(payload: BasicCharacter[]) {
      this._allCharacters = payload;
    },
    setCharacterData(data: Character) {
      this._currentCharacter = data;
    },
  },
});
