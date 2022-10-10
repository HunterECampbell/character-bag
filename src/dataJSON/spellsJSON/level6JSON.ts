import { useI18n } from 'vue-i18n';

const { t } = useI18n();

const level6 = [
  {
    id: 'blade-barrier',
    name: t('spells.level_6.blade_barrier.name'),
    school: t('spells.schools.evocation'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `18 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 10 ${t('durations.minutes')}`,
    },
    description: t('spells.level_6.blade_barrier.description'),
  },

  {
    id: 'chain-lightning',
    name: t('spells.level_6.chain_lightning.name'),
    school: t('spells.schools.evocation'),
    damage: `10d8 ${t('damage_types.lightning')}`,
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.chain_lightning_1'),
      t('spells.components.chain_lightning_2'),
      t('spells.components.chain_lightning_3'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `30 ${t('general_labels.squares')}`,
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_6.chain_lightning.description'),
  },

  {
    id: 'circle-of-death',
    name: t('spells.level_6.circle_of_death.name'),
    school: t('spells.schools.necromancy'),
    damage: `8d6 ${t('damage_types.necrotic')}`,
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.circle_of_death'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `30 ${t('general_labels.squares')}`,
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_6.circle_of_death.description'),
  },

  {
    id: 'conjure-fey',
    name: t('spells.level_6.conjure_fey.name'),
    school: t('spells.schools.conjuration'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('durations.minute')}`,
    range: `18 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.hour')}`,
    },
    description: t('spells.level_6.conjure_fey.description'),
  },

  {
    id: 'contingency',
    name: t('spells.level_6.contingency.name'),
    school: t('spells.schools.evocation'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.contingency'),
    ],
    castingTime: `10 ${t('durations.minutes')}`,
    range: t('general_labels.self'),
    duration: `10 ${t('durations.days')}`,
    description: t('spells.level_6.contingency.description'),
  },

  {
    id: 'create-undead',
    name: t('spells.level_6.create_undead.name'),
    school: t('spells.schools.necromancy'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.create_undead'),
    ],
    castingTime: `1 ${t('durations.minute')}`,
    range: `2 ${t('general_labels.squares')}`,
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_6.create_undead.description'),
  },

  {
    id: 'disintegrate',
    name: t('spells.level_6.disintegrate.name'),
    school: t('spells.schools.transmutation'),
    damage: `10d6 + 40 ${t('damage_types.force')}`,
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.disintegrate_1'),
      t('spells.components.disintegrate_2'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `12 ${t('general_labels.squares')}`,
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_6.disintegrate.description'),
  },

  {
    id: 'eyebite',
    name: t('spells.level_6.eyebite.name'),
    school: t('spells.schools.necromancy'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.self'),
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.minute')}`,
    },
    description: t('spells.level_6.eyebite.description'),
    descriptionList: t('spells.level_6.eyebite.description_list'),
  },

  {
    id: 'find-the-path',
    name: t('spells.level_6.find_the_path.name'),
    school: t('spells.schools.divination'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.find_the_path_1'),
      t('spells.components.find_the_path_2'),
    ],
    castingTime: `1 ${t('durations.minute')}`,
    range: t('general_labels.self'),
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.day')}`,
    },
    description: t('spells.level_6.find_the_path.description'),
  },

  {
    id: 'flesh-to-stone',
    name: t('spells.level_6.flesh_to_stone.name'),
    school: t('spells.schools.transmutation'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.flesh_to_stone'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `12 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.minute')}`,
    },
    description: t('spells.level_6.flesh_to_stone.description'),
  },

  {
    id: 'forbiddance',
    name: t('spells.level_6.forbiddance.name'),
    school: t('spells.schools.abjuration'),
    ritual: true,
    damage: { description: t('spells.general_descriptions.forbiddance') },
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.forbiddance_1'),
      t('spells.components.forbiddance_2'),
      t('spells.components.forbiddance_3'),
    ],
    castingTime: `10 ${t('durations.minutes')}`,
    range: t('general_labels.touch'),
    duration: `1 ${t('durations.day')}`,
    description: t('spells.level_6.forbiddance.description'),
  },

  {
    id: 'freezing-sphere',
    name: t('spells.level_6.freezing_sphere.name'),
    school: t('spells.schools.evocation'),
    damage: `10d6 ${t('damage_types.cold')}`,
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.freezing_sphere'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `60 ${t('general_labels.squares')}`,
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_6.freezing_sphere.description'),
  },

  {
    id: 'globe-of-invulnerability',
    name: t('spells.level_6.globe_of_invulnerability.name'),
    school: t('spells.schools.abjuration'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.globe_of_invulnerability'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: {
      description: `${t('general_labels.self')} (2 ${t('general_labels.square')} ${t(
        'general_labels.radius',
      )})`,
    },
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.minute')}`,
    },
    description: t('spells.level_6.globe_of_invulnerability.description'),
  },

  {
    id: 'guards-and-wards',
    name: t('spells.level_6.guards_and_wards.name'),
    school: t('spells.schools.abjuration'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.guards_and_wards_1'),
      t('spells.components.guards_and_wards_2'),
      t('spells.components.guards_and_wards_3'),
      t('spells.components.guards_and_wards_4'),
      t('spells.components.guards_and_wards_5'),
    ],
    castingTime: `10 ${t('durations.minutes')}`,
    range: t('general_labels.touch'),
    duration: `24 ${t('durations.hours')}`,
    description: t('spells.level_6.guards_and_wards.description'),
    descriptionList: t('spells.level_6.guards_and_wards.description_list'),
    descriptionAfter: t('spells.level_6.guards_and_wards.description_after'),
  },

  {
    id: 'harm',
    name: t('spells.level_6.harm.name'),
    school: t('spells.schools.necromancy'),
    damage: {
      description: `14d6 ${t('damage_types.necrotic')} ${t('spells.general_descriptions.harm')}`,
    },
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `12 ${t('general_labels.squares')}`,
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_6.harm.description'),
  },

  {
    id: 'heal',
    name: t('spells.level_6.heal.name'),
    school: t('spells.schools.evocation'),
    healing: {
      description: `70 ${t('general_labels.hp')} ${t('spells.general_descriptions.heal')}`,
    },
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `12 ${t('general_labels.squares')}`,
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_6.heal.description'),
  },

  {
    id: 'heroes-feast',
    name: t('spells.level_6.heroes_feast.name'),
    school: t('spells.schools.conjuration'),
    healing: {
      description: t('spells.general_descriptions.heroes_feast'),
    },
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.heroes_feast'),
    ],
    castingTime: `10 ${t('durations.minutes')}`,
    range: `6 ${t('general_labels.squares')}`,
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_6.heroes_feast.description'),
  },

  {
    id: 'instant-summons',
    name: t('spells.level_6.instant_summons.name'),
    school: t('spells.schools.conjuration'),
    ritual: true,
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.instant_summons'),
    ],
    castingTime: `1 ${t('durations.minute')}`,
    range: t('general_labels.touch'),
    duration: t('durations.until_dispelled'),
    description: t('spells.level_6.instant_summons.description'),
  },

  {
    id: 'magic-jar',
    name: t('spells.level_6.magic_jar.name'),
    school: t('spells.schools.necromancy'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.magic_jar'),
    ],
    castingTime: `1 ${t('durations.minute')}`,
    range: t('general_labels.self'),
    duration: t('durations.until_dispelled'),
    description: t('spells.level_6.magic_jar.description'),
  },

  {
    id: 'mass-suggestion',
    name: t('spells.level_6.mass_suggestion.name'),
    school: t('spells.schools.enchantment'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.mass_suggestion_1'),
      t('spells.components.mass_suggestion_2'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `12 ${t('general_labels.squares')}`,
    duration: `24 ${t('durations.hours')}`,
    description: t('spells.level_6.mass_suggestion.description'),
  },

  {
    id: 'move-earth',
    name: t('spells.level_6.move_earth.name'),
    school: t('spells.schools.transmutation'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.move_earth_1'),
      t('spells.components.move_earth_2'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `24 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 2 ${t('durations.hours')}`,
    },
    description: t('spells.level_6.move_earth.description'),
  },

  {
    id: 'planar-ally',
    name: t('spells.level_6.planar_ally.name'),
    school: t('spells.schools.conjuration'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `10 ${t('durations.minutes')}`,
    range: `12 ${t('general_labels.squares')}`,
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_6.planar_ally.description'),
  },

  {
    id: 'programmed-illusion',
    name: t('spells.level_6.programmed_illusion.name'),
    school: t('spells.schools.illusion'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.programmed_illusion_1'),
      t('spells.components.programmed_illusion_2'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `24 ${t('general_labels.squares')}`,
    duration: t('durations.until_dispelled'),
    description: t('spells.level_6.programmed_illusion.description'),
  },

  {
    id: 'sunbeam',
    name: t('spells.level_6.sunbeam.name'),
    school: t('spells.schools.evocation'),
    damage: { description: t('spells.general_descriptions.sunbeam') },
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.sunbeam'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: {
      description: `${t('general_labels.self')} (12 ${t('damage_types.line')})`,
    },
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.minute')}`,
    },
    description: t('spells.level_6.sunbeam.description'),
  },

  {
    id: 'transport-via-plants',
    name: t('spells.level_6.transport_via_plants.name'),
    school: t('spells.schools.conjuration'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `2 ${t('general_labels.squares')}`,
    duration: `1 ${t('durations.round')}`,
    description: t('spells.level_6.transport_via_plants.description'),
  },

  {
    id: 'true-seeing',
    name: t('spells.level_6.true_seeing.name'),
    school: t('spells.schools.divination'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.true_seeing'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.touch'),
    duration: `1 ${t('durations.hour')}`,
    description: t('spells.level_6.true_seeing.description'),
  },

  {
    id: 'wall-of-ice',
    name: t('spells.level_6.wall_of_ice.name'),
    school: t('spells.schools.evocation'),
    damage: { description: t('spells.general_descriptions.wall_of_ice') },
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.wall_of_ice'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `24 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 10 ${t('durations.minutes')}`,
    },
    description: t('spells.level_6.wall_of_ice.description'),
  },

  {
    id: 'wall-of-thorns',
    name: t('spells.level_6.wall_of_thorns.name'),
    school: t('spells.schools.conjuration'),
    damage: {
      description: t('spells.general_descriptions.wall_of_thorns'),
    },
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.wall_of_thorns'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `24 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 10 ${t('durations.minutes')}`,
    },
    description: t('spells.level_6.wall_of_thorns.description'),
  },

  {
    id: 'wind-walk',
    name: t('spells.level_6.wind_walk.name'),
    school: t('spells.schools.transmutation'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.wind_walk_1'),
      t('spells.components.wind_walk_2'),
    ],
    castingTime: `1 ${t('durations.minute')}`,
    range: `6 ${t('general_labels.squares')}`,
    duration: `8 ${t('durations.hours')}`,
    description: t('spells.level_6.wind_walk.description'),
  },

  {
    id: 'word-of-recall',
    name: t('spells.level_6.word_of_recall.name'),
    school: t('spells.schools.conjuration'),
    components: [t('spells.components.verbal')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `1 ${t('general_labels.square')}`,
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_6.word_of_recall.description'),
  },
];

export default level6;
