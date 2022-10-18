import { defineStore } from 'pinia';

import type { Spell } from '@/global-types';

export const useSpellsStore = defineStore('spells', {
  state: () => {
    return {
      learnedSpells: {
        cantrips: [] as Spell[],
        level1: [] as Spell[],
        level2: [] as Spell[],
        level3: [] as Spell[],
        level4: [] as Spell[],
        level5: [] as Spell[],
        level6: [] as Spell[],
        level7: [] as Spell[],
        level8: [] as Spell[],
        level9: [] as Spell[],
      },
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
      },
    };
  },

  getters: {
    learnedSpellsGetter: (state) => state.learnedSpells,
    spellSlotsGetter: (state) => state.spellSlots,
  },

  actions: {
    forgetSpell(args: { level: string; payload: Spell }) {
      type LearnedSpellsKey = keyof typeof this.learnedSpells;
      this.learnedSpells[args.level as LearnedSpellsKey].splice(
        this.learnedSpells[args.level as LearnedSpellsKey].indexOf(args.payload),
        1,
      );
    },
    learnSpell(args: { level: string; payload: Spell }) {
      type LearnedSpellsKey = keyof typeof this.learnedSpells;
      this.learnedSpells[args.level as LearnedSpellsKey].push(args.payload);
    },
  },
});
