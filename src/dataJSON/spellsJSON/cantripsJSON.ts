import { useI18n } from 'vue-i18n';

const { t } = useI18n();

const cantrips = [
  {
    id: 'acid-splash',
    name: t('spells.cantrips.acid_splash.name'),
    school: t('spells.schools.conjuration'),
    damage: `1d6 ${t('damage_types.acid')}`,
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `12 ${t('general_labels.squares')}`,
    duration: { description: t('durations.instantaneous') },
    description: t('spells.cantrips.acid_splash.description'),
  },

  {
    id: 'chill-touch',
    name: t('spells.cantrips.chill_touch.name'),
    school: t('spells.schools.necromancy'),
    damage: `1d8 ${t('damage_types.necrotic')}`,
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `24 ${t('general_labels.squares')}`,
    duration: `1 ${t('durations.turn')}`,
    description: t('spells.cantrips.chill_touch.description'),
  },

  {
    id: 'dancing-lights',
    name: t('spells.cantrips.dancing_lights.name'),
    school: t('spells.schools.evocation'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.dancing_lights'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `24 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.minute')}`,
    },
    description: t('spells.cantrips.dancing_lights.description'),
  },

  {
    id: 'druidcraft',
    name: t('spells.cantrips.druidcraft.name'),
    school: t('spells.schools.transmutation'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `6 ${t('general_labels.squares')}`,
    duration: { description: t('durations.instantaneous') },
    description: t('spells.cantrips.druidcraft.description'),
    descriptionList: [
      t('spells.cantrips.druidcraft.description_list.value_1'),
      t('spells.cantrips.druidcraft.description_list.value_2'),
      t('spells.cantrips.druidcraft.description_list.value_3'),
      t('spells.cantrips.druidcraft.description_list.value_4'),
    ],
  },

  {
    id: 'eldritch-blast',
    name: t('spells.cantrips.eldritch_blast.name'),
    school: t('spells.schools.evocation'),
    damage: `1d10 ${t('damage_types.force')}`,
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `24 ${t('general_labels.squares')}`,
    duration: { description: t('durations.instantaneous') },
    description: t('spells.cantrips.eldritch_blast.description'),
  },

  {
    id: 'fire-bolt',
    name: t('spells.cantrips.fire_bolt.name'),
    school: t('spells.schools.evocation'),
    damage: `1d10 ${t('damage_types.fire')}`,
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `24 ${t('general_labels.squares')}`,
    duration: { description: t('durations.instantaneous') },
    description: t('spells.cantrips.fire_bolt.description'),
  },

  {
    id: 'guidance',
    name: t('spells.cantrips.guidance.name'),
    school: t('spells.schools.divination'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.touch'),
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.minute')}`,
    },
    description: t('spells.cantrips.guidance.description'),
  },

  {
    id: 'light',
    name: t('spells.cantrips.light.name'),
    school: t('spells.schools.evocation'),
    components: [t('spells.components.verbal'), t('spells.components.light')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.touch'),
    duration: `1 ${t('durations.hour')}`,
    description: t('spells.cantrips.light.description'),
  },

  {
    id: 'mage-hand',
    name: t('spells.cantrips.mage_hand.name'),
    school: t('spells.schools.conjuration'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `6 ${t('general_labels.squares')}`,
    duration: `1 ${t('durations.minute')}`,
    description: t('spells.cantrips.mage_hand.description'),
  },

  {
    id: 'mending',
    name: t('spells.cantrips.mending.name'),
    school: t('spells.schools.transmutation'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.mending'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.touch'),
    duration: { description: t('durations.instantaneous') },
    description: t('spells.cantrips.mending.description'),
  },

  {
    id: 'message',
    name: t('spells.cantrips.message.name'),
    school: t('spells.schools.transmutation'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.message'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `24 ${t('general_labels.squares')}`,
    duration: `1 ${t('durations.round')}`,
    description: t('spells.cantrips.message.description'),
  },

  {
    id: 'minor-illusion',
    name: t('spells.cantrips.minor_illusion.name'),
    school: t('spells.schools.illusion'),
    components: [t('spells.components.hand_movement'), t('spells.components.minor_illusion')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `6 ${t('general_labels.squares')}`,
    duration: `1 ${t('durations.minute')}`,
    description: t('spells.cantrips.minor_illusion.description'),
  },

  {
    id: 'poison-spray',
    name: t('spells.cantrips.poison_spray.name'),
    school: t('spells.schools.conjuration'),
    damage: `1d12 ${t('damage_types.poison')}`,
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `2 ${t('general_labels.squares')}`,
    duration: { description: t('durations.instantaneous') },
    description: t('spells.cantrips.poison_spray.description'),
  },

  {
    id: 'prestidigitation',
    name: t('spells.cantrips.prestidigitation.name'),
    school: t('spells.schools.transmutation'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `2 ${t('general_labels.squares')}`,
    duration: `${t('durations.up_to')} 1 ${t('durations.hour')}`,
    description: t('spells.cantrips.prestidigitation.description'),
    descriptionList: t('spells.cantrips.prestidigitation.description_list'),
  },

  {
    id: 'produce-flame',
    name: t('spells.cantrips.produce_flame.name'),
    school: t('spells.schools.conjuration'),
    damage: `1d8 ${t('damage_types.fire')}`,
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `${t('general_labels.self')} ${t('general_labels.or')} 6 ${t('general_labels.squares')}`,
    duration: `10 ${t('durations.minutes')}`,
    description: t('spells.cantrips.produce_flame.description'),
  },

  {
    id: 'ray-of-frost',
    name: t('spells.cantrips.ray_of_frost.name'),
    school: t('spells.schools.evocation'),
    damage: `1d8 ${t('damage_types.cold')}`,
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `12 ${t('general_labels.squares')}`,
    duration: { description: t('durations.instantaneous') },
    description: t('spells.cantrips.ray_of_frost.description'),
  },

  {
    id: 'resistance',
    name: t('spells.cantrips.resistance.name'),
    school: t('spells.schools.abjuration'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.resistance'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.touch'),
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.minute')}`,
    },
    description: t('spells.cantrips.resistance.description'),
  },

  {
    id: 'sacred-flame',
    name: t('spells.cantrips.sacred_flame.name'),
    school: t('spells.schools.evocation'),
    damage: `1d8 ${t('damage_types.radiant')}`,
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `12 ${t('general_labels.squares')}`,
    duration: { description: t('durations.instantaneous') },
    description: t('spells.cantrips.sacred_flame.description'),
  },

  {
    id: 'shillelagh',
    name: t('spells.cantrips.shillelagh.name'),
    school: t('spells.schools.transmutation'),
    damage: '1d8',
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.shillelagh_1'),
      t('spells.components.shillelagh_2'),
      t('spells.components.shillelagh_3'),
    ],
    castingTime: `1 ${t('general_labels.bonus_action')}`,
    range: t('general_labels.touch'),
    duration: `1 ${t('durations.minute')}`,
    description: t('spells.cantrips.shillelagh.description'),
  },

  {
    id: 'shocking-grasp',
    name: t('spells.cantrips.shocking_grasp.name'),
    school: t('spells.schools.evocation'),
    damage: `1d8 ${t('damage_types.lightning')}`,
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.touch'),
    duration: { description: t('durations.instantaneous') },
    description: t('spells.cantrips.shocking_grasp.description'),
  },

  {
    id: 'thaumaturgy',
    name: t('spells.cantrips.thaumaturgy.name'),
    school: t('spells.schools.transmutation'),
    components: [t('spells.components.verbal')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `6 ${t('general_labels.squares')}`,
    duration: `${t('durations.up_to')} 1 ${t('durations.minute')}`,
    description: t('spells.cantrips.thaumaturgy.description'),
    descriptionList: t('spells.cantrips.thaumaturgy.description_list'),
  },

  {
    id: 'true-strike',
    name: t('spells.cantrips.true_strike.name'),
    school: t('spells.schools.divination'),
    components: [t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `6 ${t('general_labels.squares')}`,
    duration: `${t('durations.up_to')} 1 ${t('durations.round')}`,
    description: t('spells.cantrips.true_strike.description'),
  },

  {
    id: 'vicious-mockery',
    name: t('spells.cantrips.vicious_mockery.name'),
    school: t('spells.schools.enchantment'),
    damage: `1d4 ${t('damage_types.psychic')}`,
    components: [t('spells.components.verbal')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `12 ${t('general_labels.squares')}`,
    duration: { description: t('durations.instantaneous') },
    description: t('spells.cantrips.vicious_mockery.description'),
  },
];

export default cantrips;
