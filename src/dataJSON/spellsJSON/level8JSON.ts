import i18n from '@/i18n';

import type { Spell } from '@/global-types';

const level8: Spell[] = [
  {
    id: 'animal-shapes',
    name: i18n.global.t('spells.level_8.animal_shapes.name'),
    level: 'level8',
    school: i18n.global.t('spells.schools.transmutation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 6),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.hour',
        24,
      )}`,
    },
    description: i18n.global.tm('spells.level_8.animal_shapes.description'),
  },

  {
    id: 'antimagic-field',
    name: i18n.global.t('spells.level_8.antimagic_field.name'),
    level: 'level8',
    school: i18n.global.t('spells.schools.abjuration'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.antimagic_field'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: {
      description: `${i18n.global.t('general_labels.self')} (2 ${i18n.global.t(
        'damage_types.sphere',
      )})`,
    },
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.hour',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_8.antimagic_field.description'),
    descriptionList: i18n.global.tm('spells.level_8.antimagic_field.description_list'),
  },

  {
    id: 'antipathy-or-sympathy',
    name: i18n.global.t('spells.level_8.antipathy_or_sympathy.name'),
    level: 'level8',
    school: i18n.global.t('spells.schools.enchantment'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.antipathy_or_sympathy_1'),
      i18n.global.t('spells.components.antipathy_or_sympathy_2'),
    ],
    castingTime: i18n.global.t('durations.hour', 1),
    range: i18n.global.t('general_labels.square', 12),
    duration: i18n.global.t('durations.day', 10),
    description: i18n.global.tm('spells.level_8.antipathy_or_sympathy.description'),
    descriptionList: i18n.global.tm('spells.level_8.antipathy_or_sympathy.description_list'),
  },

  {
    id: 'clone',
    name: i18n.global.t('spells.level_8.clone.name'),
    level: 'level8',
    school: i18n.global.t('spells.schools.necromancy'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.clone_1'),
      i18n.global.t('spells.components.clone_2'),
    ],
    castingTime: i18n.global.t('durations.hour', 1),
    range: i18n.global.t('general_labels.touch'),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_8.clone.description'),
  },

  {
    id: 'control-weather',
    name: i18n.global.t('spells.level_8.control_weather.name'),
    level: 'level8',
    school: i18n.global.t('spells.schools.transmutation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.control_weather_1'),
      i18n.global.t('spells.components.control_weather_2'),
    ],
    castingTime: i18n.global.t('durations.minute', 10),
    range: {
      description: `${i18n.global.t('general_labels.self')} (${i18n.global.t(
        'general_labels.mile',
        5,
      )} ${i18n.global.t('general_labels.or')} ${i18n.global.t(
        'general_labels.kilometer',
        8,
      )} ${i18n.global.t('general_labels.radius')})`,
    },
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.hour',
        8,
      )}`,
    },
    description: i18n.global.tm('spells.level_8.control_weather.description'),
    descriptionList: i18n.global.tm('spells.level_8.control_weather.description_list'),
  },

  {
    id: 'demiplane',
    name: i18n.global.t('spells.level_8.demiplane.name'),
    level: 'level8',
    school: i18n.global.t('spells.schools.conjuration'),
    components: [i18n.global.t('spells.components.hand_movement')],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 6),
    duration: i18n.global.t('durations.hour', 1),
    description: i18n.global.tm('spells.level_8.demiplane.description'),
  },

  {
    id: 'dominate-monster',
    name: i18n.global.t('spells.level_8.dominate_monster.name'),
    level: 'level8',
    school: i18n.global.t('spells.schools.enchantment'),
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
    description: i18n.global.tm('spells.level_8.dominate_monster.description'),
  },

  {
    id: 'earthquake',
    name: i18n.global.t('spells.level_8.earthquake.name'),
    level: 'level8',
    school: i18n.global.t('spells.schools.evocation'),
    damage: { description: i18n.global.t('spells.general_descriptions.earthquake') },
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.earthquake_1'),
      i18n.global.t('spells.components.earthquake_2'),
      i18n.global.t('spells.components.earthquake_3'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 100),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_8.earthquake.description'),
    descriptionList: i18n.global.tm('spells.level_8.earthquake.description_list'),
  },

  {
    id: 'feeblemind',
    name: i18n.global.t('spells.level_8.feeblemind.name'),
    level: 'level8',
    school: i18n.global.t('spells.schools.enchantment'),
    damage: { description: i18n.global.t('spells.general_descriptions.feeblemind') },
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.feeblemind'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 30),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_8.feeblemind.description'),
  },

  {
    id: 'glibness',
    name: i18n.global.t('spells.level_8.glibness.name'),
    level: 'level8',
    school: i18n.global.t('spells.schools.transmutation'),
    components: [i18n.global.t('spells.components.verbal')],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.self'),
    duration: i18n.global.t('durations.hour', 1),
    description: i18n.global.tm('spells.level_8.glibness.description'),
  },

  {
    id: 'holy-aura',
    name: i18n.global.t('spells.level_8.holy_aura.name'),
    level: 'level8',
    school: i18n.global.t('spells.schools.abjuration'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.holy_aura'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.self'),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_8.holy_aura.description'),
  },

  {
    id: 'incendiary-cloud',
    name: i18n.global.t('spells.level_8.incendiary_cloud.name'),
    level: 'level8',
    school: i18n.global.t('spells.schools.conjuration'),
    damage: {
      description: i18n.global.t('spells.general_descriptions.incendiary_cloud'),
    },
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 30),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_8.incendiary_cloud.description'),
  },

  {
    id: 'maze',
    name: i18n.global.t('spells.level_8.maze.name'),
    level: 'level8',
    school: i18n.global.t('spells.schools.conjuration'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 12),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        10,
      )}`,
    },
    description: i18n.global.tm('spells.level_8.maze.description'),
  },

  {
    id: 'mind-blank',
    name: i18n.global.t('spells.level_8.mind_blank.name'),
    level: 'level8',
    school: i18n.global.t('spells.schools.abjuration'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.touch'),
    duration: i18n.global.t('durations.hour', 24),
    description: i18n.global.tm('spells.level_8.mind_blank.description'),
  },

  {
    id: 'power-word-stun',
    name: i18n.global.t('spells.level_8.power_word_stun.name'),
    level: 'level8',
    school: i18n.global.t('spells.schools.enchantment'),
    components: [i18n.global.t('spells.components.verbal')],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 12),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_8.power_word_stun.description'),
  },

  {
    id: 'sunburst',
    name: i18n.global.t('spells.level_8.sunburst.name'),
    level: 'level8',
    school: i18n.global.t('spells.schools.evocation'),
    damage: { description: i18n.global.t('spells.general_descriptions.sunburst') },
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.sunburst_1'),
      i18n.global.t('spells.components.sunburst_2'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 30),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_8.sunburst.description'),
  },
];

export default level8;
