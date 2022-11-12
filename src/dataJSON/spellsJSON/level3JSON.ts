import i18n from '@/i18n';

import type { Spell } from '@/global-types';

const level3: Spell[] = [
  {
    id: 'animate-dead',
    name: i18n.global.t('spells.level_3.animate_dead.name'),
    level: 'level3',
    school: i18n.global.t('spells.schools.necromancy'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.animate_dead_1'),
      i18n.global.t('spells.components.animate_dead_2'),
      i18n.global.t('spells.components.animate_dead_3'),
    ],
    castingTime: i18n.global.t('durations.minute', 1),
    range: i18n.global.t('general_labels.square', 2),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_3.animate_dead.description'),
  },

  {
    id: 'beacon-of-hope',
    name: i18n.global.t('spells.level_3.beacon_of_hope.name'),
    level: 'level3',
    school: i18n.global.t('spells.schools.abjuration'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 6),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_3.beacon_of_hope.description'),
  },

  {
    id: 'bestow-curse',
    name: i18n.global.t('spells.level_3.bestow_curse.name'),
    level: 'level3',
    school: i18n.global.t('spells.schools.necromancy'),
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
    description: i18n.global.tm('spells.level_3.bestow_curse.description'),
    descriptionList: i18n.global.tm('spells.level_3.bestow_curse.description_list'),
    descriptionAfter: i18n.global.tm('spells.level_3.bestow_curse.description_after'),
  },

  {
    id: 'blink',
    name: i18n.global.t('spells.level_3.blink.name'),
    level: 'level3',
    school: i18n.global.t('spells.schools.transmutation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.self'),
    duration: i18n.global.t('durations.minute', 1),
    description: i18n.global.tm('spells.level_3.blink.description'),
  },

  {
    id: 'call-lightning',
    name: i18n.global.t('spells.level_3.call_lightning.name'),
    level: 'level3',
    school: i18n.global.t('spells.schools.conjuration'),
    damage: {
      description: `3d10 ${i18n.global.t('damage_types.lightning')} or 4d10 ${i18n.global.t(
        'damage_types.lightning',
      )} ${i18n.global.t('spells.general_descriptions.if_naturally_stormy')}`,
    },
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 24),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        10,
      )}`,
    },
    description: i18n.global.tm('spells.level_3.call_lightning.description'),
  },

  {
    id: 'clairvoyance',
    name: i18n.global.t('spells.level_3.clairvoyance.name'),
    level: 'level3',
    school: i18n.global.t('spells.schools.divination'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.clairvoyance_1'),
      i18n.global.t('spells.components.clairvoyance_2'),
    ],
    castingTime: i18n.global.t('durations.minute', 10),
    range: {
      description: `${i18n.global.t('general_labels.mile', 1)} ${i18n.global.t(
        'general_labels.or',
      )} ${i18n.global.t('general_labels.kilometer', 1.5)}`,
    },
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        10,
      )}`,
    },
    description: i18n.global.tm('spells.level_3.clairvoyance.description'),
  },

  {
    id: 'conjure-animals',
    name: i18n.global.t('spells.level_3.conjure_animals.name'),
    level: 'level3',
    school: i18n.global.t('spells.schools.conjuration'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 12),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.hour',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_3.conjure_animals.description'),
    descriptionList: i18n.global.tm('spells.level_3.conjure_animals.description_list'),
    descriptionAfter: i18n.global.tm('spells.level_3.conjure_animals.description_after'),
  },

  {
    id: 'counterspell',
    name: i18n.global.t('spells.level_3.counterspell.name'),
    level: 'level3',
    school: i18n.global.t('spells.schools.abjuration'),
    components: [i18n.global.t('spells.components.verbal')],
    castingTime: {
      description: `1 ${i18n.global.t('general_labels.reaction')} - ${i18n.global.t(
        'spells.reactions.counterspell',
      )}`,
    },
    range: i18n.global.t('general_labels.square', 12),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_3.counterspell.description'),
  },

  {
    id: 'create-food-and-water',
    name: i18n.global.t('spells.level_3.create_food_and_water.name'),
    level: 'level3',
    school: i18n.global.t('spells.schools.conjuration'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 6),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_3.create_food_and_water.description'),
  },

  {
    id: 'daylight',
    name: i18n.global.t('spells.level_3.daylight.name'),
    level: 'level3',
    school: i18n.global.t('spells.schools.evocation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 12),
    duration: i18n.global.t('durations.hour', 1),
    description: i18n.global.tm('spells.level_3.daylight.description'),
  },

  {
    id: 'dispel-magic',
    name: i18n.global.t('spells.level_3.dispel_magic.name'),
    level: 'level3',
    school: i18n.global.t('spells.schools.abjuration'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 24),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_3.dispel_magic.description'),
  },

  {
    id: 'fear',
    name: i18n.global.t('spells.level_3.fear.name'),
    level: 'level3',
    school: i18n.global.t('spells.schools.illusion'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.fear'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: {
      description: `${i18n.global.t('general_labels.self')} (6 ${i18n.global.t(
        'damage_types.cone',
      )})`,
    },
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_3.fear.description'),
  },

  {
    id: 'fireball',
    name: i18n.global.t('spells.level_3.fireball.name'),
    level: 'level3',
    school: i18n.global.t('spells.schools.evocation'),
    damage: `8d6 ${i18n.global.t('damage_types.fire')}`,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.fireball_1'),
      i18n.global.t('spells.components.fireball_2'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 30),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_3.fireball.description'),
  },

  {
    id: 'fly',
    name: i18n.global.t('spells.level_3.fly.name'),
    level: 'level3',
    school: i18n.global.t('spells.schools.transmutation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.fly'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.touch'),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        10,
      )}`,
    },
    description: i18n.global.tm('spells.level_3.fly.description'),
  },

  {
    id: 'gaseous-form',
    name: i18n.global.t('spells.level_3.gaseous_form.name'),
    level: 'level3',
    school: i18n.global.t('spells.schools.transmutation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.gaseous_form_1'),
      i18n.global.t('spells.components.gaseous_form_2'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.touch'),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.hour',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_3.gaseous_form.description'),
  },

  {
    id: 'glyph-of-warding',
    name: i18n.global.t('spells.level_3.glyph_of_warding.name'),
    level: 'level3',
    school: i18n.global.t('spells.schools.abjuration'),
    damage: {
      description: `${i18n.global.t('spells.general_descriptions.glyph_of_warding')}`,
    },
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.glyph_of_warding'),
    ],
    castingTime: i18n.global.t('durations.hour', 1),
    range: i18n.global.t('general_labels.touch'),
    duration: {
      description: `${i18n.global.t('durations.until_dispelled')} ${i18n.global.t(
        'general_labels.or',
      )} ${i18n.global.t('durations.triggered')}`,
    },
    description: i18n.global.tm('spells.level_3.glyph_of_warding.description'),
    descriptionList: i18n.global.tm('spells.level_3.glyph_of_warding.description_list'),
    descriptionAfter: i18n.global.tm('spells.level_3.glyph_of_warding.description_after'),
  },

  {
    id: 'haste',
    name: i18n.global.t('spells.level_3.haste.name'),
    level: 'level3',
    school: i18n.global.t('spells.schools.transmutation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.haste'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 6),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_3.haste.description'),
  },

  {
    id: 'hypnotic-pattern',
    name: i18n.global.t('spells.level_3.hypnotic_pattern.name'),
    level: 'level3',
    school: i18n.global.t('spells.schools.illusion'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.hypnotic_pattern'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 24),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_3.hypnotic_pattern.description'),
  },

  {
    id: 'lightning-bolt',
    name: i18n.global.t('spells.level_3.lightning_bolt.name'),
    level: 'level3',
    school: i18n.global.t('spells.schools.evocation'),
    damage: `8d6 ${i18n.global.t('damage_types.lightning')}`,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.lightning_bolt_1'),
      i18n.global.t('spells.components.lightning_bolt_2'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: {
      description: `${i18n.global.t('general_labels.self')} (1x20 ${i18n.global.t(
        'damage_types.line',
      )})`,
    },
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_3.lightning_bolt.description'),
  },

  {
    id: 'magic-circle',
    name: i18n.global.t('spells.level_3.magic_circle.name'),
    level: 'level3',
    school: i18n.global.t('spells.schools.abjuration'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.magic_circle'),
    ],
    castingTime: i18n.global.t('durations.minute', 1),
    range: i18n.global.t('general_labels.square', 2),
    duration: i18n.global.t('durations.hour', 1),
    description: i18n.global.tm('spells.level_3.magic_circle.description'),
    descriptionList: i18n.global.tm('spells.level_3.magic_circle.description_list'),
    descriptionAfter: i18n.global.tm('spells.level_3.magic_circle.description_after'),
  },

  {
    id: 'major-image',
    name: i18n.global.t('spells.level_3.major_image.name'),
    level: 'level3',
    school: i18n.global.t('spells.schools.illusion'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.major_image'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 24),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        10,
      )}`,
    },
    description: i18n.global.tm('spells.level_3.major_image.description'),
  },

  {
    id: 'mass-healing-word',
    name: i18n.global.t('spells.level_3.mass_healing_word.name'),
    level: 'level3',
    school: i18n.global.t('spells.schools.evocation'),
    healing: {
      description: `1d4 + ${i18n.global.t('general_labels.spellcasting_ability_modifier')}`,
    },
    components: [i18n.global.t('spells.components.verbal')],
    castingTime: `1 ${i18n.global.t('general_labels.bonus_action')}`,
    range: i18n.global.t('general_labels.square', 12),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_3.mass_healing_word.description'),
  },

  {
    id: 'meld-into-stone',
    name: i18n.global.t('spells.level_3.meld_into_stone.name'),
    level: 'level3',
    school: i18n.global.t('spells.schools.transmutation'),
    ritual: true,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.touch'),
    duration: i18n.global.t('durations.hour', 8),
    description: i18n.global.tm('spells.level_3.meld_into_stone.description'),
  },

  {
    id: 'nondetection',
    name: i18n.global.t('spells.level_3.nondetection.name'),
    level: 'level3',
    school: i18n.global.t('spells.schools.abjuration'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.nondetection'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.touch'),
    duration: i18n.global.t('durations.hour', 8),
    description: i18n.global.tm('spells.level_3.nondetection.description'),
  },

  {
    id: 'phantom-steed',
    name: i18n.global.t('spells.level_3.phantom_steed.name'),
    level: 'level3',
    school: i18n.global.t('spells.schools.illusion'),
    ritual: true,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: i18n.global.t('durations.minute', 1),
    range: i18n.global.t('general_labels.square', 6),
    duration: i18n.global.t('durations.hour', 1),
    description: i18n.global.tm('spells.level_3.phantom_steed.description'),
  },

  {
    id: 'plant-growth',
    name: i18n.global.t('spells.level_3.plant_growth.name'),
    level: 'level3',
    school: i18n.global.t('spells.schools.transmutation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: {
      description: `${i18n.global.t('durations.minute', 1)} ${i18n.global.t(
        'general_labels.or',
      )} ${i18n.global.t('durations.hour', 8)}`,
    },
    range: i18n.global.t('general_labels.square', 30),
    duration: i18n.global.t('durations.hour', 1),
    description: i18n.global.tm('spells.level_3.plant_growth.description'),
    descriptionList: i18n.global.tm('spells.level_3.plant_growth.description_list'),
  },

  {
    id: 'protection-from-energy',
    name: i18n.global.t('spells.level_3.protection_from_energy.name'),
    level: 'level3',
    school: i18n.global.t('spells.schools.abjuration'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.touch'),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.hour',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_3.protection_from_energy.description'),
    descriptionList: i18n.global.tm('spells.level_3.protection_from_energy.description_list'),
  },

  {
    id: 'remove-curse',
    name: i18n.global.t('spells.level_3.remove_curse.name'),
    level: 'level3',
    school: i18n.global.t('spells.schools.abjuration'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.touch'),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_3.remove_curse.description'),
  },

  {
    id: 'revivify',
    name: i18n.global.t('spells.level_3.revivify.name'),
    level: 'level3',
    school: i18n.global.t('spells.schools.necromancy'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.revivify'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.touch'),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_3.revivify.description'),
  },

  {
    id: 'sending',
    name: i18n.global.t('spells.level_3.sending.name'),
    level: 'level3',
    school: i18n.global.t('spells.schools.evocation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.sending'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.unlimited'),
    duration: i18n.global.t('general_labels.round', 1),
    description: i18n.global.tm('spells.level_3.sending.description'),
  },

  {
    id: 'sleet-storm',
    name: i18n.global.t('spells.level_3.sleet_storm.name'),
    level: 'level3',
    school: i18n.global.t('spells.schools.conjuration'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.sleet_storm_1'),
      i18n.global.t('spells.components.sleet_storm_2'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 30),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_3.sleet_storm.description'),
  },

  {
    id: 'slow',
    name: i18n.global.t('spells.level_3.slow.name'),
    level: 'level3',
    school: i18n.global.t('spells.schools.transmutation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.slow'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 24),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_3.slow.description'),
  },

  {
    id: 'speak-with-dead',
    name: i18n.global.t('spells.level_3.speak_with_dead.name'),
    level: 'level3',
    school: i18n.global.t('spells.schools.necromancy'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.speak_with_dead'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 2),
    duration: i18n.global.t('durations.minute', 10),
    description: i18n.global.tm('spells.level_3.speak_with_dead.description'),
  },

  {
    id: 'speak-with-plants',
    name: i18n.global.t('spells.level_3.speak_with_plants.name'),
    level: 'level3',
    school: i18n.global.t('spells.schools.transmutation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: {
      description: `${i18n.global.t('general_labels.self')} (${i18n.global.t(
        'general_labels.square',
        6,
      )} ${i18n.global.t('general_labels.radius')})`,
    },
    duration: i18n.global.t('durations.minute', 10),
    description: i18n.global.tm('spells.level_3.speak_with_plants.description'),
  },

  {
    id: 'spirit-guardians',
    name: i18n.global.t('spells.level_3.spirit_guardians.name'),
    level: 'level3',
    school: i18n.global.t('spells.schools.conjuration'),
    damage: {
      description: `3d8 ${i18n.global.t('damage_types.radiant')} (${i18n.global.t(
        'spells.general_descriptions.if_good_or_neutral',
      )}) ${i18n.global.t('general_labels.or')} 3d8 ${i18n.global.t(
        'damage_types.necrotic',
      )} (${i18n.global.t('spells.general_descriptions.if_evil')})`,
    },
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.spirit_guardians'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: {
      description: `${i18n.global.t('general_labels.self')} (${i18n.global.t(
        'general_labels.square',
        3,
      )} ${i18n.global.t('general_labels.radius')})`,
    },
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        10,
      )}`,
    },
    description: i18n.global.tm('spells.level_3.spirit_guardians.description'),
  },

  {
    id: 'stinking-cloud',
    name: i18n.global.t('spells.level_3.stinking_cloud.name'),
    level: 'level3',
    school: i18n.global.t('spells.schools.conjuration'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.stinking_cloud'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 18),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_3.stinking_cloud.description'),
  },

  {
    id: 'tiny-hut',
    name: i18n.global.t('spells.level_3.tiny_hut.name'),
    level: 'level3',
    school: i18n.global.t('spells.schools.evocation'),
    ritual: true,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.tiny_hut'),
    ],
    castingTime: i18n.global.t('durations.minute', 1),
    range: {
      description: `${i18n.global.t('general_labels.self')} (${i18n.global.t(
        'general_labels.square',
        2,
      )} ${i18n.global.t('general_labels.radius')} ${i18n.global.t('general_labels.hemisphere')})`,
    },
    duration: i18n.global.t('durations.hour', 8),
    description: i18n.global.tm('spells.level_3.tiny_hut.description'),
  },

  {
    id: 'tongues',
    name: i18n.global.t('spells.level_3.tongues.name'),
    level: 'level3',
    school: i18n.global.t('spells.schools.divination'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.tongues'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.touch'),
    duration: i18n.global.t('durations.hour', 1),
    description: i18n.global.tm('spells.level_3.tongues.description'),
  },

  {
    id: 'vampiric-touch',
    name: i18n.global.t('spells.level_3.vampiric_touch.name'),
    level: 'level3',
    school: i18n.global.t('spells.schools.necromancy'),
    damage: `3d8 ${i18n.global.t('damage_types.necrotic')}`,
    healing: {
      description: i18n.global.t('spells.general_descriptions.heal_half_damage'),
    },
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.self'),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_3.vampiric_touch.description'),
  },

  {
    id: 'water-breathing',
    name: i18n.global.t('spells.level_3.water_breathing.name'),
    level: 'level3',
    school: i18n.global.t('spells.schools.transmutation'),
    ritual: true,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.water_breathing'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 6),
    duration: i18n.global.t('durations.hour', 24),
    description: i18n.global.tm('spells.level_3.water_breathing.description'),
  },

  {
    id: 'water-walk',
    name: i18n.global.t('spells.level_3.water_walk.name'),
    level: 'level3',
    school: i18n.global.t('spells.schools.transmutation'),
    ritual: true,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.water_walk'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 6),
    duration: i18n.global.t('durations.hour', 1),
    description: i18n.global.tm('spells.level_3.water_walk.description'),
  },

  {
    id: 'wind-wall',
    name: i18n.global.t('spells.level_3.wind_wall.name'),
    level: 'level3',
    school: i18n.global.t('spells.schools.evocation'),
    damage: { description: `3d8 ${i18n.global.t('damage_types.bludgeoning')}` },
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.wind_wall_1'),
      i18n.global.t('spells.components.wind_wall_2'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 24),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_3.wind_wall.description'),
  },
];

export default level3;
