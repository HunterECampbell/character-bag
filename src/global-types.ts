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
  damage?: string | { description: string };
  healing?: string | { description: string };
  components?: string[];
  ritual?: string;
  castingTime?: string | { description: string[] };
  range?: string | { description: string };
  duration?: string | { description: string };
  description?: string;
  descriptionList?: string[];
  descriptionAfter?: string;
  descriptionTableHeaders?: string[];
  descriptionTableValues?: string[];
};

export type UserData = { username?: string; email?: string; token?: string };
