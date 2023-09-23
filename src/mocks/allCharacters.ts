import { XPToLevel } from '@/consts';
import { AlignmentOptions, type BasicCharacter, type Character } from '@/types';

export const allCharactersMock: BasicCharacter[] = [
  {
    userID: '123',
    characterUUID: '2dfebc13-2cdc-441f-9298-ebd22bb6815b',
    ordinal: 1,
    name: 'Ragnar',
    race: 'Aarakocra',
    characterClass: 'Barbarian',
  },
  {
    userID: '123',
    characterUUID: '2189b771-9f32-4750-8b59-49a86f2cabbf',
    ordinal: 2,
    name: 'Bilnuf',
    race: 'Orc',
    characterClass: 'Wizard',
  },
];

export const characterMock = (characterUUID: string): Character => {
  let character: Character = emptyCharacterMock;

  switch (characterUUID) {
    case allCharactersMock[0].characterUUID:
      character = {
        ...emptyCharacterMock,
        ...allCharactersMock[0],
      };
      break;
    case allCharactersMock[1].characterUUID:
      character = {
        ...emptyCharacterMock,
        ...allCharactersMock[1],
      };
      break;
    default:
      break;
  }

  return character;
};

export const emptyCharacterMock: Character = {
  userID: '123',
  characterUUID: '',
  ordinal: 0,
  name: '',
  race: '',
  characterClass: '',
  level: 1,
  currentXP: 0,
  nextLevelXP: XPToLevel.Level2,
  maxHP: 0,
  temporaryHP: 0,
  currentHP: 0,
  remainingHitDice: 1,
  deathSaves: {
    succeeded: [false, false, false],
    failed: [false, false, false],
  },
  armorClass: 0,
  proficiencyBonus: 2,
  initiative: 0,
  speed: 0,
  coins: {
    copper: 0,
    electrum: 0,
    gold: 0,
    platinum: 0,
    silver: 0,
  },
  equipment: '',
  spellComponents: '',
  spellSlotsTotal: {
    1: 0,
    2: 0,
    3: 0,
    4: 0,
    5: 0,
    6: 0,
    7: 0,
    8: 0,
    9: 0,
  },
  spellSlotsUsed: {
    1: [],
    2: [],
    3: [],
    4: [],
    5: [],
    6: [],
    7: [],
    8: [],
    9: [],
  },
  abilityScores: {
    charisma: 10,
    constitution: 10,
    dexterity: 10,
    intelligence: 10,
    strength: 10,
    wisdom: 10,
  },
  skills: {
    acrobatics: 0,
    animalHandling: 0,
    arcana: 0,
    athletics: 0,
    deception: 0,
    history: 0,
    insight: 0,
    intimidation: 0,
    investigation: 0,
    medicine: 0,
    nature: 0,
    perception: 0,
    performance: 0,
    persuasion: 0,
    religion: 0,
    sleightOfHand: 0,
    stealth: 0,
    survival: 0,
  },
  racialTraits: '',
  classFeatures: '',
  proficiencies: '',
  inventory: '',
  languages: '',
  description: '',
  alignment: AlignmentOptions.Neutral,
  background: '',
  notes: '',
};
