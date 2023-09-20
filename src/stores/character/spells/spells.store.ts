import { defineStore } from 'pinia';
import { useCharacterStore } from '../character.store';
import type { Spellbook, SpellSlots } from '@/types';

export interface SpellStoreState {
  _spellbook: Spellbook;
}
export const initialState: SpellStoreState = {
  _spellbook: {
    userID: '',
    spellbook: [],
  },
};

export const useSpellsStore = defineStore('spells', {
  persist: {
    storage: sessionStorage,
  },

  state: (): SpellStoreState => initialState,

  getters: {
    spellbook: (state: SpellStoreState): Spellbook => state._spellbook,
    spellComponents: (): string => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.spellComponents;
    },
    spellSlotsTotal: (): SpellSlots => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.spellSlotsTotal;
    },
    spellSlotsUsed: (): SpellSlots => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.spellSlotsUsed;
    },
  },

  actions: {
    setSpellComponents(value: string): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.spellComponents = value;
    },
  },
});
