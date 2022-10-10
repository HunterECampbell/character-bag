import { useI18n } from 'vue-i18n';

const { t } = useI18n();

const level1 = [
  {
    id: 'alarm',
    name: t('spells.level_1.alarm.name'),
    school: t('spells.schools.abjuration'),
    ritual: true,
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.alarm_1'),
      t('spells.components.alarm_2'),
    ],
    castingTime: `1 ${t('durations.minute')}`,
    range: `6 ${t('general_labels.squares')}`,
    duration: `8 ${t('durations.hours')}`,
    description: t('spells.level_1.alarm.description'),
  },

  {
    id: 'animal-friendship',
    name: t('spells.level_1.animal_friendship.name'),
    school: t('spells.schools.enchantment'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.animal_friendship'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `6 ${t('general_labels.squares')}`,
    duration: `24 ${t('durations.hours')}`,
    description: t('spells.level_1.animal_friendship.description'),
  },

  {
    id: 'bane',
    name: t('spells.level_1.bane.name'),
    school: t('spells.schools.enchantment'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.bane'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `6 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.minute')}`,
    },
    description: t('spells.level_1.bane.description'),
  },

  {
    id: 'bless',
    name: t('spells.level_1.bless.name'),
    school: t('spells.schools.enchantment'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.bless'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `6 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.minute')}`,
    },
    description: t('spells.level_1.bless.description'),
  },

  {
    id: 'burning-hands',
    name: t('spells.level_1.burning_hands.name'),
    school: t('spells.schools.evocation'),
    damage: `3d6 ${t('damage_types.fire')}`,
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `3 ${t('damage_types.cone')}`,
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_1.burning_hands.description'),
  },

  {
    id: 'charm-person',
    name: t('spells.level_1.charm_person.name'),
    school: t('spells.schools.enchantment'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `6 ${t('general_labels.squares')}`,
    duration: `1 ${t('durations.hour')}`,
    description: t('spells.level_1.charm_person.description'),
  },

  {
    id: 'chromatic-orb',
    name: t('spells.level_1.chromatic_orb.name'),
    school: t('spells.schools.evocation'),
    damage: {
      description: `3d8 ${t('damage_types.acid')}, ${t('damage_types.cold')}, ${t(
        'damage_types.fire',
      )}, ${t('damage_types.lightning')}, ${t('damage_types.poison')}, ${t(
        'general_labels.or',
      )} ${t('damage_types.thunder')}`,
    },
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `18 ${t('general_labels.squares')}`,
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_1.chromatic_orb.description'),
  },

  {
    id: 'color-spray',
    name: t('spells.level_1.color_spray.name'),
    school: t('spells.schools.illusion'),
    damage: `${t('durations.up_to')} 6d10`,
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.color_spray'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `3 ${t('damage_types.cone')}`,
    duration: `1 ${t('durations.round')}`,
    description: t('spells.level_1.color_spray.description'),
  },

  {
    id: 'command',
    name: t('spells.level_1.command.name'),
    school: t('spells.schools.enchantment'),
    components: [t('spells.components.verbal')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `12 ${t('general_labels.squares')}`,
    duration: `1 ${t('durations.round')}`,
    description: t('spells.level_1.command.description'),
    descriptionList: t('spells.level_1.command.description_list'),
    descriptionAfter: t('spells.level_1.command.description_after'),
  },

  {
    id: 'comprehend-languages',
    name: t('spells.level_1.comprehend_languages.name'),
    school: t('spells.schools.divination'),
    ritual: true,
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.comprehend_languages'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.self'),
    duration: `1 ${t('durations.hour')}`,
    description: t('spells.level_1.comprehend_languages.description'),
  },

  {
    id: 'create-or-destroy-water',
    name: t('spells.level_1.create_or_destroy_water.name'),
    school: t('spells.schools.transmutation'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.create_water'),
      t('spells.components.destroy_water'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `6 ${t('general_labels.squares')}`,
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_1.create_or_destroy_water.description'),
    descriptionList: t('spells.level_1.create_or_destroy_water.description_list'),
    descriptionAfter: t('spells.level_1.create_or_destroy_water.description_after'),
  },

  {
    id: 'cure-wounds',
    name: t('spells.level_1.cure_wounds.name'),
    school: t('spells.schools.evocation'),
    healing: {
      description: `1d8 + ${t('general_labels.spellcasting_ability_modifier')}`,
    },
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.touch'),
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_1.cure_wounds.description'),
  },

  {
    id: 'detect-evil-and-good',
    name: t('spells.level_1.detect_evil_and_good.name'),
    school: t('spells.schools.divination'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.self'),
    duration: {
      description: `${t('durations.concentration')} 10 ${t('durations.minutes')}`,
    },
    description: t('spells.level_1.detect_evil_and_good.description'),
  },

  {
    id: 'detect-magic',
    name: t('spells.level_1.detect_magic.name'),
    school: t('spells.schools.divination'),
    ritual: true,
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.self'),
    duration: {
      description: `${t('durations.concentration')} 10 ${t('durations.minutes')}`,
    },
    description: t('spells.level_1.detect_magic.description'),
  },

  {
    id: 'detect-poison-and-disease',
    name: t('spells.level_1.detect_poison_and_disease.name'),
    school: t('spells.schools.divination'),
    ritual: true,
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.detect_poison_and_disease'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.self'),
    duration: {
      description: `${t('durations.concentration')} 10 ${t('durations.minutes')}`,
    },
    description: t('spells.level_1.detect_poison_and_disease.description'),
  },

  {
    id: 'disguise-self',
    name: t('spells.level_1.disguise_self.name'),
    school: t('spells.schools.illusion'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.self'),
    duration: {
      description: `1 ${t('durations.hour')}`,
    },
    description: t('spells.level_1.disguise_self.description'),
  },

  {
    id: 'divine-favor',
    name: t('spells.level_1.divine_favor.name'),
    school: t('spells.schools.evocation'),
    damage: `1d4 ${t('damage_types.radiant')}`,
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.bonus_action')}`,
    range: t('general_labels.self'),
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.minute')}`,
    },
    description: t('spells.level_1.divine_favor.description'),
  },

  {
    id: 'entangle',
    name: t('spells.level_1.entangle.name'),
    school: t('spells.schools.conjuration'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `18 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.minute')}`,
    },
    description: t('spells.level_1.entangle.description'),
  },

  {
    id: 'expeditious-retreat',
    name: t('spells.level_1.expeditious_retreat.name'),
    school: t('spells.schools.transmutation'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.bonus_action')}`,
    range: t('general_labels.self'),
    duration: {
      description: `${t('durations.concentration')} 10 ${t('durations.minutes')}`,
    },
    description: t('spells.level_1.expeditious_retreat.description'),
  },

  {
    id: 'faerie-fire',
    name: t('spells.level_1.faerie_fire.name'),
    school: t('spells.schools.evocation'),
    components: [t('spells.components.verbal')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `12 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.minute')}`,
    },
    description: t('spells.level_1.faerie_fire.description'),
  },

  {
    id: 'false-life',
    name: t('spells.level_1.false_life.name'),
    school: t('spells.schools.necromancy'),
    healing: {
      description: `${t('general_labels.gain')} 1d4 + 4 ${t('general_labels.temporary_hp')}`,
    },
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.false_life'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.self'),
    duration: `1 ${t('durations.hour')}`,
    description: t('spells.level_1.false_life.description'),
  },

  {
    id: 'feather-fall',
    name: t('spells.level_1.feather_fall.name'),
    school: t('spells.schools.transmutation'),
    components: [t('spells.components.verbal'), t('spells.components.feather_fall')],
    castingTime: {
      description: `1 ${t('general_labels.reaction')} - ${t('spells.reactions.feather_fall')}`,
    },
    range: `12 ${t('general_labels.squares')}`,
    duration: `1 ${t('durations.minute')}`,
    description: t('spells.level_1.feather_fall.description'),
  },

  {
    id: 'find-familiar',
    name: t('spells.level_1.find_familiar.name'),
    school: t('spells.schools.conjuration'),
    ritual: true,
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.find_familiar'),
    ],
    castingTime: `1 ${t('durations.hour')}`,
    range: `2 ${t('general_labels.squares')}`,
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_1.find_familiar.description'),
    descriptionList: t('spells.level_1.find_familiar.description_list'),
  },

  {
    id: 'floating-disk',
    name: t('spells.level_1.floating_disk.name'),
    school: t('spells.schools.conjuration'),
    ritual: true,
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.floating_disk'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `6 ${t('general_labels.squares')}`,
    duration: `1 ${t('durations.hour')}`,
    description: t('spells.level_1.floating_disk.description'),
  },

  {
    id: 'fog-cloud',
    name: t('spells.level_1.fog_cloud.name'),
    school: t('spells.schools.conjuration'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `24 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.hour')}`,
    },
    description: t('spells.level_1.fog_cloud.description'),
  },

  {
    id: 'goodberry',
    name: t('spells.level_1.goodberry.name'),
    school: t('spells.schools.transmutation'),
    healing: `1 ${t('general_labels.hp')} ${t('spells.general_descriptions.per_berry')}`,
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.goodberry'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.touch'),
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_1.goodberry.description'),
  },

  {
    id: 'grease',
    name: t('spells.level_1.grease.name'),
    school: t('spells.schools.conjuration'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.grease'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `12 ${t('general_labels.squares')}`,
    duration: `1 ${t('durations.minute')}`,
    description: t('spells.level_1.grease.description'),
  },

  {
    id: 'guiding-bolt',
    name: t('spells.level_1.guiding_bolt.name'),
    school: t('spells.schools.evocation'),
    damage: `4d6 ${t('damage_types.radiant')}`,
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `24 ${t('general_labels.squares')}`,
    duration: `1 ${t('durations.round')}`,
    description: t('spells.level_1.guiding_bolt.description'),
  },

  {
    id: 'healing-word',
    name: t('spells.level_1.healing_word.name'),
    school: t('spells.schools.evocation'),
    healing: {
      description: `1d4 + ${t('general_labels.spellcasting_ability_modifier')}`,
    },
    components: [t('spells.components.verbal')],
    castingTime: `1 ${t('general_labels.bonus_action')}`,
    range: `12 ${t('general_labels.squares')}`,
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_1.healing_word.description'),
  },

  {
    id: 'hellish-rebuke',
    name: t('spells.level_1.hellish_rebuke.name'),
    school: t('spells.schools.evocation'),
    damage: `2d10 ${t('damage_types.fire')}`,
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: {
      description: `1 ${t('general_labels.reaction')} - ${t('spells.reactions.hellish_rebuke')}`,
    },
    range: `12 ${t('general_labels.squares')}`,
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_1.hellish_rebuke.description'),
  },

  {
    id: 'heroism',
    name: t('spells.level_1.heroism.name'),
    school: t('spells.schools.enchantment'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.touch'),
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.minute')}`,
    },
    description: t('spells.level_1.heroism.description'),
  },

  {
    id: 'hideous-laughter',
    name: t('spells.level_1.hideous_laughter.name'),
    school: t('spells.schools.enchantment'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.hideous_laughter_1'),
      t('spells.components.hideous_laughter_2'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `6 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.minute')}`,
    },
    description: t('spells.level_1.hideous_laughter.description'),
  },

  {
    id: 'hunters-mark',
    name: t('spells.level_1.hunters_mark.name'),
    school: t('spells.schools.divination'),
    damage: '+1d6',
    components: [t('spells.components.verbal')],
    castingTime: `1 ${t('general_labels.bonus_action')}`,
    range: `18 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.hour')}`,
    },
    description: t('spells.level_1.hunters_mark.description'),
  },

  {
    id: 'identify',
    name: t('spells.level_1.identify.name'),
    school: t('spells.schools.divination'),
    ritual: true,
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.identify_1'),
      t('spells.components.identify_2'),
    ],
    castingTime: `1 ${t('durations.minute')}`,
    range: t('general_labels.touch'),
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_1.identify.description'),
  },

  {
    id: 'illusory-script',
    name: t('spells.level_1.illusory_script.name'),
    school: t('spells.schools.illusion'),
    ritual: true,
    components: [t('spells.components.hand_movement'), t('spells.components.illusory_script')],
    castingTime: `1 ${t('durations.minute')}`,
    range: t('general_labels.touch'),
    duration: `10 ${t('durations.days')}`,
    description: t('spells.level_1.illusory_script.description'),
  },

  {
    id: 'inflict-wounds',
    name: t('spells.level_1.inflict_wounds.name'),
    school: t('spells.schools.necromancy'),
    damage: `3d10 ${t('damage_types.necrotic')}`,
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.touch'),
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_1.inflict_wounds.description'),
  },

  {
    id: 'jump',
    name: t('spells.level_1.jump.name'),
    school: t('spells.schools.transmutation'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.jump'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.touch'),
    duration: `1 ${t('durations.minute')}`,
    description: t('spells.level_1.jump.description'),
  },

  {
    id: 'longstrider',
    name: t('spells.level_1.longstrider.name'),
    school: t('spells.schools.transmutation'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.longstrider'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.touch'),
    duration: `1 ${t('durations.hour')}`,
    description: t('spells.level_1.longstrider.description'),
  },

  {
    id: 'mage-armor',
    name: t('spells.level_1.mage_armor.name'),
    school: t('spells.schools.abjuration'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.mage_armor'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.touch'),
    duration: `8 ${t('durations.hours')}`,
    description: t('spells.level_1.mage_armor.description'),
  },

  {
    id: 'magic-missile',
    name: t('spells.level_1.magic_missile.name'),
    school: t('spells.schools.evocation'),
    damage: {
      description: `1d4 + 1 ${t('damage_types.force')} ${t('spells.damage')} ${t(
        'spells.general_descriptions.per_dart',
      )}`,
    },
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `24 ${t('general_labels.squares')}`,
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_1.magic_missile.description'),
  },

  {
    id: 'protection-from-evil-and-good',
    name: t('spells.level_1.protection_from_evil_and_good.name'),
    school: t('spells.schools.abjuration'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.protection_from_evil_and_good'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.touch'),
    duration: {
      description: `${t('durations.concentration')} 10 ${t('durations.minutes')}`,
    },
    description: t('spells.level_1.protection_from_evil_and_good.description'),
  },

  {
    id: 'purify-food-and-drink',
    name: t('spells.level_1.purify_food_and_drink.name'),
    school: t('spells.schools.transmutation'),
    ritual: true,
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `2 ${t('general_labels.squares')}`,
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_1.purify_food_and_drink.description'),
  },

  {
    id: 'sanctuary',
    name: t('spells.level_1.sanctuary.name'),
    school: t('spells.schools.abjuration'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.sanctuary'),
    ],
    castingTime: `1 ${t('general_labels.bonus_action')}`,
    range: `6 ${t('general_labels.squares')}`,
    duration: `1 ${t('durations.minute')}`,
    description: t('spells.level_1.sanctuary.description'),
  },

  {
    id: 'shield',
    name: t('spells.level_1.shield.name'),
    school: t('spells.schools.abjuration'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: {
      description: `1 ${t('general_labels.reaction')} - ${t('spells.reactions.shield')}`,
    },
    range: t('general_labels.self'),
    duration: `1 ${t('durations.round')}`,
    description: t('spells.level_1.shield.description'),
  },

  {
    id: 'shield-of-faith',
    name: t('spells.level_1.shield_of_faith.name'),
    school: t('spells.schools.abjuration'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.shield_of_faith'),
    ],
    castingTime: `1 ${t('general_labels.bonus_action')}`,
    range: `12 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 10 ${t('durations.minutes')}`,
    },
    description: t('spells.level_1.shield_of_faith.description'),
  },

  {
    id: 'silent-image',
    name: t('spells.level_1.silent_image.name'),
    school: t('spells.schools.illusion'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.silent_image'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `12 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 10 ${t('durations.minutes')}`,
    },
    description: t('spells.level_1.silent_image.description'),
  },

  {
    id: 'sleep',
    name: t('spells.level_1.sleep.name'),
    school: t('spells.schools.enchantment'),
    damage: `${t('durations.up_to')} 5d8`,
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.sleep'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `18 ${t('general_labels.squares')}`,
    duration: `1 ${t('durations.minute')}`,
    description: t('spells.level_1.sleep.description'),
  },

  {
    id: 'speak-with-animals',
    name: t('spells.level_1.speak_with_animals.name'),
    school: t('spells.schools.divination'),
    ritual: true,
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.self'),
    duration: `10 ${t('durations.minutes')}`,
    description: t('spells.level_1.speak_with_animals.description'),
  },

  {
    id: 'thunderwave',
    name: t('spells.level_1.thunderwave.name'),
    school: t('spells.schools.evocation'),
    damage: `2d8 ${t('damage_types.thunder')}`,
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: {
      description: `${t('general_labels.self')} (3 ${t('damage_types.cube')})`,
    },
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_1.thunderwave.description'),
  },

  {
    id: 'unseen-servant',
    name: t('spells.level_1.unseen_servant.name'),
    school: t('spells.schools.conjuration'),
    ritual: true,
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.unseen_servant_1'),
      t('spells.components.unseen_servant_2'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `12 ${t('general_labels.squares')}`,
    duration: `1 ${t('durations.hour')}`,
    description: t('spells.level_1.unseen_servant.description'),
  },
];

export default level1;
