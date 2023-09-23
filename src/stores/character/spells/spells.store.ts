import { defineStore } from 'pinia';

import * as api from './spells.api';

import { useCharacterStore } from '../character.store';
import type { Spell, Spellbook, SpellSlotsTotal, SpellSlotsUsed } from '@/types';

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
    allCantrips: (state: SpellStoreState): Spell[] => {
      return state._spellbook.spellbook
        .filter((spell: Spell) => spell.spellLevel === 0)
        .sort((a: Spell, b: Spell) => {
          const aName = a.spellName.toUpperCase();
          const bName = b.spellName.toUpperCase();
          if (aName < bName) return -1;
          if (aName > bName) return 1;
          return 0;
        });
    },
    allLevel1Spells: (state: SpellStoreState): Spell[] => {
      return state._spellbook.spellbook
        .filter((spell: Spell) => spell.spellLevel === 1)
        .sort((a: Spell, b: Spell) => {
          const aName = a.spellName.toUpperCase();
          const bName = b.spellName.toUpperCase();
          if (aName < bName) return -1;
          if (aName > bName) return 1;
          return 0;
        });
    },
    allLevel2Spells: (state: SpellStoreState): Spell[] => {
      return state._spellbook.spellbook
        .filter((spell: Spell) => spell.spellLevel === 2)
        .sort((a: Spell, b: Spell) => {
          const aName = a.spellName.toUpperCase();
          const bName = b.spellName.toUpperCase();
          if (aName < bName) return -1;
          if (aName > bName) return 1;
          return 0;
        });
    },
    allLevel3Spells: (state: SpellStoreState): Spell[] => {
      return state._spellbook.spellbook
        .filter((spell: Spell) => spell.spellLevel === 3)
        .sort((a: Spell, b: Spell) => {
          const aName = a.spellName.toUpperCase();
          const bName = b.spellName.toUpperCase();
          if (aName < bName) return -1;
          if (aName > bName) return 1;
          return 0;
        });
    },
    allLevel4Spells: (state: SpellStoreState): Spell[] => {
      return state._spellbook.spellbook
        .filter((spell: Spell) => spell.spellLevel === 4)
        .sort((a: Spell, b: Spell) => {
          const aName = a.spellName.toUpperCase();
          const bName = b.spellName.toUpperCase();
          if (aName < bName) return -1;
          if (aName > bName) return 1;
          return 0;
        });
    },
    allLevel5Spells: (state: SpellStoreState): Spell[] => {
      return state._spellbook.spellbook
        .filter((spell: Spell) => spell.spellLevel === 5)
        .sort((a: Spell, b: Spell) => {
          const aName = a.spellName.toUpperCase();
          const bName = b.spellName.toUpperCase();
          if (aName < bName) return -1;
          if (aName > bName) return 1;
          return 0;
        });
    },
    allLevel6Spells: (state: SpellStoreState): Spell[] => {
      return state._spellbook.spellbook
        .filter((spell: Spell) => spell.spellLevel === 6)
        .sort((a: Spell, b: Spell) => {
          const aName = a.spellName.toUpperCase();
          const bName = b.spellName.toUpperCase();
          if (aName < bName) return -1;
          if (aName > bName) return 1;
          return 0;
        });
    },
    allLevel7Spells: (state: SpellStoreState): Spell[] => {
      return state._spellbook.spellbook
        .filter((spell: Spell) => spell.spellLevel === 7)
        .sort((a: Spell, b: Spell) => {
          const aName = a.spellName.toUpperCase();
          const bName = b.spellName.toUpperCase();
          if (aName < bName) return -1;
          if (aName > bName) return 1;
          return 0;
        });
    },
    allLevel8Spells: (state: SpellStoreState): Spell[] => {
      return state._spellbook.spellbook
        .filter((spell: Spell) => spell.spellLevel === 8)
        .sort((a: Spell, b: Spell) => {
          const aName = a.spellName.toUpperCase();
          const bName = b.spellName.toUpperCase();
          if (aName < bName) return -1;
          if (aName > bName) return 1;
          return 0;
        });
    },
    allLevel9Spells: (state: SpellStoreState): Spell[] => {
      return state._spellbook.spellbook
        .filter((spell: Spell) => spell.spellLevel === 9)
        .sort((a: Spell, b: Spell) => {
          const aName = a.spellName.toUpperCase();
          const bName = b.spellName.toUpperCase();
          if (aName < bName) return -1;
          if (aName > bName) return 1;
          return 0;
        });
    },
    currentCantrips: (state: SpellStoreState): Spell[] => {
      const characterStore = useCharacterStore();
      return state._spellbook.spellbook
        .filter(
          (spell: Spell) =>
            spell.characterUUIDs.includes(characterStore._currentCharacter.characterUUID) &&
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
    currentLevel1Spells: (state: SpellStoreState): Spell[] => {
      const characterStore = useCharacterStore();
      return state._spellbook.spellbook
        .filter(
          (spell: Spell) =>
            spell.characterUUIDs.includes(characterStore._currentCharacter.characterUUID) &&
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
    currentLevel2Spells: (state: SpellStoreState): Spell[] => {
      const characterStore = useCharacterStore();
      return state._spellbook.spellbook
        .filter(
          (spell: Spell) =>
            spell.characterUUIDs.includes(characterStore._currentCharacter.characterUUID) &&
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
    currentLevel3Spells: (state: SpellStoreState): Spell[] => {
      const characterStore = useCharacterStore();
      return state._spellbook.spellbook
        .filter(
          (spell: Spell) =>
            spell.characterUUIDs.includes(characterStore._currentCharacter.characterUUID) &&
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
    currentLevel4Spells: (state: SpellStoreState): Spell[] => {
      const characterStore = useCharacterStore();
      return state._spellbook.spellbook
        .filter(
          (spell: Spell) =>
            spell.characterUUIDs.includes(characterStore._currentCharacter.characterUUID) &&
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
    currentLevel5Spells: (state: SpellStoreState): Spell[] => {
      const characterStore = useCharacterStore();
      return state._spellbook.spellbook
        .filter(
          (spell: Spell) =>
            spell.characterUUIDs.includes(characterStore._currentCharacter.characterUUID) &&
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
    currentLevel6Spells: (state: SpellStoreState): Spell[] => {
      const characterStore = useCharacterStore();
      return state._spellbook.spellbook
        .filter(
          (spell: Spell) =>
            spell.characterUUIDs.includes(characterStore._currentCharacter.characterUUID) &&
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
    currentLevel7Spells: (state: SpellStoreState): Spell[] => {
      const characterStore = useCharacterStore();
      return state._spellbook.spellbook
        .filter(
          (spell: Spell) =>
            spell.characterUUIDs.includes(characterStore._currentCharacter.characterUUID) &&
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
    currentLevel8Spells: (state: SpellStoreState): Spell[] => {
      const characterStore = useCharacterStore();
      return state._spellbook.spellbook
        .filter(
          (spell: Spell) =>
            spell.characterUUIDs.includes(characterStore._currentCharacter.characterUUID) &&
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
    currentLevel9Spells: (state: SpellStoreState): Spell[] => {
      const characterStore = useCharacterStore();
      return state._spellbook.spellbook
        .filter(
          (spell: Spell) =>
            spell.characterUUIDs.includes(characterStore._currentCharacter.characterUUID) &&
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
    spellSlotsTotal: (): SpellSlotsTotal => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.spellSlotsTotal;
    },
    spellSlotsUsed: (): SpellSlotsUsed => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.spellSlotsUsed;
    },
  },

  actions: {
    addSpell(spell: Spell): void {
      const spellExists = this._spellbook.spellbook.find(
        (spellBeingLookedAt: Spell) => spellBeingLookedAt.spellUUID === spell.spellUUID,
      );

      if (spellExists) return;

      this._spellbook.spellbook.push(spell);
    },
    async createSpellbook(): Promise<void> {
      const characterStore = useCharacterStore();
      this._spellbook = await api.createSpellbook(characterStore._currentCharacter.userID);
    },
    async getSpellbook(): Promise<void> {
      const characterStore = useCharacterStore();
      this._spellbook = await api.getSpellbook(characterStore._currentCharacter.userID);
    },
    learnSpell({ spellUUID, characterUUID }: { spellUUID: string; characterUUID: string }): void {
      const selectedSpellIndex = this._spellbook.spellbook.findIndex(
        (spell: Spell) => spell.spellUUID === spellUUID,
      );

      if (selectedSpellIndex === -1) return;
      if (this._spellbook.spellbook[selectedSpellIndex].characterUUIDs.includes(characterUUID))
        return;

      this._spellbook.spellbook[selectedSpellIndex].characterUUIDs.push(characterUUID);
    },
    resetUsedSpellSlots(): void {
      const characterStore = useCharacterStore();
      for (
        let i = 1;
        i < Object.keys(characterStore._currentCharacter.spellSlotsUsed).length + 1;
        i++
      ) {
        characterStore._currentCharacter.spellSlotsUsed[i as keyof SpellSlotsUsed].fill(0);
      }
    },
    async saveSpellbook(): Promise<void> {
      await api.saveSpellbook(this._spellbook);
    },
    setSpellComponents(value: string): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.spellComponents = value;
    },
    setSpellSlotsTotal(spellSlots: SpellSlotsTotal): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.spellSlotsTotal = spellSlots;
    },
    setSpellSlotsUsed(spellSlots: SpellSlotsUsed): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.spellSlotsUsed = spellSlots;
    },
    unlearnSpell({ spellUUID, characterUUID }: { spellUUID: string; characterUUID: string }): void {
      const selectedSpellIndex = this._spellbook.spellbook.findIndex(
        (spell: Spell) => spell.spellUUID === spellUUID,
      );

      if (selectedSpellIndex === -1) return;

      const selectedSpellsCharacterIndex = this._spellbook.spellbook[
        selectedSpellIndex
      ].characterUUIDs.findIndex((uuid: string) => uuid === characterUUID);

      if (selectedSpellsCharacterIndex === -1) return;

      this._spellbook.spellbook[selectedSpellIndex].characterUUIDs.splice(
        selectedSpellsCharacterIndex,
        1,
      );
    },
    updateSpell(spell: Spell): void {
      const selectedSpellIndex = this._spellbook.spellbook.findIndex(
        (spellBeingLookedAt: Spell) => spellBeingLookedAt.spellUUID === spell.spellUUID,
      );

      if (selectedSpellIndex === -1) return;

      this._spellbook.spellbook[selectedSpellIndex] = spell;
    },
  },
});
