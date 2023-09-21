import type { Spellbook } from '@/types';

export const mockSpellbook: Spellbook = {
  userID: '1',
  spellbook: [
    {
      characterUUIDs: ['1'],
      spellUUID: '733cb5df-76a2-4e38-bfca-1e3f0a81e38d',
      spellName: 'Chill Touch',
      spellLevel: 0,
      castingTime: '1 action',
      rangeArea: '120 feet',
      components: ['V', 'S'],
      duration: '1 round',
      school: 'Necromancy',
      savingThrow: 'Constitution',
      damageDie: '1d8',
      damageType: 'necrotic',
      description:
        "You create a ghostly, skeletal hand in the space of a creature within range. Make a ranged spell attack against the creature to assail it with the chill of the grave. On a hit, the target takes 1d8 necrotic damage, and it can't regain hit points until the start of your next turn.",
      atHigherLevels:
        "This spell's damage increases by 1d8 when you reach 5th level (2d8), 11th level (3d8), and 17th level (4d8).",
    },
    {
      characterUUIDs: ['1', '2', '3'],
      spellUUID: '68cc1ee5-b53c-4f4e-aa33-f8a553377dba',
      spellName: 'Acid Splash',
      spellLevel: 0,
      castingTime: '1 action',
      rangeArea: '60 feet',
      components: ['V', 'S'],
      duration: 'Instantaneous',
      school: 'Conjuration',
      savingThrow: 'Dexterity',
      damageDie: '1d6',
      damageType: 'acid',
      description:
        'You hurl a bubble of acid. Choose one creature within range, or choose two creatures within range that are within 5 feet of each other. A target must succeed on a Dexterity saving throw or take 1d6 acid damage.',
      atHigherLevels:
        "This spell's damage increases by 1d6 when you reach 5th level (2d6), 11th level (3d6), and 17th level (4d6).",
    },
    {
      characterUUIDs: ['1'],
      spellUUID: '7a4300f3-844b-45f7-993f-b47e60ed8f3f',
      spellName: 'Alarm',
      spellLevel: 1,
      castingTime: '1 minute',
      rangeArea: '30 feet',
      components: ['V', 'S', 'M (a tiny bell and a piece of fine silver wire)'],
      duration: '8 hours',
      school: 'Abjuration',
      description:
        "You set an alarm against unwanted intrusion. Choose a door, a window, or an area within range that is no larger than a 20-foot cube. Until the spell ends, an alarm alerts you whenever a Tiny or larger creature touches or enters the warded area. When you cast the spell, you can designate creatures that won't set off the alarm.",
    },
    {
      characterUUIDs: ['2', '3'],
      spellUUID: '798f7f78-0052-4994-a5fd-540ceb7f5fa0',
      spellName: 'Black Hole Bomb',
      spellLevel: 6,
      castingTime: '1 action',
      rangeArea: '150 feet',
      components: ['V', 'S', 'M (a vial of void essence)'],
      duration: 'Instantaneous',
      school: 'Evocation',
      savingThrow: 'Dexterity',
      damageDie: '12d10',
      damageType: 'force',
      description:
        'You create a miniature black hole at a point you can see within range. Each creature within a 30-foot radius sphere centered on that point must make a Dexterity saving throw. On a failed save, a creature takes 12d10 force damage and is pulled 20 feet toward the center of the black hole. On a successful save, the creature takes half damage and is not pulled.',
      atHigherLevels:
        'When you cast this spell using a spell slot of 7th level or higher, the damage increases by 1d10 for each slot level above 6th.',
    },
  ],
};
