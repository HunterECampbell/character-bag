import { useI18n } from 'vue-i18n';

const { t } = useI18n();

const level7 = [
  {
    id: 'conjure-celestial',
    name: t('spells.level_7.conjure_celestial.name'),
    school: t('spells.schools.conjuration'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('durations.minute')}`,
    range: `18 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.hour')}`,
    },
    description: t('spells.level_7.conjure_celestial.description'),
  },

  {
    id: 'delayed-blast-fireball',
    name: t('spells.level_7.delayed_blast_fireball.name'),
    school: t('spells.schools.evocation'),
    damage: {
      description: t('spells.general_descriptions.delayed_blast_fireball'),
    },
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.delayed_blast_fireball_1'),
      t('spells.components.delayed_blast_fireball_2'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `30 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.minute')}`,
    },
    description: t('spells.level_7.delayed_blast_fireball.description'),
  },

  {
    id: 'divine-word',
    name: t('spells.level_7.divine_word.name'),
    school: t('spells.schools.evocation'),
    components: [t('spells.components.verbal')],
    castingTime: `1 ${t('general_labels.bonus_action')}`,
    range: `6 ${t('general_labels.squares')}`,
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_7.divine_word.description'),
    descriptionList: t('spells.level_7.divine_word.description_list'),
  },

  {
    id: 'etherealness',
    name: t('spells.level_7.etherealness.name'),
    school: t('spells.schools.transmutation'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.self'),
    duration: `${t('durations.up_to')} 8 ${t('durations.hours')}`,
    description: t('spells.level_7.etherealness.description'),
  },

  {
    id: 'finger-of-death',
    name: t('spells.level_7.finger_of_death.name'),
    school: t('spells.schools.necromancy'),
    damage: `7d8 + 30 ${t('damage_types.necrotic')}`,
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `12 ${t('general_labels.squares')}`,
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_7.finger_of_death.description'),
  },

  {
    id: 'fire-storm',
    name: t('spells.level_7.fire_storm.name'),
    school: t('spells.schools.evocation'),
    damage: `7d10 ${t('damage_types.fire')}`,
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `30 ${t('general_labels.squares')}`,
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_7.fire_storm.description'),
  },

  {
    id: 'forcecage',
    name: t('spells.level_7.forcecage.name'),
    school: t('spells.schools.evocation'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.forcecage'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `20 ${t('general_labels.squares')}`,
    duration: `1 ${t('durations.hour')}`,
    description: t('spells.level_7.forcecage.description'),
  },

  {
    id: 'magnificent-mansion',
    name: t('spells.level_7.magnificent_mansion.name'),
    school: t('spells.schools.conjuration'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.magnificent_mansion_1'),
      t('spells.components.magnificent_mansion_2'),
      t('spells.components.magnificent_mansion_3'),
      t('spells.components.magnificent_mansion_4'),
    ],
    castingTime: `1 ${t('durations.minute')}`,
    range: `60 ${t('general_labels.squares')}`,
    duration: `24 ${t('durations.hours')}`,
    description: t('spells.level_7.magnificent_mansion.description'),
  },

  {
    id: 'plane-shift',
    name: t('spells.level_7.plane_shift.name'),
    school: t('spells.schools.conjuration'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.plane_shift'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.touch'),
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_7.plane_shift.description'),
  },

  {
    id: 'prismatic-spray',
    name: t('spells.level_7.prismatic_spray.name'),
    school: t('spells.schools.evocation'),
    damage: {
      description: t('spells.general_descriptions.prismatic_spray'),
    },
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: {
      description: `${t('general_labels.self')} (12 ${t('damage_types.cone')})`,
    },
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_7.prismatic_spray.description'),
    descriptionList: t('spells.level_7.prismatic_spray.description_list'),
  },

  {
    id: 'project-image',
    name: t('spells.level_7.project_image.name'),
    school: t('spells.schools.illusion'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.project_image'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: {
      description: `500 ${t('general_labels.miles')} ${t('general_labels.or')} 804.5 ${t(
        'general_labels.kilometers',
      )}`,
    },
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.day')}`,
    },
    description: t('spells.level_7.project_image.description'),
  },

  {
    id: 'regenerate',
    name: t('spells.level_7.regenerate.name'),
    school: t('spells.schools.transmutation'),
    healing: { description: t('spells.general_descriptions.regenerate') },
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.regenerate_1'),
      t('spells.components.regenerate_2'),
    ],
    castingTime: `1 ${t('durations.minute')}`,
    range: t('general_labels.touch'),
    duration: `1 ${t('durations.hour')}`,
    description: t('spells.level_7.regenerate.description'),
  },

  {
    id: 'resurrection',
    name: t('spells.level_7.resurrection.name'),
    school: t('spells.schools.necromancy'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.resurrection'),
    ],
    castingTime: `1 ${t('durations.hour')}`,
    range: t('general_labels.touch'),
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_7.resurrection.description'),
  },

  {
    id: 'reverse-gravity',
    name: t('spells.level_7.reverse_gravity.name'),
    school: t('spells.schools.transmutation'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.reverse_gravity_1'),
      t('spells.components.reverse_gravity_2'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `20 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.minute')}`,
    },
    description: t('spells.level_7.reverse_gravity.description'),
  },

  {
    id: 'sequester',
    name: t('spells.level_7.sequester.name'),
    school: t('spells.schools.transmutation'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.sequester'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.touch'),
    duration: t('durations.until_dispelled'),
    description: t('spells.level_7.sequester.description'),
  },

  {
    id: 'simulacrum',
    name: t('spells.level_7.simulacrum.name'),
    school: t('spells.schools.illusion'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.simulacrum_1'),
      t('spells.components.simulacrum_2'),
      t('spells.components.simulacrum_3'),
    ],
    castingTime: `12 ${t('durations.hours')}`,
    range: t('general_labels.touch'),
    duration: t('durations.until_dispelled'),
    description: t('spells.level_7.simulacrum.description'),
  },

  {
    id: 'symbol',
    name: t('spells.level_7.symbol.name'),
    school: t('spells.schools.abjuration'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.symbol'),
    ],
    castingTime: `1 ${t('durations.minute')}`,
    range: t('general_labels.touch'),
    duration: {
      description: `${t('durations.until_dispelled')} ${t('general_labels.or')} ${t(
        'durations.triggered',
      )}`,
    },
    description: t('spells.level_7.symbol.description'),
    descriptionList: t('spells.level_7.symbol.description_list'),
  },

  {
    id: 'teleport',
    name: t('spells.level_7.teleport.name'),
    school: t('spells.schools.conjuration'),
    components: [t('spells.components.verbal')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `2 ${t('general_labels.squares')}`,
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_7.teleport.description'),
    descriptionTableHeaders: t('spells.level_7.teleport.description_table.headers'),
    descriptionTableValues: t('spells.level_7.teleport.description_table.rows'),
    descriptionList: t('spells.level_7.teleport.description_list'),
  },
];

export default level7;
