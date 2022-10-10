import { useI18n } from 'vue-i18n';

const { t } = useI18n();

const level4 = [
  {
    id: 'arcane-eye',
    name: t('spells.level_4.arcane_eye.name'),
    school: t('spells.schools.divination'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.arcane_eye'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `6 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.hour')}`,
    },
    description: t('spells.level_4.arcane_eye.description'),
  },

  {
    id: 'banishment',
    name: t('spells.level_4.banishment.name'),
    school: t('spells.schools.abjuration'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.banishment'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `12 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.minute')}`,
    },
    description: t('spells.level_4.banishment.description'),
  },

  {
    id: 'black-tentacles',
    name: t('spells.level_4.black_tentacles.name'),
    school: t('spells.schools.conjuration'),
    damage: {
      description: `3d6 ${t('damage_types.bludgeoning')} ${t(
        'spells.general_descriptions.black_tentacles',
      )}`,
    },
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.black_tentacles'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `18 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.minute')}`,
    },
    description: t('spells.level_4.black_tentacles.description'),
  },

  {
    id: 'blight',
    name: t('spells.level_4.blight.name'),
    school: t('spells.schools.necromancy'),
    damage: `8d8 ${t('damage_types.necrotic')}`,
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `6 ${t('general_labels.squares')}`,
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_4.blight.description'),
  },

  {
    id: 'compulsion',
    name: t('spells.level_4.compulsion.name'),
    school: t('spells.schools.enchantment'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `6 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.minute')}`,
    },
    description: t('spells.level_4.compulsion.description'),
  },

  {
    id: 'confusion',
    name: t('spells.level_4.confusion.name'),
    school: t('spells.schools.enchantment'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.confusion'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `18 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.minute')}`,
    },
    description: t('spells.level_4.confusion.description'),
    descriptionList: t('spells.level_4.confusion.description_list'),
    descriptionAfter: t('spells.level_4.confusion.description_after'),
  },

  {
    id: 'conjure-minor-elementals',
    name: t('spells.level_4.conjure_minor_elementals.name'),
    school: t('spells.schools.conjuration'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('durations.minute')}`,
    range: `18 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.hour')}`,
    },
    description: t('spells.level_4.conjure_minor_elementals.description'),
    descriptionList: t('spells.level_4.conjure_minor_elementals.description_list'),
    descriptionAfter: t('spells.level_4.conjure_minor_elementals.description_after'),
  },

  {
    id: 'conjure-woodland-beings',
    name: t('spells.level_4.conjure_woodland_beings.name'),
    school: t('spells.schools.conjuration'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.conjure_woodland_beings'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `12 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.hour')}`,
    },
    description: t('spells.level_4.conjure_woodland_beings.description'),
    descriptionList: t('spells.level_4.conjure_woodland_beings.description_list'),
    descriptionAfter: t('spells.level_4.conjure_woodland_beings.description_after'),
  },

  {
    id: 'control-water',
    name: t('spells.level_4.control_water.name'),
    school: t('spells.schools.transmutation'),
    damage: {
      description: `2d8 ${t('damage_types.bludgeoning')} ${t(
        'spells.general_descriptions.control_water',
      )}`,
    },
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.control_water_1'),
      t('spells.components.control_water_2'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `60 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 10 ${t('durations.minutes')}`,
    },
    description: t('spells.level_4.control_water.description'),
    descriptionList: t('spells.level_4.control_water.description_list'),
  },

  {
    id: 'death-ward',
    name: t('spells.level_4.death_ward.name'),
    school: t('spells.schools.abjuration'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.touch'),
    duration: `8 ${t('durations.hours')}`,
    description: t('spells.level_4.death_ward.description'),
  },

  {
    id: 'dimension-door',
    name: t('spells.level_4.dimension_door.name'),
    school: t('spells.schools.conjuration'),
    components: [t('spells.components.verbal')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `100 ${t('general_labels.squares')}`,
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_4.dimension_door.description'),
  },

  {
    id: 'divination',
    name: t('spells.level_4.divination.name'),
    school: t('spells.schools.divination'),
    ritual: true,
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.divination'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.self'),
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_4.divination.description'),
  },

  {
    id: 'dominate-beast',
    name: t('spells.level_4.dominate_beast.name'),
    school: t('spells.schools.enchantment'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `12 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.minute')}`,
    },
    description: t('spells.level_4.dominate_beast.description'),
  },

  {
    id: 'fabricate',
    name: t('spells.level_4.fabricate.name'),
    school: t('spells.schools.transmutation'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `10 ${t('durations.minutes')}`,
    range: `24 ${t('general_labels.squares')}`,
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_4.fabricate.description'),
  },

  {
    id: 'faithful-hound',
    name: t('spells.level_4.faithful_hound.name'),
    school: t('spells.schools.conjuration'),
    damage: `4d8 ${t('damage_types.piercing')}`,
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.faithful_hound_1'),
      t('spells.components.faithful_hound_2'),
      t('spells.components.faithful_hound_3'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `6 ${t('general_labels.squares')}`,
    duration: `8 ${t('durations.hours')}`,
    description: t('spells.level_4.faithful_hound.description'),
  },

  {
    id: 'fire-shield',
    name: t('spells.level_4.fire_shield.name'),
    school: t('spells.schools.evocation'),
    damage: {
      description: `2d8 ${t('spells.general_descriptions.fire_shield')}`,
    },
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.fire_shield'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.self'),
    duration: `10 ${t('durations.minutes')}`,
    description: t('spells.level_4.fire_shield.description'),
  },

  {
    id: 'freedom-of-movement',
    name: t('spells.level_4.freedom_of_movement.name'),
    school: t('spells.schools.abjuration'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.freedom_of_movement'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.touch'),
    duration: `1 ${t('durations.hour')}`,
    description: t('spells.level_4.freedom_of_movement.description'),
  },

  {
    id: 'giant-insect',
    name: t('spells.level_4.giant_insect.name'),
    school: t('spells.schools.transmutation'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `6 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 10 ${t('durations.minutes')}`,
    },
    description: t('spells.level_4.giant_insect.description'),
  },

  {
    id: 'greater-invisibility',
    name: t('spells.level_4.greater_invisibility.name'),
    school: t('spells.schools.illusion'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.touch'),
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.minute')}`,
    },
    description: t('spells.level_4.greater_invisibility.description'),
  },

  {
    id: 'guardian-of-faith',
    name: t('spells.level_4.guardian_of_faith.name'),
    school: t('spells.schools.conjuration'),
    damage: {
      description: t('spells.general_descriptions.guardian_of_faith'),
    },
    components: [t('spells.components.verbal')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `6 ${t('general_labels.squares')}`,
    duration: `8 ${t('durations.hours')}`,
    description: t('spells.level_4.guardian_of_faith.description'),
  },

  {
    id: 'hallucinatory-terrain',
    name: t('spells.level_4.hallucinatory_terrain.name'),
    school: t('spells.schools.illusion'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.hallucinatory_terrain_1'),
      t('spells.components.hallucinatory_terrain_2'),
      t('spells.components.hallucinatory_terrain_3'),
    ],
    castingTime: `10 ${t('durations.minutes')}`,
    range: `60 ${t('general_labels.squares')}`,
    duration: `24 ${t('durations.hours')}`,
    description: t('spells.level_4.hallucinatory_terrain.description'),
  },

  {
    id: 'ice-storm',
    name: t('spells.level_4.ice_storm.name'),
    school: t('spells.schools.evocation'),
    damage: {
      description: t('spells.general_descriptions.ice_storm'),
    },
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.ice_storm_1'),
      t('spells.components.ice_storm_2'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `60 ${t('general_labels.squares')}`,
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_4.ice_storm.description'),
  },

  {
    id: 'locate-creature',
    name: t('spells.level_4.locate_creature.name'),
    school: t('spells.schools.divination'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.locate_creature'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.self'),
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.hour')}`,
    },
    description: t('spells.level_4.locate_creature.description'),
  },

  {
    id: 'phantasmal-killer',
    name: t('spells.level_4.phantasmal_killer.name'),
    school: t('spells.schools.illusion'),
    damage: {
      description: t('spells.general_descriptions.phantasmal_killer'),
    },
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `24 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.minute')}`,
    },
    description: t('spells.level_4.phantasmal_killer.description'),
  },

  {
    id: 'polymorph',
    name: t('spells.level_4.polymorph.name'),
    school: t('spells.schools.transmutation'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.polymorph'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `12 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.hour')}`,
    },
    description: t('spells.level_4.polymorph.description'),
  },

  {
    id: 'private-sanctum',
    name: t('spells.level_4.private_sanctum.name'),
    school: t('spells.schools.abjuration'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.private_sanctum_1'),
      t('spells.components.private_sanctum_2'),
      t('spells.components.private_sanctum_3'),
      t('spells.components.private_sanctum_4'),
    ],
    castingTime: `10 ${t('durations.minutes')}`,
    range: `24 ${t('general_labels.squares')}`,
    duration: `24 ${t('durations.hours')}`,
    description: t('spells.level_4.private_sanctum.description'),
    descriptionList: t('spells.level_4.private_sanctum.description_list'),
    descriptionAfter: t('spells.level_4.private_sanctum.description_after'),
  },

  {
    id: 'resilient-sphere',
    name: t('spells.level_4.resilient_sphere.name'),
    school: t('spells.schools.evocation'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.resilient_sphere'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `6 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.minute')}`,
    },
    description: t('spells.level_4.resilient_sphere.description'),
  },

  {
    id: 'secret-chest',
    name: t('spells.level_4.secret_chest.name'),
    school: t('spells.schools.conjuration'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.secret_chest'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.touch'),
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_4.secret_chest.description'),
  },

  {
    id: 'stone-shape',
    name: t('spells.level_4.stone_shape.name'),
    school: t('spells.schools.transmutation'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.stone_shape'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.touch'),
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_4.stone_shape.description'),
  },

  {
    id: 'stoneskin',
    name: t('spells.level_4.stoneskin.name'),
    school: t('spells.schools.abjuration'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.stoneskin'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.touch'),
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.hour')}`,
    },
    description: t('spells.level_4.stoneskin.description'),
  },

  {
    id: 'wall-of-fire',
    name: t('spells.level_4.wall_of_fire.name'),
    school: t('spells.schools.evocation'),
    damage: {
      description: `5d8 ${t('damage_types.fire')} ${t('spells.general_descriptions.per_turn')}`,
    },
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.wall_of_fire'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `24 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.minute')}`,
    },
    description: t('spells.level_4.wall_of_fire.description'),
  },
];

export default level4;
