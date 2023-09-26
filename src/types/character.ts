import type { Component, ComputedRef } from 'vue';
import type { SpellSlotsTotal, SpellSlotsUsed } from './spells';

export interface AbilityScoreDisplayData {
  id: string;
  name: string;
  abbreviation: string;
  icon: Component;
  bonus: ComputedRef<number>;
}

export interface AbilityScores {
  charisma: number;
  constitution: number;
  dexterity: number;
  intelligence: number;
  strength: number;
  wisdom: number;
}

export type AbbreviatedCharacter = Pick<BasicCharacter, 'userID' | 'characterUUID' | 'ordinal'>;

export type Alignment =
  | 'lawfulGood'
  | 'lawfulNeutral'
  | 'lawfulEvil'
  | 'neutralGood'
  | 'neutral'
  | 'neutralEvil'
  | 'chaoticGood'
  | 'chaoticNeutral'
  | 'chaoticEvil';
export enum AlignmentOptions {
  LawfulGood = 'lawfulGood',
  LawfulNeutral = 'lawfulNeutral',
  LawfulEvil = 'lawfulEvil',
  NeutralGood = 'neutralGood',
  Neutral = 'neutral',
  NeutralEvil = 'neutralEvil',
  ChaoticGood = 'chaoticGood',
  ChaoticNeutral = 'chaoticNeutral',
  ChaoticEvil = 'chaoticEvil',
}

export interface AlignmentDisplayData {
  id:
    | 'lawfulGood'
    | 'lawfulNeutral'
    | 'lawfulEvil'
    | 'neutralGood'
    | 'neutral'
    | 'neutralEvil'
    | 'chaoticGood'
    | 'chaoticNeutral'
    | 'chaoticEvil';
  name: string;
  icon: Component;
}

export type BasicCharacter = Pick<
  Character,
  'userID' | 'characterUUID' | 'ordinal' | 'name' | 'race' | 'characterClass'
>;

export interface Character {
  userID: string;
  characterUUID: string;
  ordinal: number;
  name: string;
  race: string;
  characterClass: string;
  level: Level;
  currentXP: number;
  nextLevelXP: number;
  maxHP: number;
  temporaryHP: number;
  currentHP: number;
  remainingHitDice: number;
  deathSaves: {
    succeeded: DeathSave;
    failed: DeathSave;
  };
  armorClass: number;
  proficiencyBonus: ProficiencyBonus;
  initiative: number;
  speed: number;
  coins: Coins;
  equipment: string;
  spellComponents: string;
  spellSlotsTotal: SpellSlotsTotal;
  spellSlotsUsed: SpellSlotsUsed;
  abilityScores: AbilityScores;
  skills: Skills;
  racialTraits: string;
  classFeatures: string;
  proficiencies: string;
  inventory: string;
  languages: string;
  description: string;
  alignment: Alignment;
  background: string;
  notes: string;
}

export interface CoinDisplayData {
  id: CoinName;
  name: string;
  abbreviation: string;
  icon: Component;
  value: ComputedRef<number> | number;
}

export type CoinName = 'copper' | 'electrum' | 'gold' | 'platinum' | 'silver';
export enum CoinNameOptions {
  Copper = 'copper',
  Electrum = 'electrum',
  Gold = 'gold',
  Platinum = 'platinum',
  Silver = 'silver',
}

export interface Coins {
  copper: number;
  electrum: number;
  gold: number;
  platinum: number;
  silver: number;
}

export type DeathSave = [boolean, boolean, boolean];

export type Level =
  | 1
  | 2
  | 3
  | 4
  | 5
  | 6
  | 7
  | 8
  | 9
  | 10
  | 11
  | 12
  | 13
  | 14
  | 15
  | 16
  | 17
  | 18
  | 19
  | 20;

export type ProficiencyBonus = 2 | 3 | 4 | 5 | 6;

export type SaveIndex = 0 | 1 | 2;

export interface Skills {
  acrobatics: number;
  animalHandling: number;
  arcana: number;
  athletics: number;
  deception: number;
  history: number;
  insight: number;
  intimidation: number;
  investigation: number;
  medicine: number;
  nature: number;
  perception: number;
  performance: number;
  persuasion: number;
  religion: number;
  sleightOfHand: number;
  stealth: number;
  survival: number;
}

export interface SkillsDisplayData {
  id: string;
  name: string;
  abbreviation: string;
  bonus: ComputedRef<number>;
}
