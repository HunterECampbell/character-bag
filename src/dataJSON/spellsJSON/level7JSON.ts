import i18n from '@/i18n';

import type { Spell } from '@/global-types';

const level7: Spell[] = [
  {
    id: 'conjure-celestial',
    name: i18n.global.t('spells.level_7.conjure_celestial.name'),
    level: 'level7',
    school: i18n.global.t('spells.schools.conjuration'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: i18n.global.t('durations.minute', 1),
    range: i18n.global.t('general_labels.square', 18),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.hour',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_7.conjure_celestial.description'),
  },

  {
    id: 'delayed-blast-fireball',
    name: i18n.global.t('spells.level_7.delayed_blast_fireball.name'),
    level: 'level7',
    school: i18n.global.t('spells.schools.evocation'),
    damage: {
      description: i18n.global.t('spells.general_descriptions.delayed_blast_fireball'),
    },
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.delayed_blast_fireball_1'),
      i18n.global.t('spells.components.delayed_blast_fireball_2'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 30),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_7.delayed_blast_fireball.description'),
  },

  {
    id: 'divine-word',
    name: i18n.global.t('spells.level_7.divine_word.name'),
    level: 'level7',
    school: i18n.global.t('spells.schools.evocation'),
    components: [i18n.global.t('spells.components.verbal')],
    castingTime: `1 ${i18n.global.t('general_labels.bonus_action')}`,
    range: i18n.global.t('general_labels.square', 6),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_7.divine_word.description'),
    descriptionList: i18n.global.tm('spells.level_7.divine_word.description_list'),
  },

  {
    id: 'etherealness',
    name: i18n.global.t('spells.level_7.etherealness.name'),
    level: 'level7',
    school: i18n.global.t('spells.schools.transmutation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.self'),
    duration: `${i18n.global.t('durations.up_to')} ${i18n.global.t('durations.hour', 8)}`,
    description: i18n.global.tm('spells.level_7.etherealness.description'),
  },

  {
    id: 'finger-of-death',
    name: i18n.global.t('spells.level_7.finger_of_death.name'),
    level: 'level7',
    school: i18n.global.t('spells.schools.necromancy'),
    damage: `7d8 + 30 ${i18n.global.t('damage_types.necrotic')}`,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 12),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_7.finger_of_death.description'),
  },

  {
    id: 'fire-storm',
    name: i18n.global.t('spells.level_7.fire_storm.name'),
    level: 'level7',
    school: i18n.global.t('spells.schools.evocation'),
    damage: `7d10 ${i18n.global.t('damage_types.fire')}`,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 30),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_7.fire_storm.description'),
  },

  {
    id: 'forcecage',
    name: i18n.global.t('spells.level_7.forcecage.name'),
    level: 'level7',
    school: i18n.global.t('spells.schools.evocation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.forcecage'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 20),
    duration: i18n.global.t('durations.hour', 1),
    description: i18n.global.tm('spells.level_7.forcecage.description'),
  },

  {
    id: 'magnificent-mansion',
    name: i18n.global.t('spells.level_7.magnificent_mansion.name'),
    level: 'level7',
    school: i18n.global.t('spells.schools.conjuration'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.magnificent_mansion_1'),
      i18n.global.t('spells.components.magnificent_mansion_2'),
      i18n.global.t('spells.components.magnificent_mansion_3'),
      i18n.global.t('spells.components.magnificent_mansion_4'),
    ],
    castingTime: i18n.global.t('durations.minute', 1),
    range: i18n.global.t('general_labels.square', 60),
    duration: i18n.global.t('durations.hour', 24),
    description: i18n.global.tm('spells.level_7.magnificent_mansion.description'),
  },

  {
    id: 'plane-shift',
    name: i18n.global.t('spells.level_7.plane_shift.name'),
    level: 'level7',
    school: i18n.global.t('spells.schools.conjuration'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.plane_shift'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.touch'),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_7.plane_shift.description'),
  },

  {
    id: 'prismatic-spray',
    name: i18n.global.t('spells.level_7.prismatic_spray.name'),
    level: 'level7',
    school: i18n.global.t('spells.schools.evocation'),
    damage: {
      description: i18n.global.t('spells.general_descriptions.prismatic_spray'),
    },
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: {
      description: `${i18n.global.t('general_labels.self')} (12 ${i18n.global.t(
        'damage_types.cone',
      )})`,
    },
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_7.prismatic_spray.description'),
    descriptionList: i18n.global.tm('spells.level_7.prismatic_spray.description_list'),
  },

  {
    id: 'project-image',
    name: i18n.global.t('spells.level_7.project_image.name'),
    level: 'level7',
    school: i18n.global.t('spells.schools.illusion'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.project_image'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: {
      description: `${i18n.global.t('general_labels.mile', 500)} ${i18n.global.t(
        'general_labels.or',
      )} ${i18n.global.t('general_labels.kilometer', 804.5)}`,
    },
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.day',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_7.project_image.description'),
  },

  {
    id: 'regenerate',
    name: i18n.global.t('spells.level_7.regenerate.name'),
    level: 'level7',
    school: i18n.global.t('spells.schools.transmutation'),
    healing: { description: i18n.global.t('spells.general_descriptions.regenerate') },
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.regenerate_1'),
      i18n.global.t('spells.components.regenerate_2'),
    ],
    castingTime: i18n.global.t('durations.minute', 1),
    range: i18n.global.t('general_labels.touch'),
    duration: i18n.global.t('durations.hour', 1),
    description: i18n.global.tm('spells.level_7.regenerate.description'),
  },

  {
    id: 'resurrection',
    name: i18n.global.t('spells.level_7.resurrection.name'),
    level: 'level7',
    school: i18n.global.t('spells.schools.necromancy'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.resurrection'),
    ],
    castingTime: i18n.global.t('durations.hour', 1),
    range: i18n.global.t('general_labels.touch'),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_7.resurrection.description'),
  },

  {
    id: 'reverse-gravity',
    name: i18n.global.t('spells.level_7.reverse_gravity.name'),
    level: 'level7',
    school: i18n.global.t('spells.schools.transmutation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.reverse_gravity_1'),
      i18n.global.t('spells.components.reverse_gravity_2'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 20),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_7.reverse_gravity.description'),
  },

  {
    id: 'sequester',
    name: i18n.global.t('spells.level_7.sequester.name'),
    level: 'level7',
    school: i18n.global.t('spells.schools.transmutation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.sequester'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.touch'),
    duration: i18n.global.t('durations.until_dispelled'),
    description: i18n.global.tm('spells.level_7.sequester.description'),
  },

  {
    id: 'simulacrum',
    name: i18n.global.t('spells.level_7.simulacrum.name'),
    level: 'level7',
    school: i18n.global.t('spells.schools.illusion'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.simulacrum_1'),
      i18n.global.t('spells.components.simulacrum_2'),
      i18n.global.t('spells.components.simulacrum_3'),
    ],
    castingTime: i18n.global.t('durations.hour', 12),
    range: i18n.global.t('general_labels.touch'),
    duration: i18n.global.t('durations.until_dispelled'),
    description: i18n.global.tm('spells.level_7.simulacrum.description'),
  },

  {
    id: 'symbol',
    name: i18n.global.t('spells.level_7.symbol.name'),
    level: 'level7',
    school: i18n.global.t('spells.schools.abjuration'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.symbol'),
    ],
    castingTime: i18n.global.t('durations.minute', 1),
    range: i18n.global.t('general_labels.touch'),
    duration: {
      description: `${i18n.global.t('durations.until_dispelled')} ${i18n.global.t(
        'general_labels.or',
      )} ${i18n.global.t('durations.triggered')}`,
    },
    description: i18n.global.tm('spells.level_7.symbol.description'),
    descriptionList: i18n.global.tm('spells.level_7.symbol.description_list'),
  },

  {
    id: 'teleport',
    name: i18n.global.t('spells.level_7.teleport.name'),
    level: 'level7',
    school: i18n.global.t('spells.schools.conjuration'),
    components: [i18n.global.t('spells.components.verbal')],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 2),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_7.teleport.description'),
    descriptionTableHeaders: i18n.global.tm('spells.level_7.teleport.description_table.headers'),
    descriptionTableValues: i18n.global.tm('spells.level_7.teleport.description_table.rows'),
    descriptionList: i18n.global.tm('spells.level_7.teleport.description_list'),
  },
];

export default level7;
