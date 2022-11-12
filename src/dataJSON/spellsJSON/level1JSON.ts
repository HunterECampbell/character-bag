import i18n from '@/i18n';

import type { Spell } from '@/global-types';

const level1: Spell[] = [
  {
    id: 'alarm',
    name: i18n.global.t('spells.level_1.alarm.name'),
    level: 'level1',
    school: i18n.global.t('spells.schools.abjuration'),
    ritual: true,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.alarm_1'),
      i18n.global.t('spells.components.alarm_2'),
    ],
    castingTime: i18n.global.t('durations.minute', 1),
    range: i18n.global.t('general_labels.square', 6),
    duration: i18n.global.t('durations.hour', 8),
    description: i18n.global.tm('spells.level_1.alarm.description'),
  },

  {
    id: 'animal-friendship',
    name: i18n.global.t('spells.level_1.animal_friendship.name'),
    level: 'level1',
    school: i18n.global.t('spells.schools.enchantment'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.animal_friendship'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 6),
    duration: i18n.global.t('durations.hour', 24),
    description: i18n.global.tm('spells.level_1.animal_friendship.description'),
  },

  {
    id: 'bane',
    name: i18n.global.t('spells.level_1.bane.name'),
    level: 'level1',
    school: i18n.global.t('spells.schools.enchantment'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.bane'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 6),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_1.bane.description'),
  },

  {
    id: 'bless',
    name: i18n.global.t('spells.level_1.bless.name'),
    level: 'level1',
    school: i18n.global.t('spells.schools.enchantment'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.bless'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 6),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_1.bless.description'),
  },

  {
    id: 'burning-hands',
    name: i18n.global.t('spells.level_1.burning_hands.name'),
    level: 'level1',
    school: i18n.global.t('spells.schools.evocation'),
    damage: `3d6 ${i18n.global.t('damage_types.fire')}`,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: `3 ${i18n.global.t('damage_types.cone')}`,
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_1.burning_hands.description'),
  },

  {
    id: 'charm-person',
    name: i18n.global.t('spells.level_1.charm_person.name'),
    level: 'level1',
    school: i18n.global.t('spells.schools.enchantment'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 6),
    duration: i18n.global.t('durations.hour', 1),
    description: i18n.global.tm('spells.level_1.charm_person.description'),
  },

  {
    id: 'chromatic-orb',
    name: i18n.global.t('spells.level_1.chromatic_orb.name'),
    level: 'level1',
    school: i18n.global.t('spells.schools.evocation'),
    damage: {
      description: `3d8 ${i18n.global.t('damage_types.acid')}, ${i18n.global.t(
        'damage_types.cold',
      )}, ${i18n.global.t('damage_types.fire')}, ${i18n.global.t(
        'damage_types.lightning',
      )}, ${i18n.global.t('damage_types.poison')}, ${i18n.global.t(
        'general_labels.or',
      )} ${i18n.global.t('damage_types.thunder')}`,
    },
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 18),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_1.chromatic_orb.description'),
  },

  {
    id: 'color-spray',
    name: i18n.global.t('spells.level_1.color_spray.name'),
    level: 'level1',
    school: i18n.global.t('spells.schools.illusion'),
    damage: `${i18n.global.t('durations.up_to')} 6d10`,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.color_spray'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: `3 ${i18n.global.t('damage_types.cone')}`,
    duration: i18n.global.t('durations.round', 1),
    description: i18n.global.tm('spells.level_1.color_spray.description'),
  },

  {
    id: 'command',
    name: i18n.global.t('spells.level_1.command.name'),
    level: 'level1',
    school: i18n.global.t('spells.schools.enchantment'),
    components: [i18n.global.t('spells.components.verbal')],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 12),
    duration: i18n.global.t('durations.round', 1),
    description: i18n.global.tm('spells.level_1.command.description'),
    descriptionList: i18n.global.tm('spells.level_1.command.description_list'),
    descriptionAfter: i18n.global.tm('spells.level_1.command.description_after'),
  },

  {
    id: 'comprehend-languages',
    name: i18n.global.t('spells.level_1.comprehend_languages.name'),
    level: 'level1',
    school: i18n.global.t('spells.schools.divination'),
    ritual: true,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.comprehend_languages'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.self'),
    duration: i18n.global.t('durations.hour', 1),
    description: i18n.global.tm('spells.level_1.comprehend_languages.description'),
  },

  {
    id: 'create-or-destroy-water',
    name: i18n.global.t('spells.level_1.create_or_destroy_water.name'),
    level: 'level1',
    school: i18n.global.t('spells.schools.transmutation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.create_water'),
      i18n.global.t('spells.components.destroy_water'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 6),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_1.create_or_destroy_water.description'),
    descriptionList: i18n.global.tm('spells.level_1.create_or_destroy_water.description_list'),
    descriptionAfter: i18n.global.tm('spells.level_1.create_or_destroy_water.description_after'),
  },

  {
    id: 'cure-wounds',
    name: i18n.global.t('spells.level_1.cure_wounds.name'),
    level: 'level1',
    school: i18n.global.t('spells.schools.evocation'),
    healing: {
      description: `1d8 + ${i18n.global.t('general_labels.spellcasting_ability_modifier')}`,
    },
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.touch'),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_1.cure_wounds.description'),
  },

  {
    id: 'detect-evil-and-good',
    name: i18n.global.t('spells.level_1.detect_evil_and_good.name'),
    level: 'level1',
    school: i18n.global.t('spells.schools.divination'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.self'),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        10,
      )}`,
    },
    description: i18n.global.tm('spells.level_1.detect_evil_and_good.description'),
  },

  {
    id: 'detect-magic',
    name: i18n.global.t('spells.level_1.detect_magic.name'),
    level: 'level1',
    school: i18n.global.t('spells.schools.divination'),
    ritual: true,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.self'),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        10,
      )}`,
    },
    description: i18n.global.tm('spells.level_1.detect_magic.description'),
  },

  {
    id: 'detect-poison-and-disease',
    name: i18n.global.t('spells.level_1.detect_poison_and_disease.name'),
    level: 'level1',
    school: i18n.global.t('spells.schools.divination'),
    ritual: true,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.detect_poison_and_disease'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.self'),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        10,
      )}`,
    },
    description: i18n.global.tm('spells.level_1.detect_poison_and_disease.description'),
  },

  {
    id: 'disguise-self',
    name: i18n.global.t('spells.level_1.disguise_self.name'),
    level: 'level1',
    school: i18n.global.t('spells.schools.illusion'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.self'),
    duration: {
      description: i18n.global.t('durations.hour', 1),
    },
    description: i18n.global.tm('spells.level_1.disguise_self.description'),
  },

  {
    id: 'divine-favor',
    name: i18n.global.t('spells.level_1.divine_favor.name'),
    level: 'level1',
    school: i18n.global.t('spells.schools.evocation'),
    damage: `1d4 ${i18n.global.t('damage_types.radiant')}`,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.bonus_action')}`,
    range: i18n.global.t('general_labels.self'),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_1.divine_favor.description'),
  },

  {
    id: 'entangle',
    name: i18n.global.t('spells.level_1.entangle.name'),
    level: 'level1',
    school: i18n.global.t('spells.schools.conjuration'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 18),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_1.entangle.description'),
  },

  {
    id: 'expeditious-retreat',
    name: i18n.global.t('spells.level_1.expeditious_retreat.name'),
    level: 'level1',
    school: i18n.global.t('spells.schools.transmutation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.bonus_action')}`,
    range: i18n.global.t('general_labels.self'),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        10,
      )}`,
    },
    description: i18n.global.tm('spells.level_1.expeditious_retreat.description'),
  },

  {
    id: 'faerie-fire',
    name: i18n.global.t('spells.level_1.faerie_fire.name'),
    level: 'level1',
    school: i18n.global.t('spells.schools.evocation'),
    components: [i18n.global.t('spells.components.verbal')],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 12),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_1.faerie_fire.description'),
  },

  {
    id: 'false-life',
    name: i18n.global.t('spells.level_1.false_life.name'),
    level: 'level1',
    school: i18n.global.t('spells.schools.necromancy'),
    healing: {
      description: `${i18n.global.t('general_labels.gain')} 1d4 + 4 ${i18n.global.t(
        'general_labels.temporary_hp',
      )}`,
    },
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.false_life'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.self'),
    duration: i18n.global.t('durations.hour', 1),
    description: i18n.global.tm('spells.level_1.false_life.description'),
  },

  {
    id: 'feather-fall',
    name: i18n.global.t('spells.level_1.feather_fall.name'),
    level: 'level1',
    school: i18n.global.t('spells.schools.transmutation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.feather_fall'),
    ],
    castingTime: {
      description: `1 ${i18n.global.t('general_labels.reaction')} - ${i18n.global.t(
        'spells.reactions.feather_fall',
      )}`,
    },
    range: i18n.global.t('general_labels.square', 12),
    duration: i18n.global.t('durations.minute', 1),
    description: i18n.global.tm('spells.level_1.feather_fall.description'),
  },

  {
    id: 'find-familiar',
    name: i18n.global.t('spells.level_1.find_familiar.name'),
    level: 'level1',
    school: i18n.global.t('spells.schools.conjuration'),
    ritual: true,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.find_familiar'),
    ],
    castingTime: i18n.global.t('durations.hour', 1),
    range: i18n.global.t('general_labels.square', 2),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_1.find_familiar.description'),
    descriptionList: i18n.global.tm('spells.level_1.find_familiar.description_list'),
  },

  {
    id: 'floating-disk',
    name: i18n.global.t('spells.level_1.floating_disk.name'),
    level: 'level1',
    school: i18n.global.t('spells.schools.conjuration'),
    ritual: true,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.floating_disk'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 6),
    duration: i18n.global.t('durations.hour', 1),
    description: i18n.global.tm('spells.level_1.floating_disk.description'),
  },

  {
    id: 'fog-cloud',
    name: i18n.global.t('spells.level_1.fog_cloud.name'),
    level: 'level1',
    school: i18n.global.t('spells.schools.conjuration'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 24),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.hour',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_1.fog_cloud.description'),
  },

  {
    id: 'goodberry',
    name: i18n.global.t('spells.level_1.goodberry.name'),
    level: 'level1',
    school: i18n.global.t('spells.schools.transmutation'),
    healing: `1 ${i18n.global.t('general_labels.hp')} ${i18n.global.t(
      'spells.general_descriptions.per_berry',
    )}`,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.goodberry'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.touch'),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_1.goodberry.description'),
  },

  {
    id: 'grease',
    name: i18n.global.t('spells.level_1.grease.name'),
    level: 'level1',
    school: i18n.global.t('spells.schools.conjuration'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.grease'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 12),
    duration: i18n.global.t('durations.minute', 1),
    description: i18n.global.tm('spells.level_1.grease.description'),
  },

  {
    id: 'guiding-bolt',
    name: i18n.global.t('spells.level_1.guiding_bolt.name'),
    level: 'level1',
    school: i18n.global.t('spells.schools.evocation'),
    damage: `4d6 ${i18n.global.t('damage_types.radiant')}`,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 24),
    duration: i18n.global.t('durations.round', 1),
    description: i18n.global.tm('spells.level_1.guiding_bolt.description'),
  },

  {
    id: 'healing-word',
    name: i18n.global.t('spells.level_1.healing_word.name'),
    level: 'level1',
    school: i18n.global.t('spells.schools.evocation'),
    healing: {
      description: `1d4 + ${i18n.global.t('general_labels.spellcasting_ability_modifier')}`,
    },
    components: [i18n.global.t('spells.components.verbal')],
    castingTime: `1 ${i18n.global.t('general_labels.bonus_action')}`,
    range: i18n.global.t('general_labels.square', 12),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_1.healing_word.description'),
  },

  {
    id: 'hellish-rebuke',
    name: i18n.global.t('spells.level_1.hellish_rebuke.name'),
    level: 'level1',
    school: i18n.global.t('spells.schools.evocation'),
    damage: `2d10 ${i18n.global.t('damage_types.fire')}`,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: {
      description: `1 ${i18n.global.t('general_labels.reaction')} - ${i18n.global.t(
        'spells.reactions.hellish_rebuke',
      )}`,
    },
    range: i18n.global.t('general_labels.square', 12),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_1.hellish_rebuke.description'),
  },

  {
    id: 'heroism',
    name: i18n.global.t('spells.level_1.heroism.name'),
    level: 'level1',
    school: i18n.global.t('spells.schools.enchantment'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.touch'),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_1.heroism.description'),
  },

  {
    id: 'hideous-laughter',
    name: i18n.global.t('spells.level_1.hideous_laughter.name'),
    level: 'level1',
    school: i18n.global.t('spells.schools.enchantment'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.hideous_laughter_1'),
      i18n.global.t('spells.components.hideous_laughter_2'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 6),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_1.hideous_laughter.description'),
  },

  {
    id: 'hunters-mark',
    name: i18n.global.t('spells.level_1.hunters_mark.name'),
    level: 'level1',
    school: i18n.global.t('spells.schools.divination'),
    damage: '+1d6',
    components: [i18n.global.t('spells.components.verbal')],
    castingTime: `1 ${i18n.global.t('general_labels.bonus_action')}`,
    range: i18n.global.t('general_labels.square', 18),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.hour',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_1.hunters_mark.description'),
  },

  {
    id: 'identify',
    name: i18n.global.t('spells.level_1.identify.name'),
    level: 'level1',
    school: i18n.global.t('spells.schools.divination'),
    ritual: true,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.identify_1'),
      i18n.global.t('spells.components.identify_2'),
    ],
    castingTime: i18n.global.t('durations.minute', 1),
    range: i18n.global.t('general_labels.touch'),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_1.identify.description'),
  },

  {
    id: 'illusory-script',
    name: i18n.global.t('spells.level_1.illusory_script.name'),
    level: 'level1',
    school: i18n.global.t('spells.schools.illusion'),
    ritual: true,
    components: [
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.illusory_script'),
    ],
    castingTime: i18n.global.t('durations.minute', 1),
    range: i18n.global.t('general_labels.touch'),
    duration: i18n.global.t('durations.day', 10),
    description: i18n.global.tm('spells.level_1.illusory_script.description'),
  },

  {
    id: 'inflict-wounds',
    name: i18n.global.t('spells.level_1.inflict_wounds.name'),
    level: 'level1',
    school: i18n.global.t('spells.schools.necromancy'),
    damage: `3d10 ${i18n.global.t('damage_types.necrotic')}`,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.touch'),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_1.inflict_wounds.description'),
  },

  {
    id: 'jump',
    name: i18n.global.t('spells.level_1.jump.name'),
    level: 'level1',
    school: i18n.global.t('spells.schools.transmutation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.jump'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.touch'),
    duration: i18n.global.t('durations.minute', 1),
    description: i18n.global.tm('spells.level_1.jump.description'),
  },

  {
    id: 'longstrider',
    name: i18n.global.t('spells.level_1.longstrider.name'),
    level: 'level1',
    school: i18n.global.t('spells.schools.transmutation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.longstrider'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.touch'),
    duration: i18n.global.t('durations.hour', 1),
    description: i18n.global.tm('spells.level_1.longstrider.description'),
  },

  {
    id: 'mage-armor',
    name: i18n.global.t('spells.level_1.mage_armor.name'),
    level: 'level1',
    school: i18n.global.t('spells.schools.abjuration'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.mage_armor'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.touch'),
    duration: i18n.global.t('durations.hour', 8),
    description: i18n.global.tm('spells.level_1.mage_armor.description'),
  },

  {
    id: 'magic-missile',
    name: i18n.global.t('spells.level_1.magic_missile.name'),
    level: 'level1',
    school: i18n.global.t('spells.schools.evocation'),
    damage: {
      description: `1d4 + 1 ${i18n.global.t('damage_types.force')} ${i18n.global.t(
        'spells.damage',
      )} ${i18n.global.t('spells.general_descriptions.per_dart')}`,
    },
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 24),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_1.magic_missile.description'),
  },

  {
    id: 'protection-from-evil-and-good',
    name: i18n.global.t('spells.level_1.protection_from_evil_and_good.name'),
    level: 'level1',
    school: i18n.global.t('spells.schools.abjuration'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.protection_from_evil_and_good'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.touch'),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        10,
      )}`,
    },
    description: i18n.global.tm('spells.level_1.protection_from_evil_and_good.description'),
  },

  {
    id: 'purify-food-and-drink',
    name: i18n.global.t('spells.level_1.purify_food_and_drink.name'),
    level: 'level1',
    school: i18n.global.t('spells.schools.transmutation'),
    ritual: true,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 2),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_1.purify_food_and_drink.description'),
  },

  {
    id: 'sanctuary',
    name: i18n.global.t('spells.level_1.sanctuary.name'),
    level: 'level1',
    school: i18n.global.t('spells.schools.abjuration'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.sanctuary'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.bonus_action')}`,
    range: i18n.global.t('general_labels.square', 6),
    duration: i18n.global.t('durations.minute', 1),
    description: i18n.global.tm('spells.level_1.sanctuary.description'),
  },

  {
    id: 'shield',
    name: i18n.global.t('spells.level_1.shield.name'),
    level: 'level1',
    school: i18n.global.t('spells.schools.abjuration'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: {
      description: `1 ${i18n.global.t('general_labels.reaction')} - ${i18n.global.t(
        'spells.reactions.shield',
      )}`,
    },
    range: i18n.global.t('general_labels.self'),
    duration: i18n.global.t('durations.round', 1),
    description: i18n.global.tm('spells.level_1.shield.description'),
  },

  {
    id: 'shield-of-faith',
    name: i18n.global.t('spells.level_1.shield_of_faith.name'),
    level: 'level1',
    school: i18n.global.t('spells.schools.abjuration'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.shield_of_faith'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.bonus_action')}`,
    range: i18n.global.t('general_labels.square', 12),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        10,
      )}`,
    },
    description: i18n.global.tm('spells.level_1.shield_of_faith.description'),
  },

  {
    id: 'silent-image',
    name: i18n.global.t('spells.level_1.silent_image.name'),
    level: 'level1',
    school: i18n.global.t('spells.schools.illusion'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.silent_image'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 12),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        10,
      )}`,
    },
    description: i18n.global.tm('spells.level_1.silent_image.description'),
  },

  {
    id: 'sleep',
    name: i18n.global.t('spells.level_1.sleep.name'),
    level: 'level1',
    school: i18n.global.t('spells.schools.enchantment'),
    damage: `${i18n.global.t('durations.up_to')} 5d8`,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.sleep'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 18),
    duration: i18n.global.t('durations.minute', 1),
    description: i18n.global.tm('spells.level_1.sleep.description'),
  },

  {
    id: 'speak-with-animals',
    name: i18n.global.t('spells.level_1.speak_with_animals.name'),
    level: 'level1',
    school: i18n.global.t('spells.schools.divination'),
    ritual: true,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.self'),
    duration: i18n.global.t('durations.minute', 10),
    description: i18n.global.tm('spells.level_1.speak_with_animals.description'),
  },

  {
    id: 'thunderwave',
    name: i18n.global.t('spells.level_1.thunderwave.name'),
    level: 'level1',
    school: i18n.global.t('spells.schools.evocation'),
    damage: `2d8 ${i18n.global.t('damage_types.thunder')}`,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: {
      description: `${i18n.global.t('general_labels.self')} (3 ${i18n.global.t(
        'damage_types.cube',
      )})`,
    },
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_1.thunderwave.description'),
  },

  {
    id: 'unseen-servant',
    name: i18n.global.t('spells.level_1.unseen_servant.name'),
    level: 'level1',
    school: i18n.global.t('spells.schools.conjuration'),
    ritual: true,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.unseen_servant_1'),
      i18n.global.t('spells.components.unseen_servant_2'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 12),
    duration: i18n.global.t('durations.hour', 1),
    description: i18n.global.tm('spells.level_1.unseen_servant.description'),
  },
];

export default level1;
