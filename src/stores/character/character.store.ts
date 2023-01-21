import { defineStore } from 'pinia';
import type { Character } from '@/types';

import { createNewAPI } from './character.api';

export interface CharacterStoreState {
  _currentCharacter: Character;
}
export const initialState: CharacterStoreState = {
  _currentCharacter: {
    uuid: '',
  },
};

export const useCharacterStore = defineStore('character', {
  persist: {
    storage: sessionStorage,
  },

  state: (): CharacterStoreState => initialState,

  getters: {
    currentCharacter: (state) => {
      return state._currentCharacter;
    },
  },

  actions: {
    async createNewCharacter(userUUID: string, characterUUID: string): Promise<void> {
      await createNewAPI(userUUID, characterUUID);

      const characterData: Character = {
        uuid: characterUUID,
      };
      this.setCharacterData(characterData);
    },
    setCharacterData(data: Character) {
      this._currentCharacter = data;
    },
  },
});
