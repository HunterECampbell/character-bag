import { defineStore } from 'pinia';
import { useCharacterStore } from '../character.store';
import type { Spell, Spellbook, SpellLevel, SpellSlots } from '@/types';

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
    cantrips: (state: SpellStoreState): Spell[] => {
      const characterStore = useCharacterStore();
      return state._spellbook.spellbook
        .filter(
          (spell: Spell) =>
            spell.characterUUIDs.includes(characterStore._currentCharacter.userID) &&
            spell.spellLevel === 0,
        )
        .sort((a: Spell, b: Spell) => {
          const aName = a.spellName.toUpperCase();
          const bName = b.spellName.toUpperCase();
          if (aName < bName) return -1;
          if (aName > bName) return 1;
          return 0;
        });
    },
    level1Spells: (state: SpellStoreState): Spell[] => {
      const characterStore = useCharacterStore();
      return state._spellbook.spellbook
        .filter(
          (spell: Spell) =>
            spell.characterUUIDs.includes(characterStore._currentCharacter.userID) &&
            spell.spellLevel === 1,
        )
        .sort((a: Spell, b: Spell) => {
          const aName = a.spellName.toUpperCase();
          const bName = b.spellName.toUpperCase();
          if (aName < bName) return -1;
          if (aName > bName) return 1;
          return 0;
        });
    },
    level2Spells: (state: SpellStoreState): Spell[] => {
      const characterStore = useCharacterStore();
      return state._spellbook.spellbook
        .filter(
          (spell: Spell) =>
            spell.characterUUIDs.includes(characterStore._currentCharacter.userID) &&
            spell.spellLevel === 2,
        )
        .sort((a: Spell, b: Spell) => {
          const aName = a.spellName.toUpperCase();
          const bName = b.spellName.toUpperCase();
          if (aName < bName) return -1;
          if (aName > bName) return 1;
          return 0;
        });
    },
    level3Spells: (state: SpellStoreState): Spell[] => {
      const characterStore = useCharacterStore();
      return state._spellbook.spellbook
        .filter(
          (spell: Spell) =>
            spell.characterUUIDs.includes(characterStore._currentCharacter.userID) &&
            spell.spellLevel === 3,
        )
        .sort((a: Spell, b: Spell) => {
          const aName = a.spellName.toUpperCase();
          const bName = b.spellName.toUpperCase();
          if (aName < bName) return -1;
          if (aName > bName) return 1;
          return 0;
        });
    },
    level4Spells: (state: SpellStoreState): Spell[] => {
      const characterStore = useCharacterStore();
      return state._spellbook.spellbook
        .filter(
          (spell: Spell) =>
            spell.characterUUIDs.includes(characterStore._currentCharacter.userID) &&
            spell.spellLevel === 4,
        )
        .sort((a: Spell, b: Spell) => {
          const aName = a.spellName.toUpperCase();
          const bName = b.spellName.toUpperCase();
          if (aName < bName) return -1;
          if (aName > bName) return 1;
          return 0;
        });
    },
    level5Spells: (state: SpellStoreState): Spell[] => {
      const characterStore = useCharacterStore();
      return state._spellbook.spellbook
        .filter(
          (spell: Spell) =>
            spell.characterUUIDs.includes(characterStore._currentCharacter.userID) &&
            spell.spellLevel === 5,
        )
        .sort((a: Spell, b: Spell) => {
          const aName = a.spellName.toUpperCase();
          const bName = b.spellName.toUpperCase();
          if (aName < bName) return -1;
          if (aName > bName) return 1;
          return 0;
        });
    },
    level6Spells: (state: SpellStoreState): Spell[] => {
      const characterStore = useCharacterStore();
      return state._spellbook.spellbook
        .filter(
          (spell: Spell) =>
            spell.characterUUIDs.includes(characterStore._currentCharacter.userID) &&
            spell.spellLevel === 6,
        )
        .sort((a: Spell, b: Spell) => {
          const aName = a.spellName.toUpperCase();
          const bName = b.spellName.toUpperCase();
          if (aName < bName) return -1;
          if (aName > bName) return 1;
          return 0;
        });
    },
    level7Spells: (state: SpellStoreState): Spell[] => {
      const characterStore = useCharacterStore();
      return state._spellbook.spellbook
        .filter(
          (spell: Spell) =>
            spell.characterUUIDs.includes(characterStore._currentCharacter.userID) &&
            spell.spellLevel === 7,
        )
        .sort((a: Spell, b: Spell) => {
          const aName = a.spellName.toUpperCase();
          const bName = b.spellName.toUpperCase();
          if (aName < bName) return -1;
          if (aName > bName) return 1;
          return 0;
        });
    },
    level8Spells: (state: SpellStoreState): Spell[] => {
      const characterStore = useCharacterStore();
      return state._spellbook.spellbook
        .filter(
          (spell: Spell) =>
            spell.characterUUIDs.includes(characterStore._currentCharacter.userID) &&
            spell.spellLevel === 8,
        )
        .sort((a: Spell, b: Spell) => {
          const aName = a.spellName.toUpperCase();
          const bName = b.spellName.toUpperCase();
          if (aName < bName) return -1;
          if (aName > bName) return 1;
          return 0;
        });
    },
    level9Spells: (state: SpellStoreState): Spell[] => {
      const characterStore = useCharacterStore();
      return state._spellbook.spellbook
        .filter(
          (spell: Spell) =>
            spell.characterUUIDs.includes(characterStore._currentCharacter.userID) &&
            spell.spellLevel === 9,
        )
        .sort((a: Spell, b: Spell) => {
          const aName = a.spellName.toUpperCase();
          const bName = b.spellName.toUpperCase();
          if (aName < bName) return -1;
          if (aName > bName) return 1;
          return 0;
        });
    },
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
