export interface AbbreviatedSpell {
  id: string;
  name: string;
  damage?: boolean;
  healing?: boolean;
}

export type AlertType = 'error' | 'success' | 'warning' | 'info';

export interface Armor {
  id: string;
  name: string;
  armorClass: number;
  armorClassWithDex: boolean;
  armorType: string;
  cost: string;
  donTime: string;
  doffTime: string;
  stealthDisadvantage: boolean;
  weight: string;
  dexMax?: number;
  itemType?: 'armor';
  requiredStrength?: number;
}

export type ArmorTypeID =
  | 'light_armor'
  | 'medium_armor'
  | 'heavy_armor'
  | 'shields'
  | 'nonmetal_light_armor'
  | 'nonmetal_medium_armor'
  | 'nonmetal_shields';

export interface Bonus {
  choices: string[];
  amount: number;
  selected: string[];
}

export interface BonusDragonDamageType {
  choices: DragonWithDamageType[];
  amount: number;
  selected: DragonWithDamageType[];
}

export interface BonusSpell {
  choices: Spell[];
  amount: number;
  selected: Spell[];
}

export interface CharacterClass {
  id: string;
  name: string;
  icon: string;
  description: Description;
  descriptionList?: DescriptionList;
  descriptionAfter?: Description;
  classFeatures: {
    hitDice: Description;
    hitPointsAtFirstLevel: Description;
    hitPointsAtHigherLevels: Description;
    savingThrows: SkillName[];
    armor?: ArmorTypeID[];
    equipment?: EquipmentItem[];
    languages?: LanguageID[];
    tools?: string[];
    spellAttackModifier?: string;
    spellcastingAbility?: string;
    spellSaveDC?: string;
    weapons?: string[];
    availableSpells?: {
      cantrips: string[];
      level1Spells: string[];
      level2Spells: string[];
      level3Spells: string[];
      level4Spells: string[];
      level5Spells: string[];
      level6Spells: string[];
      level7Spells: string[];
      level8Spells: string[];
      level9Spells: string[];
    };
    levels: {
      [key: string]: {
        proficiencyBonus: number;
        bonuses?: {
          cantrips?: Bonus;
          doubleProficiencies?: Bonus;
          level1Spells?: Bonus;
          level2Spells?: Bonus;
          level3Spells?: Bonus;
          level4Spells?: Bonus;
          level5Spells?: Bonus;
          level6Spells?: Bonus;
          level7Spells?: Bonus;
          level8Spells?: Bonus;
          level9Spells?: Bonus;
          proficiencies?: Bonus;
          spells?: Bonus;
        };
        features?: {
          name: string;
          abilityScore?: number;
          activationTime?: string;
          advantages?: string[];
          armorClass?: string | Description;
          bonus?: string;
          bonuses?: string[];
          damage?: string | Description;
          description?: Description;
          descriptionList?: DescriptionList;
          descriptionAfter?: Description;
          disadvantages?: string[];
          duration?: string | Description;
          immunities?: string[];
          kiPointsNeeded?: number | Description;
          penalties?: string[];
          range?: string | Description;
          resistances?: string[];
          sorceryPointsNeeded?: number;
          uses?: string | Description;
        }[];
        inheritedSpells?: {
          [key: string]: string[] | { [key: string]: string[] };
        };
        invocationsKnown?: number;
        kiPoints?: number;
        rages?: number | string;
        rageDamage?: number;
        sorceryPoints?: number;
        spellSlots?: {
          level1?: number;
          level2?: number;
          level3?: number;
          level4?: number;
          level5?: number;
          level6?: number;
          level7?: number;
          level8?: number;
          level9?: number;
        };
      };
    };
  };
  bonuses: {
    cantrips?: BonusSpell;
    dragonAncestors?: BonusDragonDamageType;
    enemyLanguages?: Bonus;
    equipment?: {
      choicesGroup: {
        choices: EquipmentItem[][];
        amount: number;
        selected: EquipmentItem[];
      }[];
    };
    expertises?: Bonus;
    favoredEnemies?: Bonus;
    favoredTerrains?: Bonus;
    fightingStyles?: Bonus;
    lands?: Bonus;
    level1Spells?: BonusSpell;
    proficiencies?: Bonus;
    skills?: Bonus;
    tools?: Bonus;
  };
}

export interface CharacterRace {
  id: string;
  name: string;
  icon: string;
  description: Description;
  racialTraits: {
    size: string;
    speed: string;
    advantages?: string[];
    disadvantages?: string[];
    general?: { title: string; value: string; description?: boolean }[];
    languages?: LanguageID[];
    levels?: {
      '1st'?: { spells: string[] };
      '2nd'?: { spells: string[] };
      '3rd'?: { spells: string[] };
      '4th'?: { spells: string[] };
      '5th'?: { spells: string[] };
      '6th'?: { spells: string[] };
      '7th'?: { spells: string[] };
      '8th'?: { spells: string[] };
      '9th'?: { spells: string[] };
    };
    proficiencies?: string[];
    spells?: string[];
    stats?: Skills;
    resistances?: string[];
  };
  bonuses?: {
    artisanTools?: Bonus;
    gamingSets?: Bonus;
    general?: {
      label: string;
      choices: {
        title: string;
        values: string[];
      }[];
      amount: number;
      selected: {
        title: string;
        values: string[];
      }[];
    };
    languages?: Bonus;
    proficiencies?: Bonus;
    skills?: Bonus;
    stats?: Bonus;
  };
}

export type Color =
  | 'jasper'
  | 'ruby'
  | 'amber'
  | 'carnelian'
  | 'dissonantDiamond'
  | 'agate'
  | 'citrineAmethyst'
  | 'emerald'
  | 'opal'
  | 'blueTopaz'
  | 'lapisLazuli'
  | 'sapphire'
  | 'moonstone'
  | 'amethyst'
  | 'alexandrite'
  | 'roseQuartz'
  | 'tourmaline'
  | 'tigersEye'
  | 'bronzite'
  | 'cacholong'
  | 'cabochon'
  | 'onyx'
  | 'obsidian';

export interface Description {
  [key: string]: string;
}

export interface DescriptionList {
  [key: string]: string | { bold: string; values: { [key: string]: string } };
}

export interface DragonWithDamageType {
  dragon: string;
  damageType: string;
}

export type EquipmentItem = string | Weapon | Armor | MusicalInstrumentID | Pack;

export interface FavoredEnemy extends IDAndName {
  languageIDs: LanguageID[];
}

export interface GeneralTrait {
  trait: string;
  value?: string;
}

export interface IDAndName {
  id: string;
  name: string;
}

export interface Language {
  id: string;
  name: string;
  script: string;
  speakers: string[];
  type: string;
}

export type LanguageID =
  | 'abyssal'
  | 'celestial'
  | 'common'
  | 'deep_speech'
  | 'draconic'
  | 'druidic'
  | 'dwarvish'
  | 'elvish'
  | 'giant'
  | 'gnomish'
  | 'goblin'
  | 'halfling'
  | 'infernal'
  | 'orc'
  | 'primordial'
  | 'sylvan'
  | 'thieves_cant'
  | 'undercommon';

export type MusicalInstrumentID =
  | 'bagpipes'
  | 'drum'
  | 'dulcimer'
  | 'flute'
  | 'lute'
  | 'lyre'
  | 'horn'
  | 'pan_flute'
  | 'shawm'
  | 'viol';

export interface Pack extends IDAndName {
  items: string[];
}

export interface SimpleCharacterData {
  uuid: string;
  name: string;
  color: string;
  class: string;
  race: string;
  icon: string;
}

export interface Size {
  id:
    | 'fine'
    | 'diminutive'
    | 'tiny'
    | 'small'
    | 'medium'
    | 'large'
    | 'huge'
    | 'gargantuan'
    | 'colossal';
  name: string;
  maxHeight: string;
  maxWeight: string;
  space: string;
}

export interface Skills {
  charisma?: number;
  constitution?: number;
  dexterity?: number;
  intelligence?: number;
  strength?: number;
  wisdom?: number;
}

export type SkillName =
  | 'charisma'
  | 'constitution'
  | 'dexterity'
  | 'intelligence'
  | 'strength'
  | 'wisdom';

export interface Spell {
  id: string;
  name: string;
  school: string;
  components: string[];
  castingTime: string | Description;
  range: string | Description;
  level: SpellLevel;
  duration: string | Description;
  description: Description;
  descriptionList?: string[] | DescriptionList;
  descriptionAfter?: Description;
  descriptionTableHeaders?: Description;
  descriptionTableValues?: Description;
  damage?: string | Description;
  healing?: string | Description;
  ritual?: boolean;
}

export interface Spells {
  cantrip: Spell[];
  level1: Spell[];
  level2: Spell[];
  level3: Spell[];
  level4: Spell[];
  level5: Spell[];
  level6: Spell[];
  level7: Spell[];
  level8: Spell[];
  level9: Spell[];
}

export type SpellLevel =
  | 'cantrip'
  | 'level1'
  | 'level2'
  | 'level3'
  | 'level4'
  | 'level5'
  | 'level6'
  | 'level7'
  | 'level8'
  | 'level9';

export interface SpellSlot {
  used: number;
  total: number;
}

export interface SpellSlots {
  level1: SpellSlot;
  level2: SpellSlot;
  level3: SpellSlot;
  level4: SpellSlot;
  level5: SpellSlot;
  level6: SpellSlot;
  level7: SpellSlot;
  level8: SpellSlot;
  level9: SpellSlot;
}

export interface Tab {
  tabName: string;
  tabIndex: number;
}

export interface UserData {
  username: string;
  email: string;
  token: string;
}

export interface Value {
  value: string;
}

export interface Weapon {
  id: string;
  name: string;
  damage: string | number;
  damageType: string;
  weaponType: string;
  weight: string;
  cost: string;
  properties: string[];
  itemType?: string;
  range?: string;
}
