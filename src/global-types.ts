export type AbbreviatedSpell = {
  id: string;
  name: string;
  damage?: boolean;
  healing?: boolean;
};

export type AlertType = 'error' | 'success' | 'warning' | 'info';

export type Armor = {
  id: string;
  name: string;
  armorType: string;
  armorClass: number;
  armorClassWithDex: boolean;
  stealthDisadvantage: boolean;
  weight: string;
  cost: string;
  donTime: string;
  doffTime: string;
  dexMax?: number;
  requiredStrength?: number;
  itemType?: string;
};

export type Bonus = {
  choices: string[];
  amount: number;
  selected: string[];
};

export type BonusDragonDamageType = {
  choices: DragonWithDamageType[];
  amount: number;
  selected: DragonWithDamageType[];
};

export type BonusSpell = {
  choices: Spell[];
  amount: number;
  selected: Spell[];
};

export type CharacterClass = {
  id?: string;
  name?: string;
  icon?: string;
  description?: string[];
  descriptionList?: string[];
  descriptionAfter?: string[];
  classFeatures?: {
    hitDice?: Description;
    hitPointsAtFirstLevel?: Description;
    hitPointsAtHigherLevels?: Description;
    savingThrows?: string[];
    languages?: string[];
    armor?: string[];
    weapons?: string[];
    tools?: string[];
    equipment?: (string | { pack: string })[];
    spellcastingAbility?: string;
    spellSaveDC?: string;
    spellAttackModifier?: string;
    availableSpells?: {
      cantrips?: string[];
      level1Spells?: string[];
      level2Spells?: string[];
      level3Spells?: string[];
      level4Spells?: string[];
      level5Spells?: string[];
      level6Spells?: string[];
      level7Spells?: string[];
      level8Spells?: string[];
      level9Spells?: string[];
    };
    levels?: Record<
      string,
      {
        proficiencyBonus?: number;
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
        rages?: number;
        rageDamage?: number;
        kiPoints?: number;
        sorceryPoints?: number;
        invocationsKnown?: number;
        features?: {
          name?: string;
          abilityScore?: number;
          activationTime?: string;
          kiPointsNeeded?: number | Description;
          sorceryPointsNeeded?: number;
          damage: string | Description;
          advantages?: string[];
          disadvantages?: string[];
          resistances?: string[];
          immunities?: string[];
          range?: string | Description;
          uses?: string | Description;
          duration?: string | Description;
          armorClass?: string | Description;
          penalties?: string[];
          description?: string[];
          descriptionList?: string[];
          descriptionAfter?: string[];
          bonuses?: string[];
        }[];
      }
    >;
  };
  bonuses?: {
    equipment?: {
      choices?: {
        choices: EquipmentItem[];
        amount: number;
        selected: EquipmentItem[];
      }[];
    };
    cantrips?: BonusSpell;
    dragonAncestors?: BonusDragonDamageType;
    enemyLanguages?: Bonus;
    expertises?: Bonus;
    favoredEnemies?: Bonus;
    favoredTerrains?: Bonus;
    fightingStyles?: Bonus;
    lands?: Bonus;
    level1Spells?: BonusSpell;
    skills?: Bonus;
    tools?: Bonus;
  };
};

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

export type Description = { description: string };

export type DragonWithDamageType = { dragon: string; damageType: string };

export type EquipmentItem = string | Weapon | Armor | MusicalInstrumentID | { pack: string };

export type Language = {
  id: string;
  name: string;
  script: string;
  type: string;
  speakers: string[];
};

// TODO: Change to musical instrument object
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

export type Pack = { pack: string };

export type CharacterRace = {
  id?: string;
  name?: string;
  icon?: string;
  description?: string;
  racialTraits?: {
    stats?: Skills;
    size?: string;
    speed?: string;
    languages?: string[];
    proficiencies?: string[];
    advantages?: string[];
    disadvantages?: string[];
    resistances?: string[];
    spells?: string[];
    levels?: {
      '1st'?: { spells: AbbreviatedSpell[] };
      '2nd'?: { spells: AbbreviatedSpell[] };
      '3rd'?: { spells: AbbreviatedSpell[] };
      '4th'?: { spells: AbbreviatedSpell[] };
      '5th'?: { spells: AbbreviatedSpell[] };
      '6th'?: { spells: AbbreviatedSpell[] };
      '7th'?: { spells: AbbreviatedSpell[] };
      '8th'?: { spells: AbbreviatedSpell[] };
      '9th'?: { spells: AbbreviatedSpell[] };
    };
    general?: { title: string; value: string; description?: boolean }[];
  };
  bonuses?: {
    artisanTools?: Bonus;
    gamingSets?: Bonus;
    languages?: Bonus;
    proficiencies?: Bonus;
    skills?: Bonus;
    stats?: Bonus;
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
  };
};

export type SimpleCharacterData = {
  uuid: string;
  name: string;
  color: string;
  class: string;
  race: string;
  icon: string;
};

export type Skills = {
  charisma?: number;
  constitution?: number;
  dexterity?: number;
  intelligence?: number;
  strength?: number;
  wisdom?: number;
};

export type Spell = {
  id?: string;
  name?: string;
  school?: string;
  damage?: Description;
  healing?: Description;
  components?: string[];
  ritual?: string;
  castingTime?: Description;
  range?: Description;
  level?:
    | 'cantrip'
    | 'level1Spell'
    | 'level2Spell'
    | 'level3Spell'
    | 'level4Spell'
    | 'level5Spell'
    | 'level6Spell'
    | 'level7Spell'
    | 'level8Spell'
    | 'level9Spell';
  duration?: Description;
  description?: string[];
  descriptionList?: string[];
  descriptionAfter?: string[];
  descriptionTableHeaders?: string[];
  descriptionTableValues?: string[];
};

export type Spells = {
  cantrips: Spell[];
  level1: Spell[];
  level2: Spell[];
  level3: Spell[];
  level4: Spell[];
  level5: Spell[];
  level6: Spell[];
  level7: Spell[];
  level8: Spell[];
  level9: Spell[];
};

export type SpellLevels =
  | 'cantrips'
  | 'level1'
  | 'level2'
  | 'level3'
  | 'level4'
  | 'level5'
  | 'level6'
  | 'level7'
  | 'level8'
  | 'level9';

export type SpellSlot = { used: number; total: number };

export type SpellSlots = {
  level1: SpellSlot;
  level2: SpellSlot;
  level3: SpellSlot;
  level4: SpellSlot;
  level5: SpellSlot;
  level6: SpellSlot;
  level7: SpellSlot;
  level8: SpellSlot;
  level9: SpellSlot;
};

export type Tab = { nameValue: string; tabIndex: number };

export type UserData = { username: string; email: string; token: string };

export type Weapon = {
  id: string;
  name: string;
  damage: string | number;
  damageType: string;
  weaponType: string;
  weight?: string;
  cost?: string;
  range?: string;
  properties?: string[];
  itemType?: string;
};
