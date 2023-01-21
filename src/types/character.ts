export type BasicCharacter = Pick<Character, 'uuid' | 'name' | 'race' | 'characterClass'>;

export interface Character {
  uuid: string;
  name: string;
  race: string;
  characterClass: string;
}
