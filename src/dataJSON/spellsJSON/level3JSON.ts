import { useI18n } from 'vue-i18n';

const { t } = useI18n();

const level3 = [
  {
    id: 'animate-dead',
    name: t('spells.level_3.animate_dead.name'),
    school: t('spells.schools.necromancy'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.animate_dead_1'),
      t('spells.components.animate_dead_2'),
      t('spells.components.animate_dead_3'),
    ],
    castingTime: `1 ${t('durations.minute')}`,
    range: `2 ${t('general_labels.squares')}`,
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_3.animate_dead.description'),
  },

  {
    id: 'beacon-of-hope',
    name: t('spells.level_3.beacon_of_hope.name'),
    school: t('spells.schools.abjuration'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `6 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.minute')}`,
    },
    description: t('spells.level_3.beacon_of_hope.description'),
  },

  {
    id: 'bestow-curse',
    name: t('spells.level_3.bestow_curse.name'),
    school: t('spells.schools.necromancy'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.touch'),
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.minute')}`,
    },
    description: t('spells.level_3.bestow_curse.description'),
    descriptionList: t('spells.level_3.bestow_curse.description_list'),
    descriptionAfter: t('spells.level_3.bestow_curse.description_after'),
  },

  {
    id: 'blink',
    name: t('spells.level_3.blink.name'),
    school: t('spells.schools.transmutation'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.self'),
    duration: `1 ${t('durations.minute')}`,
    description: t('spells.level_3.blink.description'),
  },

  {
    id: 'call-lightning',
    name: t('spells.level_3.call_lightning.name'),
    school: t('spells.schools.conjuration'),
    damage: {
      description: `3d10 ${t('damage_types.lightning')} or 4d10 ${t('damage_types.lightning')} ${t(
        'spells.general_descriptions.if_naturally_stormy',
      )}`,
    },
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `24 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 10 ${t('durations.minutes')}`,
    },
    description: t('spells.level_3.call_lightning.description'),
  },

  {
    id: 'clairvoyance',
    name: t('spells.level_3.clairvoyance.name'),
    school: t('spells.schools.divination'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.clairvoyance_1'),
      t('spells.components.clairvoyance_2'),
    ],
    castingTime: `10 ${t('durations.minutes')}`,
    range: {
      description: `1 ${t('general_labels.mile')} ${t('general_labels.or')} 1.5 ${t(
        'general_labels.kilometers',
      )}`,
    },
    duration: {
      description: `${t('durations.concentration')} 10 ${t('durations.minutes')}`,
    },
    description: t('spells.level_3.clairvoyance.description'),
  },

  {
    id: 'conjure-animals',
    name: t('spells.level_3.conjure_animals.name'),
    school: t('spells.schools.conjuration'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `12 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.hour')}`,
    },
    description: t('spells.level_3.conjure_animals.description'),
    descriptionList: t('spells.level_3.conjure_animals.description_list'),
    descriptionAfter: t('spells.level_3.conjure_animals.description_after'),
  },

  {
    id: 'counterspell',
    name: t('spells.level_3.counterspell.name'),
    school: t('spells.schools.abjuration'),
    components: [t('spells.components.verbal')],
    castingTime: {
      description: `1 ${t('general_labels.reaction')} - ${t('spells.reactions.counterspell')}`,
    },
    range: `12 ${t('general_labels.squares')}`,
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_3.counterspell.description'),
  },

  {
    id: 'create-food-and-water',
    name: t('spells.level_3.create_food_and_water.name'),
    school: t('spells.schools.conjuration'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `6 ${t('general_labels.squares')}`,
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_3.create_food_and_water.description'),
  },

  {
    id: 'daylight',
    name: t('spells.level_3.daylight.name'),
    school: t('spells.schools.evocation'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `12 ${t('general_labels.squares')}`,
    duration: `1 ${t('durations.hour')}`,
    description: t('spells.level_3.daylight.description'),
  },

  {
    id: 'dispel-magic',
    name: t('spells.level_3.dispel_magic.name'),
    school: t('spells.schools.abjuration'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `24 ${t('general_labels.squares')}`,
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_3.dispel_magic.description'),
  },

  {
    id: 'fear',
    name: t('spells.level_3.fear.name'),
    school: t('spells.schools.illusion'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.fear'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: {
      description: `${t('general_labels.self')} (6 ${t('damage_types.cone')})`,
    },
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.minute')}`,
    },
    description: t('spells.level_3.fear.description'),
  },

  {
    id: 'fireball',
    name: t('spells.level_3.fireball.name'),
    school: t('spells.schools.evocation'),
    damage: `8d6 ${t('damage_types.fire')}`,
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.fireball_1'),
      t('spells.components.fireball_2'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `30 ${t('general_labels.squares')}`,
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_3.fireball.description'),
  },

  {
    id: 'fly',
    name: t('spells.level_3.fly.name'),
    school: t('spells.schools.transmutation'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.fly'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.touch'),
    duration: {
      description: `${t('durations.concentration')} 10 ${t('durations.minutes')}`,
    },
    description: t('spells.level_3.fly.description'),
  },

  {
    id: 'gaseous-form',
    name: t('spells.level_3.gaseous_form.name'),
    school: t('spells.schools.transmutation'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.gaseous_form_1'),
      t('spells.components.gaseous_form_2'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.touch'),
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.hour')}`,
    },
    description: t('spells.level_3.gaseous_form.description'),
  },

  {
    id: 'glyph-of-warding',
    name: t('spells.level_3.glyph_of_warding.name'),
    school: t('spells.schools.abjuration'),
    damage: {
      description: `${t('spells.general_descriptions.glyph_of_warding')}`,
    },
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.glyph_of_warding'),
    ],
    castingTime: `1 ${t('durations.hour')}`,
    range: t('general_labels.touch'),
    duration: {
      description: `${t('durations.until_dispelled')} ${t('general_labels.or')} ${t(
        'durations.triggered',
      )}`,
    },
    description: t('spells.level_3.glyph_of_warding.description'),
    descriptionList: t('spells.level_3.glyph_of_warding.description_list'),
    descriptionAfter: t('spells.level_3.glyph_of_warding.description_after'),
  },

  {
    id: 'haste',
    name: t('spells.level_3.haste.name'),
    school: t('spells.schools.transmutation'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.haste'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `6 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.minute')}`,
    },
    description: t('spells.level_3.haste.description'),
  },

  {
    id: 'hypnotic-pattern',
    name: t('spells.level_3.hypnotic_pattern.name'),
    school: t('spells.schools.illusion'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.hypnotic_pattern'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `24 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.minute')}`,
    },
    description: t('spells.level_3.hypnotic_pattern.description'),
  },

  {
    id: 'lightning-bolt',
    name: t('spells.level_3.lightning_bolt.name'),
    school: t('spells.schools.evocation'),
    damage: `8d6 ${t('damage_types.lightning')}`,
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.lightning_bolt_1'),
      t('spells.components.lightning_bolt_2'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: {
      description: `${t('general_labels.self')} (1x20 ${t('damage_types.line')})`,
    },
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_3.lightning_bolt.description'),
  },

  {
    id: 'magic-circle',
    name: t('spells.level_3.magic_circle.name'),
    school: t('spells.schools.abjuration'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.magic_circle'),
    ],
    castingTime: `1 ${t('durations.minute')}`,
    range: `2 ${t('general_labels.squares')}`,
    duration: `1 ${t('durations.hour')}`,
    description: t('spells.level_3.magic_circle.description'),
    descriptionList: t('spells.level_3.magic_circle.description_list'),
    descriptionAfter: t('spells.level_3.magic_circle.description_after'),
  },

  {
    id: 'major-image',
    name: t('spells.level_3.major_image.name'),
    school: t('spells.schools.illusion'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.major_image'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `24 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 10 ${t('durations.minutes')}`,
    },
    description: t('spells.level_3.major_image.description'),
  },

  {
    id: 'mass-healing-word',
    name: t('spells.level_3.mass_healing_word.name'),
    school: t('spells.schools.evocation'),
    healing: {
      description: `1d4 + ${t('general_labels.spellcasting_ability_modifier')}`,
    },
    components: [t('spells.components.verbal')],
    castingTime: `1 ${t('general_labels.bonus_action')}`,
    range: `12 ${t('general_labels.squares')}`,
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_3.mass_healing_word.description'),
  },

  {
    id: 'meld-into-stone',
    name: t('spells.level_3.meld_into_stone.name'),
    school: t('spells.schools.transmutation'),
    ritual: true,
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.touch'),
    duration: `8 ${t('durations.hours')}`,
    description: t('spells.level_3.meld_into_stone.description'),
  },

  {
    id: 'nondetection',
    name: t('spells.level_3.nondetection.name'),
    school: t('spells.schools.abjuration'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.nondetection'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.touch'),
    duration: `8 ${t('durations.hours')}`,
    description: t('spells.level_3.nondetection.description'),
  },

  {
    id: 'phantom-steed',
    name: t('spells.level_3.phantom_steed.name'),
    school: t('spells.schools.illusion'),
    ritual: true,
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('durations.minute')}`,
    range: `6 ${t('general_labels.squares')}`,
    duration: `1 ${t('durations.hour')}`,
    description: t('spells.level_3.phantom_steed.description'),
  },

  {
    id: 'plant-growth',
    name: t('spells.level_3.plant_growth.name'),
    school: t('spells.schools.transmutation'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: {
      description: `1 ${t('durations.minute')} ${t('general_labels.or')} 8 ${t('durations.hours')}`,
    },
    range: `30 ${t('general_labels.squares')}`,
    duration: `1 ${t('durations.hour')}`,
    description: t('spells.level_3.plant_growth.description'),
    descriptionList: t('spells.level_3.plant_growth.description_list'),
  },

  {
    id: 'protection-from-energy',
    name: t('spells.level_3.protection_from_energy.name'),
    school: t('spells.schools.abjuration'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.touch'),
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.hour')}`,
    },
    description: t('spells.level_3.protection_from_energy.description'),
    descriptionList: t('spells.level_3.protection_from_energy.description_list'),
  },

  {
    id: 'remove-curse',
    name: t('spells.level_3.remove_curse.name'),
    school: t('spells.schools.abjuration'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.touch'),
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_3.remove_curse.description'),
  },

  {
    id: 'revivify',
    name: t('spells.level_3.revivify.name'),
    school: t('spells.schools.necromancy'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.revivify'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.touch'),
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_3.revivify.description'),
  },

  {
    id: 'sending',
    name: t('spells.level_3.sending.name'),
    school: t('spells.schools.evocation'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.sending'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.unlimited'),
    duration: `1 ${t('general_labels.round')}`,
    description: t('spells.level_3.sending.description'),
  },

  {
    id: 'sleet-storm',
    name: t('spells.level_3.sleet_storm.name'),
    school: t('spells.schools.conjuration'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.sleet_storm_1'),
      t('spells.components.sleet_storm_2'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `30 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.minute')}`,
    },
    description: t('spells.level_3.sleet_storm.description'),
  },

  {
    id: 'slow',
    name: t('spells.level_3.slow.name'),
    school: t('spells.schools.transmutation'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.slow'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `24 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.minute')}`,
    },
    description: t('spells.level_3.slow.description'),
  },

  {
    id: 'speak-with-dead',
    name: t('spells.level_3.speak_with_dead.name'),
    school: t('spells.schools.necromancy'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.speak_with_dead'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `2 ${t('general_labels.squares')}`,
    duration: `10 ${t('durations.minutes')}`,
    description: t('spells.level_3.speak_with_dead.description'),
  },

  {
    id: 'speak-with-plants',
    name: t('spells.level_3.speak_with_plants.name'),
    school: t('spells.schools.transmutation'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: {
      description: `${t('general_labels.self')} (6 ${t('general_labels.square')} ${t(
        'general_labels.radius',
      )})`,
    },
    duration: `10 ${t('durations.minutes')}`,
    description: t('spells.level_3.speak_with_plants.description'),
  },

  {
    id: 'spirit-guardians',
    name: t('spells.level_3.spirit_guardians.name'),
    school: t('spells.schools.conjuration'),
    damage: {
      description: `3d8 ${t('damage_types.radiant')} (${t(
        'spells.general_descriptions.if_good_or_neutral',
      )}) ${t('general_labels.or')} 3d8 ${t('damage_types.necrotic')} (${t(
        'spells.general_descriptions.if_evil',
      )})`,
    },
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.spirit_guardians'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: {
      description: `${t('general_labels.self')} (3 ${t('general_labels.square')} ${t(
        'general_labels.radius',
      )})`,
    },
    duration: {
      description: `${t('durations.concentration')} 10 ${t('durations.minutes')}`,
    },
    description: t('spells.level_3.spirit_guardians.description'),
  },

  {
    id: 'stinking-cloud',
    name: t('spells.level_3.stinking_cloud.name'),
    school: t('spells.schools.conjuration'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.stinking_cloud'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `18 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.minute')}`,
    },
    description: t('spells.level_3.stinking_cloud.description'),
  },

  {
    id: 'tiny-hut',
    name: t('spells.level_3.tiny_hut.name'),
    school: t('spells.schools.evocation'),
    ritual: true,
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.tiny_hut'),
    ],
    castingTime: `1 ${t('durations.minute')}`,
    range: {
      description: `${t('general_labels.self')} (2 ${t('general_labels.square')} ${t(
        'general_labels.radius',
      )} ${t('general_labels.hemisphere')})`,
    },
    duration: `8 ${t('durations.hours')}`,
    description: t('spells.level_3.tiny_hut.description'),
  },

  {
    id: 'tongues',
    name: t('spells.level_3.tongues.name'),
    school: t('spells.schools.divination'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.tongues'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.touch'),
    duration: `1 ${t('durations.hour')}`,
    description: t('spells.level_3.tongues.description'),
  },

  {
    id: 'vampiric-touch',
    name: t('spells.level_3.vampiric_touch.name'),
    school: t('spells.schools.necromancy'),
    damage: `3d8 ${t('damage_types.necrotic')}`,
    healing: {
      description: t('spells.general_descriptions.heal_half_damage'),
    },
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.self'),
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.minute')}`,
    },
    description: t('spells.level_3.vampiric_touch.description'),
  },

  {
    id: 'water-breathing',
    name: t('spells.level_3.water_breathing.name'),
    school: t('spells.schools.transmutation'),
    ritual: true,
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.water_breathing'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `6 ${t('general_labels.squares')}`,
    duration: `24 ${t('durations.hours')}`,
    description: t('spells.level_3.water_breathing.description'),
  },

  {
    id: 'water-walk',
    name: t('spells.level_3.water_walk.name'),
    school: t('spells.schools.transmutation'),
    ritual: true,
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.water_walk'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `6 ${t('general_labels.squares')}`,
    duration: `1 ${t('durations.hour')}`,
    description: t('spells.level_3.water_walk.description'),
  },

  {
    id: 'wind-wall',
    name: t('spells.level_3.wind_wall.name'),
    school: t('spells.schools.evocation'),
    damage: { description: `3d8 ${t('damage_types.bludgeoning')}` },
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.wind_wall_1'),
      t('spells.components.wind_wall_2'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `24 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.minute')}`,
    },
    description: t('spells.level_3.wind_wall.description'),
  },
];

export default level3;
