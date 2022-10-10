import { useI18n } from 'vue-i18n';

const { t } = useI18n();

const level8 = [
  {
    id: 'animal-shapes',
    name: t('spells.level_8.animal_shapes.name'),
    school: t('spells.schools.transmutation'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `6 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 24 ${t('durations.hours')}`,
    },
    description: t('spells.level_8.animal_shapes.description'),
  },

  {
    id: 'antimagic-field',
    name: t('spells.level_8.antimagic_field.name'),
    school: t('spells.schools.abjuration'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.antimagic_field'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: {
      description: `${t('general_labels.self')} (2 ${t('damage_types.sphere')})`,
    },
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.hour')}`,
    },
    description: t('spells.level_8.antimagic_field.description'),
    descriptionList: t('spells.level_8.antimagic_field.description_list'),
  },

  {
    id: 'antipathy-or-sympathy',
    name: t('spells.level_8.antipathy_or_sympathy.name'),
    school: t('spells.schools.enchantment'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.antipathy_or_sympathy_1'),
      t('spells.components.antipathy_or_sympathy_2'),
    ],
    castingTime: `1 ${t('durations.hour')}`,
    range: `12 ${t('general_labels.squares')}`,
    duration: `10 ${t('durations.days')}`,
    description: t('spells.level_8.antipathy_or_sympathy.description'),
    descriptionList: t('spells.level_8.antipathy_or_sympathy.description_list'),
  },

  {
    id: 'clone',
    name: t('spells.level_8.clone.name'),
    school: t('spells.schools.necromancy'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.clone_1'),
      t('spells.components.clone_2'),
    ],
    castingTime: `1 ${t('durations.hour')}`,
    range: t('general_labels.touch'),
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_8.clone.description'),
  },

  {
    id: 'control-weather',
    name: t('spells.level_8.control_weather.name'),
    school: t('spells.schools.transmutation'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.control_weather_1'),
      t('spells.components.control_weather_2'),
    ],
    castingTime: `10 ${t('durations.minutes')}`,
    range: {
      description: `${t('general_labels.self')} (5 ${t('general_labels.mile')} ${t(
        'general_labels.or',
      )} 8 ${t('general_labels.kilometer')} ${t('general_labels.radius')})`,
    },
    duration: {
      description: `${t('durations.concentration')} 8 ${t('durations.hours')}`,
    },
    description: t('spells.level_8.control_weather.description'),
    descriptionList: t('spells.level_8.control_weather.description_list'),
  },

  {
    id: 'demiplane',
    name: t('spells.level_8.demiplane.name'),
    school: t('spells.schools.conjuration'),
    components: [t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `6 ${t('general_labels.squares')}`,
    duration: `1 ${t('durations.hour')}`,
    description: t('spells.level_8.demiplane.description'),
  },

  {
    id: 'dominate-monster',
    name: t('spells.level_8.dominate_monster.name'),
    school: t('spells.schools.enchantment'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `12 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.hour')}`,
    },
    description: t('spells.level_8.dominate_monster.description'),
  },

  {
    id: 'earthquake',
    name: t('spells.level_8.earthquake.name'),
    school: t('spells.schools.evocation'),
    damage: { description: t('spells.general_descriptions.earthquake') },
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.earthquake_1'),
      t('spells.components.earthquake_2'),
      t('spells.components.earthquake_3'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `100 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.minute')}`,
    },
    description: t('spells.level_8.earthquake.description'),
    descriptionList: t('spells.level_8.earthquake.description_list'),
  },

  {
    id: 'feeblemind',
    name: t('spells.level_8.feeblemind.name'),
    school: t('spells.schools.enchantment'),
    damage: { description: t('spells.general_descriptions.feeblemind') },
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.feeblemind'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `30 ${t('general_labels.squares')}`,
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_8.feeblemind.description'),
  },

  {
    id: 'glibness',
    name: t('spells.level_8.glibness.name'),
    school: t('spells.schools.transmutation'),
    components: [t('spells.components.verbal')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.self'),
    duration: `1 ${t('durations.hour')}`,
    description: t('spells.level_8.glibness.description'),
  },

  {
    id: 'holy-aura',
    name: t('spells.level_8.holy_aura.name'),
    school: t('spells.schools.abjuration'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.holy_aura'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.self'),
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.minute')}`,
    },
    description: t('spells.level_8.holy_aura.description'),
  },

  {
    id: 'incendiary-cloud',
    name: t('spells.level_8.incendiary_cloud.name'),
    school: t('spells.schools.conjuration'),
    damage: {
      description: t('spells.general_descriptions.incendiary_cloud'),
    },
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `30 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.minute')}`,
    },
    description: t('spells.level_8.incendiary_cloud.description'),
  },

  {
    id: 'maze',
    name: t('spells.level_8.maze.name'),
    school: t('spells.schools.conjuration'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `12 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 10 ${t('durations.minutes')}`,
    },
    description: t('spells.level_8.maze.description'),
  },

  {
    id: 'mind-blank',
    name: t('spells.level_8.mind_blank.name'),
    school: t('spells.schools.abjuration'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.touch'),
    duration: `24 ${t('durations.hours')}`,
    description: t('spells.level_8.mind_blank.description'),
  },

  {
    id: 'power-word-stun',
    name: t('spells.level_8.power_word_stun.name'),
    school: t('spells.schools.enchantment'),
    components: [t('spells.components.verbal')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `12 ${t('general_labels.squares')}`,
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_8.power_word_stun.description'),
  },

  {
    id: 'sunburst',
    name: t('spells.level_8.sunburst.name'),
    school: t('spells.schools.evocation'),
    damage: { description: t('spells.general_descriptions.sunburst') },
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.sunburst_1'),
      t('spells.components.sunburst_2'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `30 ${t('general_labels.squares')}`,
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_8.sunburst.description'),
  },
];

export default level8;
