export interface Spell {
  spellUUID: string;
  spellName: string;
  spellLevel: SpellLevel;
  castingTime: string;
  rangeArea: string;
  components: string[];
  duration: string;
  school: string;
  description: string;
  atHigherLevels?: string;
  damageDie?: string;
  damageType?: string;
  healing?: string;
  savingThrow?: string;
}

export interface Spellbook {
  userID: string;
  spellbook: (Spell & { characterUUIDs: string[] })[];
}

export type SpellLevel = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

export type SpellSlots = Record<Exclude<SpellLevel, 0>, number>;
