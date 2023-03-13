import { defineStore } from 'pinia';
import { emptyCharacterMock } from '@/mocks/allCharacters';

import * as api from './character.api';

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
    async createNewCharacter(userID: string): Promise<void> {
      const character = await api.createNewCharacter(userID);
      this.setCurrentCharacterData(character);
    },

    async deleteCharacter({
      userID,
      characterUUID,
    }: {
      userID: string;
      characterUUID: string;
    }): Promise<void> {
      await api.deleteCharacter({ userID, characterUUID });
    },

    async getAllCharacters(userID: string): Promise<void> {
      const res = await api.getAllCharacters(userID);
      res.sort((a, b) => a.ordinal - b.ordinal);
      this.setAllCharacters(res);
    },

    async getCharacter({
      userID,
      characterUUID,
    }: {
      userID: string;
      characterUUID: string;
    }): Promise<void> {
      const res = await api.getCharacter({ userID, characterUUID });
      this.setCurrentCharacterData(res);
    },

    async reorderCharacters(): Promise<void> {
      let ordinalCount = 1;
      this._allCharacters.forEach((character) => {
        character.ordinal = ordinalCount;
        ordinalCount++;
      });

      const abbreviatedCharacters: AbbreviatedCharacter[] = this._allCharacters.map(
        (character) => ({
          userID: character.userID,
          characterUUID: character.characterUUID,
          ordinal: character.ordinal,
        }),
      );

      await api.reorderCharacters(abbreviatedCharacters);
    },

    async saveCharacter(character: Character): Promise<void> {
      await api.saveCharacter(character);
    },

    setAllCharacters(payload: BasicCharacter[]): void {
      this._allCharacters = payload;
    },

    setCurrentCharacterData(payload: Character): void {
      this._currentCharacter = payload;
    },
  },
});
