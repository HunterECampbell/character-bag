import i18n from '@/i18n';

export type AbbreviatedSpell = {
  id: string;
  name: string;
  damage?: boolean;
  healing?: boolean;
};

export type AlertType = 'error' | 'success' | 'warning' | 'info' | undefined;

export type Bonus = {
  choices: string[];
  amount: number;
  selected: string[];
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
  | 'obsidian'
  | undefined;

export type Language = {
  id: string;
  name: string;
  script: string;
  type: string;
  speakers: string[];
};

export type Race =
  | {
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
        spells?: AbbreviatedSpell[];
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
    }
  | undefined;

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
  damage?: { description: string };
  healing?: { description: string };
  components?: string[];
  ritual?: string;
  castingTime?: { description: string };
  range?: { description: string };
  duration?: { description: string };
  description?: string[];
  descriptionList?: string[];
  descriptionAfter?: string[];
  descriptionTableHeaders?: string[];
  descriptionTableValues?: string[];
};

export type Tab = { nameValue: string; tabIndex: number };

export type UserData = { username?: string; email?: string; token?: string };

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
};
