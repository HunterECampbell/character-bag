import type { BasicCharacter, Character } from '@/types';

export const allCharactersMock: BasicCharacter[] = [
  {
    uuid: '2dfebc13-2cdc-441f-9298-ebd22bb6815b',
    name: 'Ragnar',
    race: 'Aarakocra',
    characterClass: 'Barbarian',
  },
  {
    uuid: '2189b771-9f32-4750-8b59-49a86f2cabbf',
    name: 'Bilnuf',
    race: 'Orc',
    characterClass: 'Wizard',
  },
];

export const characterMock = (uuid: string): Character => {
  let character: Character = {
    uuid: '',
    name: '',
    race: '',
    characterClass: '',
  };

  switch (uuid) {
    case allCharactersMock[0].uuid:
      character = {
        ...allCharactersMock[0],
      };
      break;
    case allCharactersMock[1].uuid:
      character = {
        ...allCharactersMock[1],
      };
      break;
    default:
      break;
  }

  return character;
};
