import i18n from '@/i18n';

import type { Spell } from '@/global-types';

const level6: Spell[] = [
  {
    id: 'blade-barrier',
    name: i18n.global.t('spells.level_6.blade_barrier.name'),
    level: 'level6',
    school: i18n.global.t('spells.schools.evocation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 18),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        10,
      )}`,
    },
    description: i18n.global.tm('spells.level_6.blade_barrier.description'),
  },

  {
    id: 'chain-lightning',
    name: i18n.global.t('spells.level_6.chain_lightning.name'),
    level: 'level6',
    school: i18n.global.t('spells.schools.evocation'),
    damage: `10d8 ${i18n.global.t('damage_types.lightning')}`,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.chain_lightning_1'),
      i18n.global.t('spells.components.chain_lightning_2'),
      i18n.global.t('spells.components.chain_lightning_3'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 30),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_6.chain_lightning.description'),
  },

  {
    id: 'circle-of-death',
    name: i18n.global.t('spells.level_6.circle_of_death.name'),
    level: 'level6',
    school: i18n.global.t('spells.schools.necromancy'),
    damage: `8d6 ${i18n.global.t('damage_types.necrotic')}`,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.circle_of_death'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 30),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_6.circle_of_death.description'),
  },

  {
    id: 'conjure-fey',
    name: i18n.global.t('spells.level_6.conjure_fey.name'),
    level: 'level6',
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
    description: i18n.global.tm('spells.level_6.conjure_fey.description'),
  },

  {
    id: 'contingency',
    name: i18n.global.t('spells.level_6.contingency.name'),
    level: 'level6',
    school: i18n.global.t('spells.schools.evocation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.contingency'),
    ],
    castingTime: i18n.global.t('durations.minute', 10),
    range: i18n.global.t('general_labels.self'),
    duration: i18n.global.t('durations.day', 10),
    description: i18n.global.tm('spells.level_6.contingency.description'),
  },

  {
    id: 'create-undead',
    name: i18n.global.t('spells.level_6.create_undead.name'),
    level: 'level6',
    school: i18n.global.t('spells.schools.necromancy'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.create_undead'),
    ],
    castingTime: i18n.global.t('durations.minute', 1),
    range: i18n.global.t('general_labels.square', 2),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_6.create_undead.description'),
  },

  {
    id: 'disintegrate',
    name: i18n.global.t('spells.level_6.disintegrate.name'),
    level: 'level6',
    school: i18n.global.t('spells.schools.transmutation'),
    damage: `10d6 + 40 ${i18n.global.t('damage_types.force')}`,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.disintegrate_1'),
      i18n.global.t('spells.components.disintegrate_2'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 12),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_6.disintegrate.description'),
  },

  {
    id: 'eyebite',
    name: i18n.global.t('spells.level_6.eyebite.name'),
    level: 'level6',
    school: i18n.global.t('spells.schools.necromancy'),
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
    description: i18n.global.tm('spells.level_6.eyebite.description'),
    descriptionList: i18n.global.tm('spells.level_6.eyebite.description_list'),
  },

  {
    id: 'find-the-path',
    name: i18n.global.t('spells.level_6.find_the_path.name'),
    level: 'level6',
    school: i18n.global.t('spells.schools.divination'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.find_the_path_1'),
      i18n.global.t('spells.components.find_the_path_2'),
    ],
    castingTime: i18n.global.t('durations.minute', 1),
    range: i18n.global.t('general_labels.self'),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.day',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_6.find_the_path.description'),
  },

  {
    id: 'flesh-to-stone',
    name: i18n.global.t('spells.level_6.flesh_to_stone.name'),
    level: 'level6',
    school: i18n.global.t('spells.schools.transmutation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.flesh_to_stone'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 12),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_6.flesh_to_stone.description'),
  },

  {
    id: 'forbiddance',
    name: i18n.global.t('spells.level_6.forbiddance.name'),
    level: 'level6',
    school: i18n.global.t('spells.schools.abjuration'),
    ritual: true,
    damage: { description: i18n.global.t('spells.general_descriptions.forbiddance') },
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.forbiddance_1'),
      i18n.global.t('spells.components.forbiddance_2'),
      i18n.global.t('spells.components.forbiddance_3'),
    ],
    castingTime: i18n.global.t('durations.minute', 10),
    range: i18n.global.t('general_labels.touch'),
    duration: i18n.global.t('durations.day', 1),
    description: i18n.global.tm('spells.level_6.forbiddance.description'),
  },

  {
    id: 'freezing-sphere',
    name: i18n.global.t('spells.level_6.freezing_sphere.name'),
    level: 'level6',
    school: i18n.global.t('spells.schools.evocation'),
    damage: `10d6 ${i18n.global.t('damage_types.cold')}`,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.freezing_sphere'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 60),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_6.freezing_sphere.description'),
  },

  {
    id: 'globe-of-invulnerability',
    name: i18n.global.t('spells.level_6.globe_of_invulnerability.name'),
    level: 'level6',
    school: i18n.global.t('spells.schools.abjuration'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.globe_of_invulnerability'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: {
      description: `${i18n.global.t('general_labels.self')} (${i18n.global.t(
        'general_labels.square',
        2,
      )} ${i18n.global.t('general_labels.radius')})`,
    },
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_6.globe_of_invulnerability.description'),
  },

  {
    id: 'guards-and-wards',
    name: i18n.global.t('spells.level_6.guards_and_wards.name'),
    level: 'level6',
    school: i18n.global.t('spells.schools.abjuration'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.guards_and_wards_1'),
      i18n.global.t('spells.components.guards_and_wards_2'),
      i18n.global.t('spells.components.guards_and_wards_3'),
      i18n.global.t('spells.components.guards_and_wards_4'),
      i18n.global.t('spells.components.guards_and_wards_5'),
    ],
    castingTime: i18n.global.t('durations.minute', 10),
    range: i18n.global.t('general_labels.touch'),
    duration: i18n.global.t('durations.hour', 24),
    description: i18n.global.tm('spells.level_6.guards_and_wards.description'),
    descriptionList: i18n.global.tm('spells.level_6.guards_and_wards.description_list'),
    descriptionAfter: i18n.global.tm('spells.level_6.guards_and_wards.description_after'),
  },

  {
    id: 'harm',
    name: i18n.global.t('spells.level_6.harm.name'),
    level: 'level6',
    school: i18n.global.t('spells.schools.necromancy'),
    damage: {
      description: `14d6 ${i18n.global.t('damage_types.necrotic')} ${i18n.global.t(
        'spells.general_descriptions.harm',
      )}`,
    },
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 12),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_6.harm.description'),
  },

  {
    id: 'heal',
    name: i18n.global.t('spells.level_6.heal.name'),
    level: 'level6',
    school: i18n.global.t('spells.schools.evocation'),
    healing: {
      description: `70 ${i18n.global.t('general_labels.hp')} ${i18n.global.t(
        'spells.general_descriptions.heal',
      )}`,
    },
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 12),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_6.heal.description'),
  },

  {
    id: 'heroes-feast',
    name: i18n.global.t('spells.level_6.heroes_feast.name'),
    level: 'level6',
    school: i18n.global.t('spells.schools.conjuration'),
    healing: {
      description: i18n.global.t('spells.general_descriptions.heroes_feast'),
    },
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.heroes_feast'),
    ],
    castingTime: i18n.global.t('durations.minute', 10),
    range: i18n.global.t('general_labels.square', 6),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_6.heroes_feast.description'),
  },

  {
    id: 'instant-summons',
    name: i18n.global.t('spells.level_6.instant_summons.name'),
    level: 'level6',
    school: i18n.global.t('spells.schools.conjuration'),
    ritual: true,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.instant_summons'),
    ],
    castingTime: i18n.global.t('durations.minute', 1),
    range: i18n.global.t('general_labels.touch'),
    duration: i18n.global.t('durations.until_dispelled'),
    description: i18n.global.tm('spells.level_6.instant_summons.description'),
  },

  {
    id: 'magic-jar',
    name: i18n.global.t('spells.level_6.magic_jar.name'),
    level: 'level6',
    school: i18n.global.t('spells.schools.necromancy'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.magic_jar'),
    ],
    castingTime: i18n.global.t('durations.minute', 1),
    range: i18n.global.t('general_labels.self'),
    duration: i18n.global.t('durations.until_dispelled'),
    description: i18n.global.tm('spells.level_6.magic_jar.description'),
  },

  {
    id: 'mass-suggestion',
    name: i18n.global.t('spells.level_6.mass_suggestion.name'),
    level: 'level6',
    school: i18n.global.t('spells.schools.enchantment'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.mass_suggestion_1'),
      i18n.global.t('spells.components.mass_suggestion_2'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 12),
    duration: i18n.global.t('durations.hour', 24),
    description: i18n.global.tm('spells.level_6.mass_suggestion.description'),
  },

  {
    id: 'move-earth',
    name: i18n.global.t('spells.level_6.move_earth.name'),
    level: 'level6',
    school: i18n.global.t('spells.schools.transmutation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.move_earth_1'),
      i18n.global.t('spells.components.move_earth_2'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 24),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.hour',
        2,
      )}`,
    },
    description: i18n.global.tm('spells.level_6.move_earth.description'),
  },

  {
    id: 'planar-ally',
    name: i18n.global.t('spells.level_6.planar_ally.name'),
    level: 'level6',
    school: i18n.global.t('spells.schools.conjuration'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: i18n.global.t('durations.minute', 10),
    range: i18n.global.t('general_labels.square', 12),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_6.planar_ally.description'),
  },

  {
    id: 'programmed-illusion',
    name: i18n.global.t('spells.level_6.programmed_illusion.name'),
    level: 'level6',
    school: i18n.global.t('spells.schools.illusion'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.programmed_illusion_1'),
      i18n.global.t('spells.components.programmed_illusion_2'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 24),
    duration: i18n.global.t('durations.until_dispelled'),
    description: i18n.global.tm('spells.level_6.programmed_illusion.description'),
  },

  {
    id: 'sunbeam',
    name: i18n.global.t('spells.level_6.sunbeam.name'),
    level: 'level6',
    school: i18n.global.t('spells.schools.evocation'),
    damage: { description: i18n.global.t('spells.general_descriptions.sunbeam') },
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.sunbeam'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: {
      description: `${i18n.global.t('general_labels.self')} (12 ${i18n.global.t(
        'damage_types.line',
      )})`,
    },
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_6.sunbeam.description'),
  },

  {
    id: 'transport-via-plants',
    name: i18n.global.t('spells.level_6.transport_via_plants.name'),
    level: 'level6',
    school: i18n.global.t('spells.schools.conjuration'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 2),
    duration: i18n.global.t('durations.round', 1),
    description: i18n.global.tm('spells.level_6.transport_via_plants.description'),
  },

  {
    id: 'true-seeing',
    name: i18n.global.t('spells.level_6.true_seeing.name'),
    level: 'level6',
    school: i18n.global.t('spells.schools.divination'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.true_seeing'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.touch'),
    duration: i18n.global.t('durations.hour', 1),
    description: i18n.global.tm('spells.level_6.true_seeing.description'),
  },

  {
    id: 'wall-of-ice',
    name: i18n.global.t('spells.level_6.wall_of_ice.name'),
    level: 'level6',
    school: i18n.global.t('spells.schools.evocation'),
    damage: { description: i18n.global.t('spells.general_descriptions.wall_of_ice') },
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.wall_of_ice'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 24),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        10,
      )}`,
    },
    description: i18n.global.tm('spells.level_6.wall_of_ice.description'),
  },

  {
    id: 'wall-of-thorns',
    name: i18n.global.t('spells.level_6.wall_of_thorns.name'),
    level: 'level6',
    school: i18n.global.t('spells.schools.conjuration'),
    damage: {
      description: i18n.global.t('spells.general_descriptions.wall_of_thorns'),
    },
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.wall_of_thorns'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 24),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        10,
      )}`,
    },
    description: i18n.global.tm('spells.level_6.wall_of_thorns.description'),
  },

  {
    id: 'wind-walk',
    name: i18n.global.t('spells.level_6.wind_walk.name'),
    level: 'level6',
    school: i18n.global.t('spells.schools.transmutation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.wind_walk_1'),
      i18n.global.t('spells.components.wind_walk_2'),
    ],
    castingTime: i18n.global.t('durations.minute', 1),
    range: i18n.global.t('general_labels.square', 6),
    duration: i18n.global.t('durations.hour', 8),
    description: i18n.global.tm('spells.level_6.wind_walk.description'),
  },

  {
    id: 'word-of-recall',
    name: i18n.global.t('spells.level_6.word_of_recall.name'),
    level: 'level6',
    school: i18n.global.t('spells.schools.conjuration'),
    components: [i18n.global.t('spells.components.verbal')],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 1),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_6.word_of_recall.description'),
  },
];

export default level6;
