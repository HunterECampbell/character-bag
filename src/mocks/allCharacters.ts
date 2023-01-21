import type { BasicCharacter } from '@/types';
import { v4 as uuidv4 } from 'uuid';

export const allCharactersMock: BasicCharacter[] = [
  {
    uuid: uuidv4(),
    name: 'Ragnar',
    race: 'Aarakocra',
    characterClass: 'Barbarian',
  },
  {
    uuid: uuidv4(),
    name: 'Bilnuf',
    race: 'Orc',
    characterClass: 'Wizard',
  },
];
