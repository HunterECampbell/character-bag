import i18n from '@/i18n';

import type { Spell } from '@/global-types';

const cantrips: Spell[] = [
  {
    id: 'acid-splash',
    name: i18n.global.t('spells.cantrips.acid_splash.name'),
    level: 'cantrip',
    school: i18n.global.t('spells.schools.conjuration'),
    damage: `1d6 ${i18n.global.t('damage_types.acid')}`,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 12),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.cantrips.acid_splash.description'),
  },

  {
    id: 'chill-touch',
    name: i18n.global.t('spells.cantrips.chill_touch.name'),
    level: 'cantrip',
    school: i18n.global.t('spells.schools.necromancy'),
    damage: `1d8 ${i18n.global.t('damage_types.necrotic')}`,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 24),
    duration: i18n.global.t('durations.turn', 1),
    description: i18n.global.tm('spells.cantrips.chill_touch.description'),
  },

  {
    id: 'dancing-lights',
    name: i18n.global.t('spells.cantrips.dancing_lights.name'),
    level: 'cantrip',
    school: i18n.global.t('spells.schools.evocation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.dancing_lights'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 24),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.cantrips.dancing_lights.description'),
  },

  {
    id: 'druidcraft',
    name: i18n.global.t('spells.cantrips.druidcraft.name'),
    level: 'cantrip',
    school: i18n.global.t('spells.schools.transmutation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 6),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.cantrips.druidcraft.description'),
    descriptionList: [
      i18n.global.t('spells.cantrips.druidcraft.description_list.value_1'),
      i18n.global.t('spells.cantrips.druidcraft.description_list.value_2'),
      i18n.global.t('spells.cantrips.druidcraft.description_list.value_3'),
      i18n.global.t('spells.cantrips.druidcraft.description_list.value_4'),
    ],
  },

  {
    id: 'eldritch-blast',
    name: i18n.global.t('spells.cantrips.eldritch_blast.name'),
    level: 'cantrip',
    school: i18n.global.t('spells.schools.evocation'),
    damage: `1d10 ${i18n.global.t('damage_types.force')}`,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 24),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.cantrips.eldritch_blast.description'),
  },

  {
    id: 'fire-bolt',
    name: i18n.global.t('spells.cantrips.fire_bolt.name'),
    level: 'cantrip',
    school: i18n.global.t('spells.schools.evocation'),
    damage: `1d10 ${i18n.global.t('damage_types.fire')}`,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 24),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.cantrips.fire_bolt.description'),
  },

  {
    id: 'guidance',
    name: i18n.global.t('spells.cantrips.guidance.name'),
    level: 'cantrip',
    school: i18n.global.t('spells.schools.divination'),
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
    description: i18n.global.tm('spells.cantrips.guidance.description'),
  },

  {
    id: 'light',
    name: i18n.global.t('spells.cantrips.light.name'),
    level: 'cantrip',
    school: i18n.global.t('spells.schools.evocation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.light'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.touch'),
    duration: i18n.global.t('durations.hour', 1),
    description: i18n.global.tm('spells.cantrips.light.description'),
  },

  {
    id: 'mage-hand',
    name: i18n.global.t('spells.cantrips.mage_hand.name'),
    level: 'cantrip',
    school: i18n.global.t('spells.schools.conjuration'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 6),
    duration: i18n.global.t('durations.minute', 1),
    description: i18n.global.tm('spells.cantrips.mage_hand.description'),
  },

  {
    id: 'mending',
    name: i18n.global.t('spells.cantrips.mending.name'),
    level: 'cantrip',
    school: i18n.global.t('spells.schools.transmutation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.mending'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.touch'),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.cantrips.mending.description'),
  },

  {
    id: 'message',
    name: i18n.global.t('spells.cantrips.message.name'),
    level: 'cantrip',
    school: i18n.global.t('spells.schools.transmutation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.message'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 24),
    duration: i18n.global.t('durations.round', 1),
    description: i18n.global.tm('spells.cantrips.message.description'),
  },

  {
    id: 'minor-illusion',
    name: i18n.global.t('spells.cantrips.minor_illusion.name'),
    level: 'cantrip',
    school: i18n.global.t('spells.schools.illusion'),
    components: [
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.minor_illusion'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 6),
    duration: i18n.global.t('durations.minute', 1),
    description: i18n.global.tm('spells.cantrips.minor_illusion.description'),
  },

  {
    id: 'poison-spray',
    name: i18n.global.t('spells.cantrips.poison_spray.name'),
    level: 'cantrip',
    school: i18n.global.t('spells.schools.conjuration'),
    damage: `1d12 ${i18n.global.t('damage_types.poison')}`,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 2),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.cantrips.poison_spray.description'),
  },

  {
    id: 'prestidigitation',
    name: i18n.global.t('spells.cantrips.prestidigitation.name'),
    level: 'cantrip',
    school: i18n.global.t('spells.schools.transmutation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 2),
    duration: `${i18n.global.t('durations.up_to')} ${i18n.global.t('durations.hour', 1)}`,
    description: i18n.global.tm('spells.cantrips.prestidigitation.description'),
    descriptionList: i18n.global.tm('spells.cantrips.prestidigitation.description_list'),
  },

  {
    id: 'produce-flame',
    name: i18n.global.t('spells.cantrips.produce_flame.name'),
    level: 'cantrip',
    school: i18n.global.t('spells.schools.conjuration'),
    damage: `1d8 ${i18n.global.t('damage_types.fire')}`,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: `${i18n.global.t('general_labels.self')} ${i18n.global.t(
      'general_labels.or',
    )} ${i18n.global.t('general_labels.square', 6)}`,
    duration: i18n.global.t('durations.minute', 10),
    description: i18n.global.tm('spells.cantrips.produce_flame.description'),
  },

  {
    id: 'ray-of-frost',
    name: i18n.global.t('spells.cantrips.ray_of_frost.name'),
    level: 'cantrip',
    school: i18n.global.t('spells.schools.evocation'),
    damage: `1d8 ${i18n.global.t('damage_types.cold')}`,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 12),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.cantrips.ray_of_frost.description'),
  },

  {
    id: 'resistance',
    name: i18n.global.t('spells.cantrips.resistance.name'),
    level: 'cantrip',
    school: i18n.global.t('spells.schools.abjuration'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.resistance'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.touch'),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.cantrips.resistance.description'),
  },

  {
    id: 'sacred-flame',
    name: i18n.global.t('spells.cantrips.sacred_flame.name'),
    level: 'cantrip',
    school: i18n.global.t('spells.schools.evocation'),
    damage: `1d8 ${i18n.global.t('damage_types.radiant')}`,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 12),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.cantrips.sacred_flame.description'),
  },

  {
    id: 'shillelagh',
    name: i18n.global.t('spells.cantrips.shillelagh.name'),
    level: 'cantrip',
    school: i18n.global.t('spells.schools.transmutation'),
    damage: '1d8',
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.shillelagh_1'),
      i18n.global.t('spells.components.shillelagh_2'),
      i18n.global.t('spells.components.shillelagh_3'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.bonus_action')}`,
    range: i18n.global.t('general_labels.touch'),
    duration: i18n.global.t('durations.minute', 1),
    description: i18n.global.tm('spells.cantrips.shillelagh.description'),
  },

  {
    id: 'shocking-grasp',
    name: i18n.global.t('spells.cantrips.shocking_grasp.name'),
    level: 'cantrip',
    school: i18n.global.t('spells.schools.evocation'),
    damage: `1d8 ${i18n.global.t('damage_types.lightning')}`,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.touch'),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.cantrips.shocking_grasp.description'),
  },

  {
    id: 'thaumaturgy',
    name: i18n.global.t('spells.cantrips.thaumaturgy.name'),
    level: 'cantrip',
    school: i18n.global.t('spells.schools.transmutation'),
    components: [i18n.global.t('spells.components.verbal')],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 6),
    duration: `${i18n.global.t('durations.up_to')} ${i18n.global.t('durations.minute', 1)}`,
    description: i18n.global.tm('spells.cantrips.thaumaturgy.description'),
    descriptionList: i18n.global.tm('spells.cantrips.thaumaturgy.description_list'),
  },

  {
    id: 'true-strike',
    name: i18n.global.t('spells.cantrips.true_strike.name'),
    level: 'cantrip',
    school: i18n.global.t('spells.schools.divination'),
    components: [i18n.global.t('spells.components.hand_movement')],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 6),
    duration: `${i18n.global.t('durations.up_to')} ${i18n.global.t('durations.round', 1)}`,
    description: i18n.global.tm('spells.cantrips.true_strike.description'),
  },

  {
    id: 'vicious-mockery',
    name: i18n.global.t('spells.cantrips.vicious_mockery.name'),
    level: 'cantrip',
    school: i18n.global.t('spells.schools.enchantment'),
    damage: `1d4 ${i18n.global.t('damage_types.psychic')}`,
    components: [i18n.global.t('spells.components.verbal')],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 12),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.cantrips.vicious_mockery.description'),
  },
];

export default cantrips;
