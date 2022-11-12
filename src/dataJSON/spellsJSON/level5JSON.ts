import i18n from '@/i18n';

import type { Spell } from '@/global-types';

const level5: Spell[] = [
  {
    id: 'antilife-shell',
    name: i18n.global.t('spells.level_5.antilife_shell.name'),
    level: 'level5',
    school: i18n.global.t('spells.schools.abjuration'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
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
        'durations.hour',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_5.antilife_shell.description'),
  },

  {
    id: 'arcane-hand',
    name: i18n.global.t('spells.level_5.arcane_hand.name'),
    level: 'level5',
    school: i18n.global.t('spells.schools.evocation'),
    damage: { description: i18n.global.t('spells.general_descriptions.arcane_hand') },
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.arcane_hand_1'),
      i18n.global.t('spells.components.arcane_hand_2'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 24),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_5.arcane_hand.description'),
    descriptionList: i18n.global.tm('spells.level_5.arcane_hand.description_list'),
    descriptionAfter: i18n.global.tm('spells.level_5.arcane_hand.description_after'),
  },

  {
    id: 'awaken',
    name: i18n.global.t('spells.level_5.awaken.name'),
    level: 'level5',
    school: i18n.global.t('spells.schools.transmutation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.awaken'),
    ],
    castingTime: i18n.global.t('durations.hour', 8),
    range: i18n.global.t('general_labels.touch'),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_5.awaken.description'),
  },

  {
    id: 'cloudkill',
    name: i18n.global.t('spells.level_5.cloudkill.name'),
    level: 'level5',
    school: i18n.global.t('spells.schools.conjuration'),
    damage: `5d8 ${i18n.global.t('damage_types.poison')}`,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 24),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        10,
      )}`,
    },
    description: i18n.global.tm('spells.level_5.cloudkill.description'),
  },

  {
    id: 'commune',
    name: i18n.global.t('spells.level_5.commune.name'),
    level: 'level5',
    school: i18n.global.t('spells.schools.divination'),
    ritual: true,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.commune_1'),
      i18n.global.t('spells.components.commune_2'),
    ],
    castingTime: i18n.global.t('durations.minute', 1),
    range: i18n.global.t('general_labels.self'),
    duration: i18n.global.t('durations.minute', 1),
    description: i18n.global.tm('spells.level_5.commune.description'),
  },

  {
    id: 'commune-with-nature',
    name: i18n.global.t('spells.level_5.commune_with_nature.name'),
    level: 'level5',
    school: i18n.global.t('spells.schools.divination'),
    ritual: true,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: i18n.global.t('durations.minute', 1),
    range: i18n.global.t('general_labels.self'),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_5.commune_with_nature.description'),
    descriptionList: i18n.global.tm('spells.level_5.commune_with_nature.description_list'),
    descriptionAfter: i18n.global.tm('spells.level_5.commune_with_nature.description_after'),
  },

  {
    id: 'cone-of-cold',
    name: i18n.global.t('spells.level_5.cone_of_cold.name'),
    level: 'level5',
    school: i18n.global.t('spells.schools.evocation'),
    damage: `8d8 ${i18n.global.t('damage_types.cold')}`,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.cone_of_cold'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: {
      description: `${i18n.global.t('general_labels.self')} (12 ${i18n.global.t(
        'damage_types.cone',
      )})`,
    },
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_5.cone_of_cold.description'),
  },

  {
    id: 'conjure-elemental',
    name: i18n.global.t('spells.level_5.conjure_elemental.name'),
    level: 'level5',
    school: i18n.global.t('spells.schools.conjuration'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.conjure_elemental'),
    ],
    castingTime: i18n.global.t('durations.minute', 1),
    range: i18n.global.t('general_labels.square', 18),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.hour',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_5.conjure_elemental.description'),
  },

  {
    id: 'contact-other-plane',
    name: i18n.global.t('spells.level_5.contact_other_plane.name'),
    level: 'level5',
    school: i18n.global.t('spells.schools.divination'),
    ritual: true,
    components: [i18n.global.t('spells.components.verbal')],
    castingTime: i18n.global.t('durations.minute', 1),
    range: i18n.global.t('general_labels.self'),
    duration: i18n.global.t('durations.minute', 1),
    description: i18n.global.tm('spells.level_5.contact_other_plane.description'),
  },

  {
    id: 'contagion',
    name: i18n.global.t('spells.level_5.contagion.name'),
    level: 'level5',
    school: i18n.global.t('spells.schools.necromancy'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.touch'),
    duration: i18n.global.t('durations.day', 7),
    description: i18n.global.tm('spells.level_5.contagion.description'),
    descriptionList: i18n.global.tm('spells.level_5.contagion.description_list'),
  },

  {
    id: 'creation',
    name: i18n.global.t('spells.level_5.creation.name'),
    level: 'level5',
    school: i18n.global.t('spells.schools.illusion'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.creation'),
    ],
    castingTime: i18n.global.t('durations.minute', 1),
    range: i18n.global.t('general_labels.square', 6),
    duration: { description: i18n.global.t('spells.general_descriptions.creation') },
    description: i18n.global.tm('spells.level_5.creation.description'),
    descriptionList: i18n.global.tm('spells.level_5.creation.description_list'),
  },

  {
    id: 'dispel-evil-and-good',
    name: i18n.global.t('spells.level_5.dispel_evil_and_good.name'),
    level: 'level5',
    school: i18n.global.t('spells.schools.abjuration'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.dispel_evil_and_good'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.self'),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_5.dispel_evil_and_good.description'),
    descriptionList: i18n.global.tm('spells.level_5.dispel_evil_and_good.description_list'),
  },

  {
    id: 'dominate-person',
    name: i18n.global.t('spells.level_5.dominate_person.name'),
    level: 'level5',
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
    description: i18n.global.tm('spells.level_5.dominate_person.description'),
  },

  {
    id: 'dream',
    name: i18n.global.t('spells.level_5.dream.name'),
    level: 'level5',
    school: i18n.global.t('spells.schools.illusion'),
    damage: { description: i18n.global.t('spells.general_descriptions.dream_damage') },
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.dream_1'),
      i18n.global.t('spells.components.dream_2'),
      i18n.global.t('spells.components.dream_3'),
    ],
    castingTime: i18n.global.t('durations.minute', 1),
    range: { description: i18n.global.t('spells.general_descriptions.dream_range') },
    duration: i18n.global.t('durations.hour', 8),
    description: i18n.global.tm('spells.level_5.dream.description'),
  },

  {
    id: 'flame-strike',
    name: i18n.global.t('spells.level_5.flame_strike.name'),
    level: 'level5',
    school: i18n.global.t('spells.schools.evocation'),
    damage: {
      description: `4d6 ${i18n.global.t('damage_types.fire')} ${i18n.global.t(
        'general_labels.and',
      )} 4d6 ${i18n.global.t('damage_types.radiant')}`,
    },
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.flame_strike'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 12),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_5.flame_strike.description'),
  },

  {
    id: 'geas',
    name: i18n.global.t('spells.level_5.geas.name'),
    level: 'level5',
    school: i18n.global.t('spells.schools.enchantment'),
    damage: {
      description: i18n.global.t('spells.general_descriptions.geas'),
    },
    components: [i18n.global.t('spells.components.verbal')],
    castingTime: i18n.global.t('durations.minute', 1),
    range: i18n.global.t('general_labels.square', 12),
    duration: i18n.global.t('durations.day', 30),
    description: i18n.global.tm('spells.level_5.geas.description'),
  },

  {
    id: 'greater-restoration',
    name: i18n.global.t('spells.level_5.greater_restoration.name'),
    level: 'level5',
    school: i18n.global.t('spells.schools.abjuration'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.greater_restoration'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.touch'),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_5.greater_restoration.description'),
    descriptionList: i18n.global.tm('spells.level_5.greater_restoration.description_list'),
  },

  {
    id: 'hallow',
    name: i18n.global.t('spells.level_5.hallow.name'),
    level: 'level5',
    school: i18n.global.t('spells.schools.evocation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.hallow'),
    ],
    castingTime: i18n.global.t('durations.hour', 24),
    range: i18n.global.t('general_labels.touch'),
    duration: i18n.global.t('durations.until_dispelled'),
    description: i18n.global.tm('spells.level_5.hallow.description'),
    descriptionList: i18n.global.tm('spells.level_5.hallow.description_list'),
  },

  {
    id: 'hold-monster',
    name: i18n.global.t('spells.level_5.hold_monster.name'),
    level: 'level5',
    school: i18n.global.t('spells.schools.enchantment'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.hold_monster'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 18),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_5.hold_monster.description'),
  },

  {
    id: 'insect-plague',
    name: i18n.global.t('spells.level_5.insect_plague.name'),
    level: 'level5',
    school: i18n.global.t('spells.schools.conjuration'),
    damage: `4d10 ${i18n.global.t('damage_types.piercing')}`,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.insect_plague_1'),
      i18n.global.t('spells.components.insect_plague_2'),
      i18n.global.t('spells.components.insect_plague_3'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 60),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        10,
      )}`,
    },
    description: i18n.global.tm('spells.level_5.insect_plague.description'),
  },

  {
    id: 'legend-lore',
    name: i18n.global.t('spells.level_5.legend_lore.name'),
    level: 'level5',
    school: i18n.global.t('spells.schools.divination'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.legend_lore_1'),
      i18n.global.t('spells.components.legend_lore_2'),
    ],
    castingTime: i18n.global.t('durations.minute', 10),
    range: i18n.global.t('general_labels.self'),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_5.legend_lore.description'),
  },

  {
    id: 'mass-cure-wounds',
    name: i18n.global.t('spells.level_5.mass_cure_wounds.name'),
    level: 'level5',
    school: i18n.global.t('spells.schools.evocation'),
    healing: {
      description: `3d8 + ${i18n.global.t('general_labels.spellcasting_ability_modifier')}`,
    },
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 12),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_5.mass_cure_wounds.description'),
  },

  {
    id: 'mislead',
    name: i18n.global.t('spells.level_5.mislead.name'),
    level: 'level5',
    school: i18n.global.t('spells.schools.illusion'),
    components: [i18n.global.t('spells.components.verbal')],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.self'),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.hour',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_5.mislead.description'),
  },

  {
    id: 'modify-memory',
    name: i18n.global.t('spells.level_5.modify_memory.name'),
    level: 'level5',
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
    description: i18n.global.tm('spells.level_5.modify_memory.description'),
  },

  {
    id: 'passwall',
    name: i18n.global.t('spells.level_5.passwall.name'),
    level: 'level5',
    school: i18n.global.t('spells.schools.transmutation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.passwall'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 6),
    duration: i18n.global.t('durations.hour', 1),
    description: i18n.global.tm('spells.level_5.passwall.description'),
  },

  {
    id: 'planar-binding',
    name: i18n.global.t('spells.level_5.planar_binding.name'),
    level: 'level5',
    school: i18n.global.t('spells.schools.abjuration'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.planar_binding'),
    ],
    castingTime: i18n.global.t('durations.hour', 1),
    range: i18n.global.t('general_labels.square', 12),
    duration: i18n.global.t('durations.hour', 24),
    description: i18n.global.tm('spells.level_5.planar_binding.description'),
  },

  {
    id: 'raise-dead',
    name: i18n.global.t('spells.level_5.raise_dead.name'),
    level: 'level5',
    school: i18n.global.t('spells.schools.necromancy'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.raise_dead'),
    ],
    castingTime: i18n.global.t('durations.hour', 1),
    range: i18n.global.t('general_labels.touch'),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_5.raise_dead.description'),
  },

  {
    id: 'reincarnate',
    name: i18n.global.t('spells.level_5.reincarnate.name'),
    level: 'level5',
    school: i18n.global.t('spells.schools.transmutation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.reincarnate'),
    ],
    castingTime: i18n.global.t('durations.hour', 1),
    range: i18n.global.t('general_labels.touch'),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_5.reincarnate.description'),
    descriptionList: i18n.global.tm('spells.level_5.reincarnate.description_list'),
    descriptionAfter: i18n.global.tm('spells.level_5.reincarnate.description_after'),
  },

  {
    id: 'scrying',
    name: i18n.global.t('spells.level_5.scrying.name'),
    level: 'level5',
    school: i18n.global.t('spells.schools.divination'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.scrying'),
    ],
    castingTime: i18n.global.t('durations.minute', 10),
    range: i18n.global.t('general_labels.self'),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        10,
      )}`,
    },
    description: i18n.global.tm('spells.level_5.scrying.description'),
    descriptionList: i18n.global.tm('spells.level_5.scrying.description_list'),
    descriptionAfter: i18n.global.tm('spells.level_5.scrying.description_after'),
  },

  {
    id: 'seeming',
    name: i18n.global.t('spells.level_5.seeming.name'),
    level: 'level5',
    school: i18n.global.t('spells.schools.illusion'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 6),
    duration: i18n.global.t('durations.hour', 8),
    description: i18n.global.tm('spells.level_5.seeming.description'),
  },

  {
    id: 'telekinesis',
    name: i18n.global.t('spells.level_5.telekinesis.name'),
    level: 'level5',
    school: i18n.global.t('spells.schools.transmutation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 12),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        10,
      )}`,
    },
    description: i18n.global.tm('spells.level_5.telekinesis.description'),
    descriptionList: i18n.global.tm('spells.level_5.telekinesis.description_list'),
  },

  {
    id: 'telepathic-bond',
    name: i18n.global.t('spells.level_5.telepathic_bond.name'),
    level: 'level5',
    school: i18n.global.t('spells.schools.divination'),
    ritual: true,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.telepathic_bond'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 6),
    duration: i18n.global.t('durations.hour', 1),
    description: i18n.global.tm('spells.level_5.telepathic_bond.description'),
  },

  {
    id: 'teleportation-circle',
    name: i18n.global.t('spells.level_5.teleportation_circle.name'),
    level: 'level5',
    school: i18n.global.t('spells.schools.conjuration'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.teleportation_circle'),
    ],
    castingTime: i18n.global.t('durations.minute', 1),
    range: i18n.global.t('general_labels.square', 2),
    duration: i18n.global.t('general_labels.round', 1),
    description: i18n.global.tm('spells.level_5.teleportation_circle.description'),
  },

  {
    id: 'tree-stride',
    name: i18n.global.t('spells.level_5.tree_stride.name'),
    level: 'level5',
    school: i18n.global.t('spells.schools.conjuration'),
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
    description: i18n.global.tm('spells.level_5.tree_stride.description'),
  },

  {
    id: 'wall-of-force',
    name: i18n.global.t('spells.level_5.wall_of_force.name'),
    level: 'level5',
    school: i18n.global.t('spells.schools.evocation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.wall_of_force'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 24),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        10,
      )}`,
    },
    description: i18n.global.tm('spells.level_5.wall_of_force.description'),
  },

  {
    id: 'wall-of-stone',
    name: i18n.global.t('spells.level_5.wall_of_stone.name'),
    level: 'level5',
    school: i18n.global.t('spells.schools.evocation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.wall_of_stone'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 24),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        10,
      )}`,
    },
    description: i18n.global.tm('spells.level_5.wall_of_stone.description'),
  },
];

export default level5;
