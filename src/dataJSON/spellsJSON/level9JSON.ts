import i18n from '@/i18n';

const level9 = [
  {
    id: 'astral-projection',
    name: i18n.global.t('spells.level_9.astral_projection.name'),
    school: i18n.global.t('spells.schools.necromancy'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.astral_projection'),
    ],
    castingTime: `1 ${i18n.global.t('durations.hour')}`,
    range: `2 ${i18n.global.t('general_labels.squares')}`,
    duration: {
      description: i18n.global.t('spells.general_descriptions.astral_projection'),
    },
    description: i18n.global.tm('spells.level_9.astral_projection.description'),
  },

  {
    id: 'foresight',
    name: i18n.global.t('spells.level_9.foresight.name'),
    school: i18n.global.t('spells.schools.divination'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.foresight'),
    ],
    castingTime: `1 ${i18n.global.t('durations.minute')}`,
    range: i18n.global.t('general_labels.touch'),
    duration: `8 ${i18n.global.t('durations.hours')}`,
    description: i18n.global.tm('spells.level_9.foresight.description'),
  },

  {
    id: 'gate',
    name: i18n.global.t('spells.level_9.gate.name'),
    school: i18n.global.t('spells.schools.conjuration'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.gate'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: `12 ${i18n.global.t('general_labels.squares')}`,
    duration: {
      description: `${i18n.global.t('durations.concentration')} 1 ${i18n.global.t(
        'durations.minute',
      )}`,
    },
    description: i18n.global.tm('spells.level_9.gate.description'),
  },

  {
    id: 'imprisonment',
    name: i18n.global.t('spells.level_9.imprisonment.name'),
    school: i18n.global.t('spells.schools.abjuration'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.imprisonment_1'),
      i18n.global.t('spells.components.imprisonment_2'),
    ],
    castingTime: `1 ${i18n.global.t('durations.minute')}`,
    range: `6 ${i18n.global.t('general_labels.squares')}`,
    duration: i18n.global.t('durations.until_dispelled'),
    description: i18n.global.tm('spells.level_9.imprisonment.description'),
    descriptionList: i18n.global.tm('spells.level_9.imprisonment.description_list'),
    descriptionAfter: i18n.global.tm('spells.level_9.imprisonment.description_after'),
  },

  {
    id: 'mass-heal',
    name: i18n.global.t('spells.level_9.mass_heal.name'),
    school: i18n.global.t('spells.schools.evocation'),
    healing: { description: i18n.global.t('spells.general_descriptions.mass_heal') },
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: `12 ${i18n.global.t('general_labels.squares')}`,
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_9.mass_heal.description'),
  },

  {
    id: 'meteor-swarm',
    name: i18n.global.t('spells.level_9.meteor_swarm.name'),
    school: i18n.global.t('spells.schools.evocation'),
    damage: {
      description: `20d6 ${i18n.global.t('damage_types.fire')} ${i18n.global.t(
        'general_labels.and',
      )} 20d6 ${i18n.global.t('damage_types.bludgeoning')}`,
    },
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: {
      description: `1 ${i18n.global.t('general_labels.mile')} ${i18n.global.t(
        'general_labels.or',
      )} 1.5 ${i18n.global.t('general_labels.kilometers')}`,
    },
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_9.meteor_swarm.description'),
  },

  {
    id: 'power-word-kill',
    name: i18n.global.t('spells.level_9.power_word_kill.name'),
    school: i18n.global.t('spells.schools.enchantment'),
    components: [i18n.global.t('spells.components.verbal')],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: `12 ${i18n.global.t('general_labels.squares')}`,
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_9.power_word_kill.description'),
  },

  {
    id: 'prismatic-wall',
    name: i18n.global.t('spells.level_9.prismatic_wall.name'),
    school: i18n.global.t('spells.schools.abjuration'),
    damage: {
      description: i18n.global.t('spells.general_descriptions.prismatic_wall'),
    },
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: `12 ${i18n.global.t('general_labels.squares')}`,
    duration: `10 ${i18n.global.t('durations.minutes')}`,
    description: i18n.global.tm('spells.level_9.prismatic_wall.description'),
    descriptionList: i18n.global.tm('spells.level_9.prismatic_wall.description_list'),
  },

  {
    id: 'shapechange',
    name: i18n.global.t('spells.level_9.shapechange.name'),
    school: i18n.global.t('spells.schools.transmutation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.shapechange'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.self'),
    duration: {
      description: `${i18n.global.t('durations.concentration')} 1 ${i18n.global.t(
        'durations.hour',
      )}`,
    },
    description: i18n.global.tm('spells.level_9.shapechange.description'),
  },

  {
    id: 'storm-of-vengeance',
    name: i18n.global.t('spells.level_9.storm_of_vengeance.name'),
    school: i18n.global.t('spells.schools.conjuration'),
    damage: {
      description: i18n.global.t('spells.general_descriptions.storm_of_vengeance'),
    },
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.sight'),
    duration: {
      description: `${i18n.global.t('durations.concentration')} 1 ${i18n.global.t(
        'durations.minute',
      )}`,
    },
    description: i18n.global.tm('spells.level_9.storm_of_vengeance.description'),
    descriptionList: i18n.global.tm('spells.level_9.storm_of_vengeance.description_list'),
  },

  {
    id: 'time-stop',
    name: i18n.global.t('spells.level_9.time_stop.name'),
    school: i18n.global.t('spells.schools.transmutation'),
    components: [i18n.global.t('spells.components.verbal')],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.self'),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_9.time_stop.description'),
  },

  {
    id: 'true-polymorph',
    name: i18n.global.t('spells.level_9.true_polymorph.name'),
    school: i18n.global.t('spells.schools.transmutation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.true_polymorph_1'),
      i18n.global.t('spells.components.true_polymorph_2'),
      i18n.global.t('spells.components.true_polymorph_3'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: `6 ${i18n.global.t('general_labels.squares')}`,
    duration: {
      description: `${i18n.global.t('durations.concentration')} 1 ${i18n.global.t(
        'durations.hour',
      )}`,
    },
    description: i18n.global.tm('spells.level_9.true_polymorph.description'),
    descriptionList: i18n.global.tm('spells.level_9.true_polymorph.description_list'),
  },

  {
    id: 'true-resurrection',
    name: i18n.global.t('spells.level_9.true_resurrection.name'),
    school: i18n.global.t('spells.schools.necromancy'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.true_resurrection'),
    ],
    castingTime: `1 ${i18n.global.t('durations.hour')}`,
    range: i18n.global.t('general_labels.touch'),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_9.true_resurrection.description'),
  },

  {
    id: 'weird',
    name: i18n.global.t('spells.level_9.weird.name'),
    school: i18n.global.t('spells.schools.illusion'),
    damage: { description: i18n.global.t('spells.general_descriptions.weird') },
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: `24 ${i18n.global.t('general_labels.squares')}`,
    duration: {
      description: `${i18n.global.t('durations.concentration')} 1 ${i18n.global.t(
        'durations.minute',
      )}`,
    },
    description: i18n.global.tm('spells.level_9.weird.description'),
  },

  {
    id: 'wish',
    name: i18n.global.t('spells.level_9.wish.name'),
    school: i18n.global.t('spells.schools.conjuration'),
    components: [i18n.global.t('spells.components.verbal')],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.self'),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_9.wish.description'),
    descriptionList: i18n.global.tm('spells.level_9.wish.description_list'),
    descriptionAfter: i18n.global.tm('spells.level_9.wish.description_after'),
  },
];

export default level9;
