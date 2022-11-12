import { defineStore } from 'pinia';

import type { Spell, Spells, SpellLevels, SpellSlots } from '@/global-types';

export const useSpellsStore = defineStore('spells', {
  state: () => {
    return {
      learnedSpells: {
        cantrips: [],
        level1: [],
        level2: [],
        level3: [],
        level4: [],
        level5: [],
        level6: [],
        level7: [],
        level8: [],
        level9: [],
      } as Spells,
      spellSlots: {
        level1: {
          used: 0,
          total: 0,
        },
        level2: {
          used: 0,
          total: 0,
        },
        level3: {
          used: 0,
          total: 0,
        },
        level4: {
          used: 0,
          total: 0,
        },
        level5: {
          used: 0,
          total: 0,
        },
        level6: {
          used: 0,
          total: 0,
        },
        level7: {
          used: 0,
          total: 0,
        },
        level8: {
          used: 0,
          total: 0,
        },
        level9: {
          used: 0,
          total: 0,
        },
      } as SpellSlots,
    };
  },

  getters: {
    learnedSpellsGetter: (state): Spells => state.learnedSpells,
    spellSlotsGetter: (state): SpellSlots => state.spellSlots,
  },

  actions: {
    forgetSpell(args: { level: SpellLevels; payload: Spell }): void {
      this.learnedSpells[args.level].splice(
        this.learnedSpells[args.level].indexOf(args.payload),
        1,
      );
    },
    learnSpell(args: { level: SpellLevels; payload: Spell }): void {
      this.learnedSpells[args.level].push(args.payload);
    },
  },
});
