import i18n from '@/i18n';

import type { Spell } from '@/global-types';

const level4: Spell[] = [
  {
    id: 'arcane-eye',
    name: i18n.global.t('spells.level_4.arcane_eye.name'),
    level: 'level4',
    school: i18n.global.t('spells.schools.divination'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.arcane_eye'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 6),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.hour',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_4.arcane_eye.description'),
  },

  {
    id: 'banishment',
    name: i18n.global.t('spells.level_4.banishment.name'),
    level: 'level4',
    school: i18n.global.t('spells.schools.abjuration'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.banishment'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 12),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_4.banishment.description'),
  },

  {
    id: 'black-tentacles',
    name: i18n.global.t('spells.level_4.black_tentacles.name'),
    level: 'level4',
    school: i18n.global.t('spells.schools.conjuration'),
    damage: {
      description: `3d6 ${i18n.global.t('damage_types.bludgeoning')} ${i18n.global.t(
        'spells.general_descriptions.black_tentacles',
      )}`,
    },
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.black_tentacles'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 18),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_4.black_tentacles.description'),
  },

  {
    id: 'blight',
    name: i18n.global.t('spells.level_4.blight.name'),
    level: 'level4',
    school: i18n.global.t('spells.schools.necromancy'),
    damage: `8d8 ${i18n.global.t('damage_types.necrotic')}`,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 6),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_4.blight.description'),
  },

  {
    id: 'compulsion',
    name: i18n.global.t('spells.level_4.compulsion.name'),
    level: 'level4',
    school: i18n.global.t('spells.schools.enchantment'),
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
    description: i18n.global.tm('spells.level_4.compulsion.description'),
  },

  {
    id: 'confusion',
    name: i18n.global.t('spells.level_4.confusion.name'),
    level: 'level4',
    school: i18n.global.t('spells.schools.enchantment'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.confusion'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 18),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_4.confusion.description'),
    descriptionList: i18n.global.tm('spells.level_4.confusion.description_list'),
    descriptionAfter: i18n.global.tm('spells.level_4.confusion.description_after'),
  },

  {
    id: 'conjure-minor-elementals',
    name: i18n.global.t('spells.level_4.conjure_minor_elementals.name'),
    level: 'level4',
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
    description: i18n.global.tm('spells.level_4.conjure_minor_elementals.description'),
    descriptionList: i18n.global.tm('spells.level_4.conjure_minor_elementals.description_list'),
    descriptionAfter: i18n.global.tm('spells.level_4.conjure_minor_elementals.description_after'),
  },

  {
    id: 'conjure-woodland-beings',
    name: i18n.global.t('spells.level_4.conjure_woodland_beings.name'),
    level: 'level4',
    school: i18n.global.t('spells.schools.conjuration'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.conjure_woodland_beings'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 12),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.hour',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_4.conjure_woodland_beings.description'),
    descriptionList: i18n.global.tm('spells.level_4.conjure_woodland_beings.description_list'),
    descriptionAfter: i18n.global.tm('spells.level_4.conjure_woodland_beings.description_after'),
  },

  {
    id: 'control-water',
    name: i18n.global.t('spells.level_4.control_water.name'),
    level: 'level4',
    school: i18n.global.t('spells.schools.transmutation'),
    damage: {
      description: `2d8 ${i18n.global.t('damage_types.bludgeoning')} ${i18n.global.t(
        'spells.general_descriptions.control_water',
      )}`,
    },
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.control_water_1'),
      i18n.global.t('spells.components.control_water_2'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 60),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        10,
      )}`,
    },
    description: i18n.global.tm('spells.level_4.control_water.description'),
    descriptionList: i18n.global.tm('spells.level_4.control_water.description_list'),
  },

  {
    id: 'death-ward',
    name: i18n.global.t('spells.level_4.death_ward.name'),
    level: 'level4',
    school: i18n.global.t('spells.schools.abjuration'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.touch'),
    duration: i18n.global.t('durations.hour', 8),
    description: i18n.global.tm('spells.level_4.death_ward.description'),
  },

  {
    id: 'dimension-door',
    name: i18n.global.t('spells.level_4.dimension_door.name'),
    level: 'level4',
    school: i18n.global.t('spells.schools.conjuration'),
    components: [i18n.global.t('spells.components.verbal')],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 100),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_4.dimension_door.description'),
  },

  {
    id: 'divination',
    name: i18n.global.t('spells.level_4.divination.name'),
    level: 'level4',
    school: i18n.global.t('spells.schools.divination'),
    ritual: true,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.divination'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.self'),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_4.divination.description'),
  },

  {
    id: 'dominate-beast',
    name: i18n.global.t('spells.level_4.dominate_beast.name'),
    level: 'level4',
    school: i18n.global.t('spells.schools.enchantment'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 12),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_4.dominate_beast.description'),
  },

  {
    id: 'fabricate',
    name: i18n.global.t('spells.level_4.fabricate.name'),
    level: 'level4',
    school: i18n.global.t('spells.schools.transmutation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: i18n.global.t('durations.minute', 10),
    range: i18n.global.t('general_labels.square', 24),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_4.fabricate.description'),
  },

  {
    id: 'faithful-hound',
    name: i18n.global.t('spells.level_4.faithful_hound.name'),
    level: 'level4',
    school: i18n.global.t('spells.schools.conjuration'),
    damage: `4d8 ${i18n.global.t('damage_types.piercing')}`,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.faithful_hound_1'),
      i18n.global.t('spells.components.faithful_hound_2'),
      i18n.global.t('spells.components.faithful_hound_3'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 6),
    duration: i18n.global.t('durations.hour', 8),
    description: i18n.global.tm('spells.level_4.faithful_hound.description'),
  },

  {
    id: 'fire-shield',
    name: i18n.global.t('spells.level_4.fire_shield.name'),
    level: 'level4',
    school: i18n.global.t('spells.schools.evocation'),
    damage: {
      description: `2d8 ${i18n.global.t('spells.general_descriptions.fire_shield')}`,
    },
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.fire_shield'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.self'),
    duration: i18n.global.t('durations.minute', 10),
    description: i18n.global.tm('spells.level_4.fire_shield.description'),
  },

  {
    id: 'freedom-of-movement',
    name: i18n.global.t('spells.level_4.freedom_of_movement.name'),
    level: 'level4',
    school: i18n.global.t('spells.schools.abjuration'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.freedom_of_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.touch'),
    duration: i18n.global.t('durations.hour', 1),
    description: i18n.global.tm('spells.level_4.freedom_of_movement.description'),
  },

  {
    id: 'giant-insect',
    name: i18n.global.t('spells.level_4.giant_insect.name'),
    level: 'level4',
    school: i18n.global.t('spells.schools.transmutation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 6),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        10,
      )}`,
    },
    description: i18n.global.tm('spells.level_4.giant_insect.description'),
  },

  {
    id: 'greater-invisibility',
    name: i18n.global.t('spells.level_4.greater_invisibility.name'),
    level: 'level4',
    school: i18n.global.t('spells.schools.illusion'),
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
    description: i18n.global.tm('spells.level_4.greater_invisibility.description'),
  },

  {
    id: 'guardian-of-faith',
    name: i18n.global.t('spells.level_4.guardian_of_faith.name'),
    level: 'level4',
    school: i18n.global.t('spells.schools.conjuration'),
    damage: {
      description: i18n.global.t('spells.general_descriptions.guardian_of_faith'),
    },
    components: [i18n.global.t('spells.components.verbal')],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 6),
    duration: i18n.global.t('durations.hour', 8),
    description: i18n.global.tm('spells.level_4.guardian_of_faith.description'),
  },

  {
    id: 'hallucinatory-terrain',
    name: i18n.global.t('spells.level_4.hallucinatory_terrain.name'),
    level: 'level4',
    school: i18n.global.t('spells.schools.illusion'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.hallucinatory_terrain_1'),
      i18n.global.t('spells.components.hallucinatory_terrain_2'),
      i18n.global.t('spells.components.hallucinatory_terrain_3'),
    ],
    castingTime: i18n.global.t('durations.minute', 10),
    range: i18n.global.t('general_labels.square', 60),
    duration: i18n.global.t('durations.hour', 24),
    description: i18n.global.tm('spells.level_4.hallucinatory_terrain.description'),
  },

  {
    id: 'ice-storm',
    name: i18n.global.t('spells.level_4.ice_storm.name'),
    level: 'level4',
    school: i18n.global.t('spells.schools.evocation'),
    damage: {
      description: i18n.global.t('spells.general_descriptions.ice_storm'),
    },
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.ice_storm_1'),
      i18n.global.t('spells.components.ice_storm_2'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 60),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_4.ice_storm.description'),
  },

  {
    id: 'locate-creature',
    name: i18n.global.t('spells.level_4.locate_creature.name'),
    level: 'level4',
    school: i18n.global.t('spells.schools.divination'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.locate_creature'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.self'),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.hour',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_4.locate_creature.description'),
  },

  {
    id: 'phantasmal-killer',
    name: i18n.global.t('spells.level_4.phantasmal_killer.name'),
    level: 'level4',
    school: i18n.global.t('spells.schools.illusion'),
    damage: {
      description: i18n.global.t('spells.general_descriptions.phantasmal_killer'),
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
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_4.phantasmal_killer.description'),
  },

  {
    id: 'polymorph',
    name: i18n.global.t('spells.level_4.polymorph.name'),
    level: 'level4',
    school: i18n.global.t('spells.schools.transmutation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.polymorph'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 12),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.hour',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_4.polymorph.description'),
  },

  {
    id: 'private-sanctum',
    name: i18n.global.t('spells.level_4.private_sanctum.name'),
    level: 'level4',
    school: i18n.global.t('spells.schools.abjuration'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.private_sanctum_1'),
      i18n.global.t('spells.components.private_sanctum_2'),
      i18n.global.t('spells.components.private_sanctum_3'),
      i18n.global.t('spells.components.private_sanctum_4'),
    ],
    castingTime: i18n.global.t('durations.minute', 10),
    range: i18n.global.t('general_labels.square', 24),
    duration: i18n.global.t('durations.hour', 24),
    description: i18n.global.tm('spells.level_4.private_sanctum.description'),
    descriptionList: i18n.global.tm('spells.level_4.private_sanctum.description_list'),
    descriptionAfter: i18n.global.tm('spells.level_4.private_sanctum.description_after'),
  },

  {
    id: 'resilient-sphere',
    name: i18n.global.t('spells.level_4.resilient_sphere.name'),
    level: 'level4',
    school: i18n.global.t('spells.schools.evocation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.resilient_sphere'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 6),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_4.resilient_sphere.description'),
  },

  {
    id: 'secret-chest',
    name: i18n.global.t('spells.level_4.secret_chest.name'),
    level: 'level4',
    school: i18n.global.t('spells.schools.conjuration'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.secret_chest'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.touch'),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_4.secret_chest.description'),
  },

  {
    id: 'stone-shape',
    name: i18n.global.t('spells.level_4.stone_shape.name'),
    level: 'level4',
    school: i18n.global.t('spells.schools.transmutation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.stone_shape'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.touch'),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_4.stone_shape.description'),
  },

  {
    id: 'stoneskin',
    name: i18n.global.t('spells.level_4.stoneskin.name'),
    level: 'level4',
    school: i18n.global.t('spells.schools.abjuration'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.stoneskin'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.touch'),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.hour',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_4.stoneskin.description'),
  },

  {
    id: 'wall-of-fire',
    name: i18n.global.t('spells.level_4.wall_of_fire.name'),
    level: 'level4',
    school: i18n.global.t('spells.schools.evocation'),
    damage: {
      description: `5d8 ${i18n.global.t('damage_types.fire')} ${i18n.global.t(
        'spells.general_descriptions.per_turn',
      )}`,
    },
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.wall_of_fire'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 24),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_4.wall_of_fire.description'),
  },
];

export default level4;
