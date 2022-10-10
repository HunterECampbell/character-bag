import { useI18n } from 'vue-i18n';

const { t } = useI18n();

const level5 = [
  {
    id: 'antilife-shell',
    name: t('spells.level_5.antilife_shell.name'),
    school: t('spells.schools.abjuration'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: {
      description: `${t('general_labels.self')} (2 ${t('general_labels.square')} ${t(
        'general_labels.radius',
      )})`,
    },
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.hour')}`,
    },
    description: t('spells.level_5.antilife_shell.description'),
  },

  {
    id: 'arcane-hand',
    name: t('spells.level_5.arcane_hand.name'),
    school: t('spells.schools.evocation'),
    damage: { description: t('spells.general_descriptions.arcane_hand') },
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.arcane_hand_1'),
      t('spells.components.arcane_hand_2'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `24 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.minute')}`,
    },
    description: t('spells.level_5.arcane_hand.description'),
    descriptionList: t('spells.level_5.arcane_hand.description_list'),
    descriptionAfter: t('spells.level_5.arcane_hand.description_after'),
  },

  {
    id: 'awaken',
    name: t('spells.level_5.awaken.name'),
    school: t('spells.schools.transmutation'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.awaken'),
    ],
    castingTime: `8 ${t('durations.hours')}`,
    range: t('general_labels.touch'),
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_5.awaken.description'),
  },

  {
    id: 'cloudkill',
    name: t('spells.level_5.cloudkill.name'),
    school: t('spells.schools.conjuration'),
    damage: `5d8 ${t('damage_types.poison')}`,
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `24 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 10 ${t('durations.minutes')}`,
    },
    description: t('spells.level_5.cloudkill.description'),
  },

  {
    id: 'commune',
    name: t('spells.level_5.commune.name'),
    school: t('spells.schools.divination'),
    ritual: true,
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.commune_1'),
      t('spells.components.commune_2'),
    ],
    castingTime: `1 ${t('durations.minute')}`,
    range: t('general_labels.self'),
    duration: `1 ${t('durations.minute')}`,
    description: t('spells.level_5.commune.description'),
  },

  {
    id: 'commune-with-nature',
    name: t('spells.level_5.commune_with_nature.name'),
    school: t('spells.schools.divination'),
    ritual: true,
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('durations.minute')}`,
    range: t('general_labels.self'),
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_5.commune_with_nature.description'),
    descriptionList: t('spells.level_5.commune_with_nature.description_list'),
    descriptionAfter: t('spells.level_5.commune_with_nature.description_after'),
  },

  {
    id: 'cone-of-cold',
    name: t('spells.level_5.cone_of_cold.name'),
    school: t('spells.schools.evocation'),
    damage: `8d8 ${t('damage_types.cold')}`,
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.cone_of_cold'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: {
      description: `${t('general_labels.self')} (12 ${t('damage_types.cone')})`,
    },
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_5.cone_of_cold.description'),
  },

  {
    id: 'conjure-elemental',
    name: t('spells.level_5.conjure_elemental.name'),
    school: t('spells.schools.conjuration'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.conjure_elemental'),
    ],
    castingTime: `1 ${t('durations.minute')}`,
    range: `18 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.hour')}`,
    },
    description: t('spells.level_5.conjure_elemental.description'),
  },

  {
    id: 'contact-other-plane',
    name: t('spells.level_5.contact_other_plane.name'),
    school: t('spells.schools.divination'),
    ritual: true,
    components: [t('spells.components.verbal')],
    castingTime: `1 ${t('durations.minute')}`,
    range: t('general_labels.self'),
    duration: `1 ${t('durations.minute')}`,
    description: t('spells.level_5.contact_other_plane.description'),
  },

  {
    id: 'contagion',
    name: t('spells.level_5.contagion.name'),
    school: t('spells.schools.necromancy'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.touch'),
    duration: `7 ${t('durations.days')}`,
    description: t('spells.level_5.contagion.description'),
    descriptionList: t('spells.level_5.contagion.description_list'),
  },

  {
    id: 'creation',
    name: t('spells.level_5.creation.name'),
    school: t('spells.schools.illusion'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.creation'),
    ],
    castingTime: `1 ${t('durations.minute')}`,
    range: `6 ${t('general_labels.squares')}`,
    duration: { description: t('spells.general_descriptions.creation') },
    description: t('spells.level_5.creation.description'),
    descriptionList: t('spells.level_5.creation.description_list'),
  },

  {
    id: 'dispel-evil-and-good',
    name: t('spells.level_5.dispel_evil_and_good.name'),
    school: t('spells.schools.abjuration'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.dispel_evil_and_good'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.self'),
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.minute')}`,
    },
    description: t('spells.level_5.dispel_evil_and_good.description'),
    descriptionList: t('spells.level_5.dispel_evil_and_good.description_list'),
  },

  {
    id: 'dominate-person',
    name: t('spells.level_5.dominate_person.name'),
    school: t('spells.schools.enchantment'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `12 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.minute')}`,
    },
    description: t('spells.level_5.dominate_person.description'),
  },

  {
    id: 'dream',
    name: t('spells.level_5.dream.name'),
    school: t('spells.schools.illusion'),
    damage: { description: t('spells.general_descriptions.dream_damage') },
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.dream_1'),
      t('spells.components.dream_2'),
      t('spells.components.dream_3'),
    ],
    castingTime: `1 ${t('durations.minute')}`,
    range: { description: t('spells.general_descriptions.dream_range') },
    duration: `8 ${t('durations.hours')}`,
    description: t('spells.level_5.dream.description'),
  },

  {
    id: 'flame-strike',
    name: t('spells.level_5.flame_strike.name'),
    school: t('spells.schools.evocation'),
    damage: {
      description: `4d6 ${t('damage_types.fire')} ${t('general_labels.and')} 4d6 ${t(
        'damage_types.radiant',
      )}`,
    },
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.flame_strike'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `12 ${t('general_labels.squares')}`,
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_5.flame_strike.description'),
  },

  {
    id: 'geas',
    name: t('spells.level_5.geas.name'),
    school: t('spells.schools.enchantment'),
    damage: {
      description: t('spells.general_descriptions.geas'),
    },
    components: [t('spells.components.verbal')],
    castingTime: `1 ${t('durations.minute')}`,
    range: `12 ${t('general_labels.squares')}`,
    duration: `30 ${t('durations.days')}`,
    description: t('spells.level_5.geas.description'),
  },

  {
    id: 'greater-restoration',
    name: t('spells.level_5.greater_restoration.name'),
    school: t('spells.schools.abjuration'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.greater_restoration'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.touch'),
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_5.greater_restoration.description'),
    descriptionList: t('spells.level_5.greater_restoration.description_list'),
  },

  {
    id: 'hallow',
    name: t('spells.level_5.hallow.name'),
    school: t('spells.schools.evocation'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.hallow'),
    ],
    castingTime: `24 ${t('durations.hours')}`,
    range: t('general_labels.touch'),
    duration: t('durations.until_dispelled'),
    description: t('spells.level_5.hallow.description'),
    descriptionList: t('spells.level_5.hallow.description_list'),
  },

  {
    id: 'hold-monster',
    name: t('spells.level_5.hold_monster.name'),
    school: t('spells.schools.enchantment'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.hold_monster'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `18 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.minute')}`,
    },
    description: t('spells.level_5.hold_monster.description'),
  },

  {
    id: 'insect-plague',
    name: t('spells.level_5.insect_plague.name'),
    school: t('spells.schools.conjuration'),
    damage: `4d10 ${t('damage_types.piercing')}`,
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.insect_plague_1'),
      t('spells.components.insect_plague_2'),
      t('spells.components.insect_plague_3'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `60 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 10 ${t('durations.minutes')}`,
    },
    description: t('spells.level_5.insect_plague.description'),
  },

  {
    id: 'legend-lore',
    name: t('spells.level_5.legend_lore.name'),
    school: t('spells.schools.divination'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.legend_lore_1'),
      t('spells.components.legend_lore_2'),
    ],
    castingTime: `10 ${t('durations.minutes')}`,
    range: t('general_labels.self'),
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_5.legend_lore.description'),
  },

  {
    id: 'mass-cure-wounds',
    name: t('spells.level_5.mass_cure_wounds.name'),
    school: t('spells.schools.evocation'),
    healing: {
      description: `3d8 + ${t('general_labels.spellcasting_ability_modifier')}`,
    },
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `12 ${t('general_labels.squares')}`,
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_5.mass_cure_wounds.description'),
  },

  {
    id: 'mislead',
    name: t('spells.level_5.mislead.name'),
    school: t('spells.schools.illusion'),
    components: [t('spells.components.verbal')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.self'),
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.hour')}`,
    },
    description: t('spells.level_5.mislead.description'),
  },

  {
    id: 'modify-memory',
    name: t('spells.level_5.modify_memory.name'),
    school: t('spells.schools.enchantment'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `6 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.minute')}`,
    },
    description: t('spells.level_5.modify_memory.description'),
  },

  {
    id: 'passwall',
    name: t('spells.level_5.passwall.name'),
    school: t('spells.schools.transmutation'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.passwall'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `6 ${t('general_labels.squares')}`,
    duration: `1 ${t('durations.hour')}`,
    description: t('spells.level_5.passwall.description'),
  },

  {
    id: 'planar-binding',
    name: t('spells.level_5.planar_binding.name'),
    school: t('spells.schools.abjuration'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.planar_binding'),
    ],
    castingTime: `1 ${t('durations.hour')}`,
    range: `12 ${t('general_labels.squares')}`,
    duration: `24 ${t('durations.hours')}`,
    description: t('spells.level_5.planar_binding.description'),
  },

  {
    id: 'raise-dead',
    name: t('spells.level_5.raise_dead.name'),
    school: t('spells.schools.necromancy'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.raise_dead'),
    ],
    castingTime: `1 ${t('durations.hour')}`,
    range: t('general_labels.touch'),
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_5.raise_dead.description'),
  },

  {
    id: 'reincarnate',
    name: t('spells.level_5.reincarnate.name'),
    school: t('spells.schools.transmutation'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.reincarnate'),
    ],
    castingTime: `1 ${t('durations.hour')}`,
    range: t('general_labels.touch'),
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_5.reincarnate.description'),
    descriptionList: t('spells.level_5.reincarnate.description_list'),
    descriptionAfter: t('spells.level_5.reincarnate.description_after'),
  },

  {
    id: 'scrying',
    name: t('spells.level_5.scrying.name'),
    school: t('spells.schools.divination'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.scrying'),
    ],
    castingTime: `10 ${t('durations.minutes')}`,
    range: t('general_labels.self'),
    duration: {
      description: `${t('durations.concentration')} 10 ${t('durations.minutes')}`,
    },
    description: t('spells.level_5.scrying.description'),
    descriptionList: t('spells.level_5.scrying.description_list'),
    descriptionAfter: t('spells.level_5.scrying.description_after'),
  },

  {
    id: 'seeming',
    name: t('spells.level_5.seeming.name'),
    school: t('spells.schools.illusion'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `6 ${t('general_labels.squares')}`,
    duration: `8 ${t('durations.hours')}`,
    description: t('spells.level_5.seeming.description'),
  },

  {
    id: 'telekinesis',
    name: t('spells.level_5.telekinesis.name'),
    school: t('spells.schools.transmutation'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `12 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 10 ${t('durations.minutes')}`,
    },
    description: t('spells.level_5.telekinesis.description'),
    descriptionList: t('spells.level_5.telekinesis.description_list'),
  },

  {
    id: 'telepathic-bond',
    name: t('spells.level_5.telepathic_bond.name'),
    school: t('spells.schools.divination'),
    ritual: true,
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.telepathic_bond'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `6 ${t('general_labels.squares')}`,
    duration: `1 ${t('durations.hour')}`,
    description: t('spells.level_5.telepathic_bond.description'),
  },

  {
    id: 'teleportation-circle',
    name: t('spells.level_5.teleportation_circle.name'),
    school: t('spells.schools.conjuration'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.teleportation_circle'),
    ],
    castingTime: `1 ${t('durations.minute')}`,
    range: `2 ${t('general_labels.squares')}`,
    duration: `1 ${t('general_labels.round')}`,
    description: t('spells.level_5.teleportation_circle.description'),
  },

  {
    id: 'tree-stride',
    name: t('spells.level_5.tree_stride.name'),
    school: t('spells.schools.conjuration'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.self'),
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.minute')}`,
    },
    description: t('spells.level_5.tree_stride.description'),
  },

  {
    id: 'wall-of-force',
    name: t('spells.level_5.wall_of_force.name'),
    school: t('spells.schools.evocation'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.wall_of_force'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `24 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 10 ${t('durations.minutes')}`,
    },
    description: t('spells.level_5.wall_of_force.description'),
  },

  {
    id: 'wall-of-stone',
    name: t('spells.level_5.wall_of_stone.name'),
    school: t('spells.schools.evocation'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.wall_of_stone'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `24 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 10 ${t('durations.minutes')}`,
    },
    description: t('spells.level_5.wall_of_stone.description'),
  },
];

export default level5;
