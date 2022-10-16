export type AlertType = 'error' | 'success' | 'warning' | 'info' | undefined;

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

export type SimpleCharacterData = {
  uuid: string;
  name: string;
  color: string;
  class: string;
  race: string;
  icon: string;
};

export type Skills = {
  charisma: number;
  constitution: number;
  dexterity: number;
  intelligence: number;
  strength: number;
  wisdom: number;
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

export type UserData = { username?: string; email?: string; token?: string };
