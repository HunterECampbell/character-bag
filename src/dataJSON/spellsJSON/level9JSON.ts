import { useI18n } from 'vue-i18n';

const { t } = useI18n();

const level9 = [
  {
    id: 'astral-projection',
    name: t('spells.level_9.astral_projection.name'),
    school: t('spells.schools.necromancy'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.astral_projection'),
    ],
    castingTime: `1 ${t('durations.hour')}`,
    range: `2 ${t('general_labels.squares')}`,
    duration: {
      description: t('spells.general_descriptions.astral_projection'),
    },
    description: t('spells.level_9.astral_projection.description'),
  },

  {
    id: 'foresight',
    name: t('spells.level_9.foresight.name'),
    school: t('spells.schools.divination'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.foresight'),
    ],
    castingTime: `1 ${t('durations.minute')}`,
    range: t('general_labels.touch'),
    duration: `8 ${t('durations.hours')}`,
    description: t('spells.level_9.foresight.description'),
  },

  {
    id: 'gate',
    name: t('spells.level_9.gate.name'),
    school: t('spells.schools.conjuration'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.gate'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `12 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.minute')}`,
    },
    description: t('spells.level_9.gate.description'),
  },

  {
    id: 'imprisonment',
    name: t('spells.level_9.imprisonment.name'),
    school: t('spells.schools.abjuration'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.imprisonment_1'),
      t('spells.components.imprisonment_2'),
    ],
    castingTime: `1 ${t('durations.minute')}`,
    range: `6 ${t('general_labels.squares')}`,
    duration: t('durations.until_dispelled'),
    description: t('spells.level_9.imprisonment.description'),
    descriptionList: t('spells.level_9.imprisonment.description_list'),
    descriptionAfter: t('spells.level_9.imprisonment.description_after'),
  },

  {
    id: 'mass-heal',
    name: t('spells.level_9.mass_heal.name'),
    school: t('spells.schools.evocation'),
    healing: { description: t('spells.general_descriptions.mass_heal') },
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `12 ${t('general_labels.squares')}`,
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_9.mass_heal.description'),
  },

  {
    id: 'meteor-swarm',
    name: t('spells.level_9.meteor_swarm.name'),
    school: t('spells.schools.evocation'),
    damage: {
      description: `20d6 ${t('damage_types.fire')} ${t('general_labels.and')} 20d6 ${t(
        'damage_types.bludgeoning',
      )}`,
    },
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: {
      description: `1 ${t('general_labels.mile')} ${t('general_labels.or')} 1.5 ${t(
        'general_labels.kilometers',
      )}`,
    },
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_9.meteor_swarm.description'),
  },

  {
    id: 'power-word-kill',
    name: t('spells.level_9.power_word_kill.name'),
    school: t('spells.schools.enchantment'),
    components: [t('spells.components.verbal')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `12 ${t('general_labels.squares')}`,
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_9.power_word_kill.description'),
  },

  {
    id: 'prismatic-wall',
    name: t('spells.level_9.prismatic_wall.name'),
    school: t('spells.schools.abjuration'),
    damage: {
      description: t('spells.general_descriptions.prismatic_wall'),
    },
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `12 ${t('general_labels.squares')}`,
    duration: `10 ${t('durations.minutes')}`,
    description: t('spells.level_9.prismatic_wall.description'),
    descriptionList: t('spells.level_9.prismatic_wall.description_list'),
  },

  {
    id: 'shapechange',
    name: t('spells.level_9.shapechange.name'),
    school: t('spells.schools.transmutation'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.shapechange'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.self'),
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.hour')}`,
    },
    description: t('spells.level_9.shapechange.description'),
  },

  {
    id: 'storm-of-vengeance',
    name: t('spells.level_9.storm_of_vengeance.name'),
    school: t('spells.schools.conjuration'),
    damage: {
      description: t('spells.general_descriptions.storm_of_vengeance'),
    },
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.sight'),
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.minute')}`,
    },
    description: t('spells.level_9.storm_of_vengeance.description'),
    descriptionList: t('spells.level_9.storm_of_vengeance.description_list'),
  },

  {
    id: 'time-stop',
    name: t('spells.level_9.time_stop.name'),
    school: t('spells.schools.transmutation'),
    components: [t('spells.components.verbal')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.self'),
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_9.time_stop.description'),
  },

  {
    id: 'true-polymorph',
    name: t('spells.level_9.true_polymorph.name'),
    school: t('spells.schools.transmutation'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.true_polymorph_1'),
      t('spells.components.true_polymorph_2'),
      t('spells.components.true_polymorph_3'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `6 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.hour')}`,
    },
    description: t('spells.level_9.true_polymorph.description'),
    descriptionList: t('spells.level_9.true_polymorph.description_list'),
  },

  {
    id: 'true-resurrection',
    name: t('spells.level_9.true_resurrection.name'),
    school: t('spells.schools.necromancy'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.true_resurrection'),
    ],
    castingTime: `1 ${t('durations.hour')}`,
    range: t('general_labels.touch'),
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_9.true_resurrection.description'),
  },

  {
    id: 'weird',
    name: t('spells.level_9.weird.name'),
    school: t('spells.schools.illusion'),
    damage: { description: t('spells.general_descriptions.weird') },
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `24 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.minute')}`,
    },
    description: t('spells.level_9.weird.description'),
  },

  {
    id: 'wish',
    name: t('spells.level_9.wish.name'),
    school: t('spells.schools.conjuration'),
    components: [t('spells.components.verbal')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.self'),
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_9.wish.description'),
    descriptionList: t('spells.level_9.wish.description_list'),
    descriptionAfter: t('spells.level_9.wish.description_after'),
  },
];

export default level9;
