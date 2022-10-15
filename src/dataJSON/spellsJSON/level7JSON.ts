import i18n from '@/i18n';

const level7 = [
  {
    id: 'conjure-celestial',
    name: i18n.global.t('spells.level_7.conjure_celestial.name'),
    school: i18n.global.t('spells.schools.conjuration'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('durations.minute')}`,
    range: `18 ${i18n.global.t('general_labels.squares')}`,
    duration: {
      description: `${i18n.global.t('durations.concentration')} 1 ${i18n.global.t(
        'durations.hour',
      )}`,
    },
    description: i18n.global.tm('spells.level_7.conjure_celestial.description'),
  },

  {
    id: 'delayed-blast-fireball',
    name: i18n.global.t('spells.level_7.delayed_blast_fireball.name'),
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
    range: `30 ${i18n.global.t('general_labels.squares')}`,
    duration: {
      description: `${i18n.global.t('durations.concentration')} 1 ${i18n.global.t(
        'durations.minute',
      )}`,
    },
    description: i18n.global.tm('spells.level_7.delayed_blast_fireball.description'),
  },

  {
    id: 'divine-word',
    name: i18n.global.t('spells.level_7.divine_word.name'),
    school: i18n.global.t('spells.schools.evocation'),
    components: [i18n.global.t('spells.components.verbal')],
    castingTime: `1 ${i18n.global.t('general_labels.bonus_action')}`,
    range: `6 ${i18n.global.t('general_labels.squares')}`,
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_7.divine_word.description'),
    descriptionList: i18n.global.tm('spells.level_7.divine_word.description_list'),
  },

  {
    id: 'etherealness',
    name: i18n.global.t('spells.level_7.etherealness.name'),
    school: i18n.global.t('spells.schools.transmutation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.self'),
    duration: `${i18n.global.t('durations.up_to')} 8 ${i18n.global.t('durations.hours')}`,
    description: i18n.global.tm('spells.level_7.etherealness.description'),
  },

  {
    id: 'finger-of-death',
    name: i18n.global.t('spells.level_7.finger_of_death.name'),
    school: i18n.global.t('spells.schools.necromancy'),
    damage: `7d8 + 30 ${i18n.global.t('damage_types.necrotic')}`,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: `12 ${i18n.global.t('general_labels.squares')}`,
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_7.finger_of_death.description'),
  },

  {
    id: 'fire-storm',
    name: i18n.global.t('spells.level_7.fire_storm.name'),
    school: i18n.global.t('spells.schools.evocation'),
    damage: `7d10 ${i18n.global.t('damage_types.fire')}`,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: `30 ${i18n.global.t('general_labels.squares')}`,
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_7.fire_storm.description'),
  },

  {
    id: 'forcecage',
    name: i18n.global.t('spells.level_7.forcecage.name'),
    school: i18n.global.t('spells.schools.evocation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.forcecage'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: `20 ${i18n.global.t('general_labels.squares')}`,
    duration: `1 ${i18n.global.t('durations.hour')}`,
    description: i18n.global.tm('spells.level_7.forcecage.description'),
  },

  {
    id: 'magnificent-mansion',
    name: i18n.global.t('spells.level_7.magnificent_mansion.name'),
    school: i18n.global.t('spells.schools.conjuration'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.magnificent_mansion_1'),
      i18n.global.t('spells.components.magnificent_mansion_2'),
      i18n.global.t('spells.components.magnificent_mansion_3'),
      i18n.global.t('spells.components.magnificent_mansion_4'),
    ],
    castingTime: `1 ${i18n.global.t('durations.minute')}`,
    range: `60 ${i18n.global.t('general_labels.squares')}`,
    duration: `24 ${i18n.global.t('durations.hours')}`,
    description: i18n.global.tm('spells.level_7.magnificent_mansion.description'),
  },

  {
    id: 'plane-shift',
    name: i18n.global.t('spells.level_7.plane_shift.name'),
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
    school: i18n.global.t('spells.schools.illusion'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.project_image'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: {
      description: `500 ${i18n.global.t('general_labels.miles')} ${i18n.global.t(
        'general_labels.or',
      )} 804.5 ${i18n.global.t('general_labels.kilometers')}`,
    },
    duration: {
      description: `${i18n.global.t('durations.concentration')} 1 ${i18n.global.t(
        'durations.day',
      )}`,
    },
    description: i18n.global.tm('spells.level_7.project_image.description'),
  },

  {
    id: 'regenerate',
    name: i18n.global.t('spells.level_7.regenerate.name'),
    school: i18n.global.t('spells.schools.transmutation'),
    healing: { description: i18n.global.t('spells.general_descriptions.regenerate') },
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.regenerate_1'),
      i18n.global.t('spells.components.regenerate_2'),
    ],
    castingTime: `1 ${i18n.global.t('durations.minute')}`,
    range: i18n.global.t('general_labels.touch'),
    duration: `1 ${i18n.global.t('durations.hour')}`,
    description: i18n.global.tm('spells.level_7.regenerate.description'),
  },

  {
    id: 'resurrection',
    name: i18n.global.t('spells.level_7.resurrection.name'),
    school: i18n.global.t('spells.schools.necromancy'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.resurrection'),
    ],
    castingTime: `1 ${i18n.global.t('durations.hour')}`,
    range: i18n.global.t('general_labels.touch'),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_7.resurrection.description'),
  },

  {
    id: 'reverse-gravity',
    name: i18n.global.t('spells.level_7.reverse_gravity.name'),
    school: i18n.global.t('spells.schools.transmutation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.reverse_gravity_1'),
      i18n.global.t('spells.components.reverse_gravity_2'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: `20 ${i18n.global.t('general_labels.squares')}`,
    duration: {
      description: `${i18n.global.t('durations.concentration')} 1 ${i18n.global.t(
        'durations.minute',
      )}`,
    },
    description: i18n.global.tm('spells.level_7.reverse_gravity.description'),
  },

  {
    id: 'sequester',
    name: i18n.global.t('spells.level_7.sequester.name'),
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
    school: i18n.global.t('spells.schools.illusion'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.simulacrum_1'),
      i18n.global.t('spells.components.simulacrum_2'),
      i18n.global.t('spells.components.simulacrum_3'),
    ],
    castingTime: `12 ${i18n.global.t('durations.hours')}`,
    range: i18n.global.t('general_labels.touch'),
    duration: i18n.global.t('durations.until_dispelled'),
    description: i18n.global.tm('spells.level_7.simulacrum.description'),
  },

  {
    id: 'symbol',
    name: i18n.global.t('spells.level_7.symbol.name'),
    school: i18n.global.t('spells.schools.abjuration'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.symbol'),
    ],
    castingTime: `1 ${i18n.global.t('durations.minute')}`,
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
    school: i18n.global.t('spells.schools.conjuration'),
    components: [i18n.global.t('spells.components.verbal')],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: `2 ${i18n.global.t('general_labels.squares')}`,
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_7.teleport.description'),
    descriptionTableHeaders: i18n.global.tm('spells.level_7.teleport.description_table.headers'),
    descriptionTableValues: i18n.global.tm('spells.level_7.teleport.description_table.rows'),
    descriptionList: i18n.global.tm('spells.level_7.teleport.description_list'),
  },
];

export default level7;
