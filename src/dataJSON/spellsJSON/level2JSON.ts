import { useI18n } from 'vue-i18n';

const { t } = useI18n();

const level2 = [
  {
    id: 'acid-arrow',
    name: t('spells.level_2.acid_arrow.name'),
    school: t('spells.schools.evocation'),
    damage: {
      description: `4d4 ${t('damage_types.acid')} ${t('general_labels.immediately')}, ${t(
        'general_labels.and',
      )} 2d4 ${t('damage_types.acid')} ${t('general_labels.end_its_next_turn')}`,
    },
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.acid_arrow_1'),
      t('spells.components.acid_arrow_2'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `18 ${t('general_labels.squares')}`,
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_2.acid_arrow.description'),
  },

  {
    id: 'aid',
    name: t('spells.level_2.aid.name'),
    school: t('spells.schools.abjuration'),
    healing: {
      description: `${t('general_labels.each_target')} ${t('general_labels.gains')} 5 ${t(
        'general_labels.max_hp',
      )} ${t('general_labels.and')} 5 ${t('general_labels.current_hp')}`,
    },
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.aid'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `6 ${t('general_labels.squares')}`,
    duration: `8 ${t('durations.hours')}`,
    description: t('spells.level_2.aid.description'),
  },

  {
    id: 'alter-self',
    name: t('spells.level_2.alter_self.name'),
    school: t('spells.schools.transmutation'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.self'),
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.hour')}`,
    },
    description: t('spells.level_2.alter_self.description'),
    descriptionList: t('spells.level_2.alter_self.description_list'),
  },

  {
    id: 'animal-messenger',
    name: t('spells.level_2.animal_messenger.name'),
    school: t('spells.schools.enchantment'),
    ritual: true,
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.animal_messenger'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `6 ${t('general_labels.squares')}`,
    duration: `24 ${t('durations.hours')}`,
    description: t('spells.level_2.animal_messenger.description'),
  },

  {
    id: 'arcane-lock',
    name: t('spells.level_2.arcane_lock.name'),
    school: t('spells.schools.abjuration'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.arcane_lock'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.touch'),
    duration: t('durations.until_dispelled'),
    description: t('spells.level_2.arcane_lock.description'),
  },

  {
    id: 'arcanists-magic-aura',
    name: t('spells.level_2.arcanists_magic_aura.name'),
    school: t('spells.schools.illusion'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.arcanists_magic_aura'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.touch'),
    duration: `24 ${t('durations.hours')}`,
    description: t('spells.level_2.arcanists_magic_aura.description'),
    descriptionList: t('spells.level_2.arcanists_magic_aura.description_list'),
  },

  {
    id: 'augury',
    name: t('spells.level_2.augury.name'),
    school: t('spells.schools.divination'),
    ritual: true,
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.augury'),
    ],
    castingTime: `1 ${t('durations.minute')}`,
    range: t('general_labels.self'),
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_2.augury.description'),
    descriptionList: t('spells.level_2.augury.description_list'),
  },

  {
    id: 'barkskin',
    name: t('spells.level_2.barkskin.name'),
    school: t('spells.schools.transmutation'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.barkskin'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.touch'),
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.hour')}`,
    },
    description: t('spells.level_2.barkskin.description'),
  },

  {
    id: 'blindness-or-deafness',
    name: t('spells.level_2.blindness_or_deafness.name'),
    school: t('spells.schools.necromancy'),
    components: [t('spells.components.verbal')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `6 ${t('general_labels.squares')}`,
    duration: `1 ${t('durations.minute')}`,
    description: t('spells.level_2.blindness_or_deafness.description'),
  },

  {
    id: 'blur',
    name: t('spells.level_2.blur.name'),
    school: t('spells.schools.illusion'),
    components: [t('spells.components.verbal')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.self'),
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.minute')}`,
    },
    description: t('spells.level_2.blur.description'),
  },

  {
    id: 'calm-emotions',
    name: t('spells.level_2.calm_emotions.name'),
    school: t('spells.schools.enchantment'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `12 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.minute')}`,
    },
    description: t('spells.level_2.calm_emotions.description'),
    descriptionList: t('spells.level_2.calm_emotions.description_list'),
  },

  {
    id: 'continual-flame',
    name: t('spells.level_2.continual_flame.name'),
    school: t('spells.schools.evocation'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.continual_flame'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.touch'),
    duration: t('durations.until_dispelled'),
    description: t('spells.level_2.continual_flame.description'),
  },

  {
    id: 'darkness',
    name: t('spells.level_2.darkness.name'),
    school: t('spells.schools.evocation'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.darkness_1'),
      t('spells.components.darkness_2'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `12 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 10 ${t('durations.minutes')}`,
    },
    description: t('spells.level_2.darkness.description'),
  },

  {
    id: 'darkvision',
    name: t('spells.level_2.darkvision.name'),
    school: t('spells.schools.transmutation'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.darkvision'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.touch'),
    duration: `8 ${t('durations.hours')}`,
    description: t('spells.level_2.darkvision.description'),
  },

  {
    id: 'detect-thoughts',
    name: t('spells.level_2.detect_thoughts.name'),
    school: t('spells.schools.divination'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.detect_thoughts'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.self'),
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.minute')}`,
    },
    description: t('spells.level_2.detect_thoughts.description'),
  },

  {
    id: 'enhance-ability',
    name: t('spells.level_2.enhance_ability.name'),
    school: t('spells.schools.transmutation'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.enhance_ability'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.touch'),
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.hour')}`,
    },
    description: t('spells.level_2.enhance_ability.description'),
    descriptionList: t('spells.level_2.enhance_ability.description_list'),
  },

  {
    id: 'enlarge-or-reduce',
    name: t('spells.level_2.enlarge_or_reduce.name'),
    school: t('spells.schools.transmutation'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.enlarge_or_reduce'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `6 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.minute')}`,
    },
    description: t('spells.level_2.enlarge_or_reduce.description'),
    descriptionList: t('spells.level_2.enlarge_or_reduce.description_list'),
  },

  {
    id: 'enthrall',
    name: t('spells.level_2.enthrall.name'),
    school: t('spells.schools.enchantment'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `12 ${t('general_labels.squares')}`,
    duration: `1 ${t('durations.minute')}`,
    description: t('spells.level_2.enthrall.description'),
  },

  {
    id: 'find-steed',
    name: t('spells.level_2.find_steed.name'),
    school: t('spells.schools.conjuration'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `10 ${t('durations.minutes')}`,
    range: `6 ${t('general_labels.squares')}`,
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_2.find_steed.description'),
    descriptionList: t('spells.level_2.find_steed.description_list'),
  },

  {
    id: 'find-traps',
    name: t('spells.level_2.find_traps.name'),
    school: t('spells.schools.divination'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `24 ${t('general_labels.squares')}`,
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_2.find_traps.description'),
  },

  {
    id: 'flame-blade',
    name: t('spells.level_2.flame_blade.name'),
    school: t('spells.schools.evocation'),
    damage: `3d6 ${t('damage_types.fire')}`,
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.flame_blade'),
    ],
    castingTime: `1 ${t('general_labels.bonus_action')}`,
    range: t('general_labels.self'),
    duration: {
      description: `${t('durations.concentration')} 10 ${t('durations.minutes')}`,
    },
    description: t('spells.level_2.flame_blade.description'),
  },

  {
    id: 'flaming-sphere',
    name: t('spells.level_2.flaming_sphere.name'),
    school: t('spells.schools.conjuration'),
    damage: `2d6 ${t('damage_types.fire')}`,
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.flaming_sphere_1'),
      t('spells.components.flaming_sphere_2'),
      t('spells.components.flaming_sphere_3'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `12 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.minute')}`,
    },
    description: t('spells.level_2.flaming_sphere.description'),
  },

  {
    id: 'gentle-repose',
    name: t('spells.level_2.gentle_repose.name'),
    school: t('spells.schools.necromancy'),
    ritual: true,
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.gentle_repose'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.touch'),
    duration: `10 ${t('durations.days')}`,
    description: t('spells.level_2.gentle_repose.description'),
  },

  {
    id: 'gust-of-wind',
    name: t('spells.level_2.gust_of_wind.name'),
    school: t('spells.schools.evocation'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.gust_of_wind'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: {
      description: `${t('general_labels.self')} (12x2 ${t('damage_types.line')})`,
    },
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.minute')}`,
    },
    description: t('spells.level_2.gust_of_wind.description'),
  },

  {
    id: 'heat-metal',
    name: t('spells.level_2.heat_metal.name'),
    school: t('spells.schools.transmutation'),
    damage: `2d8 ${t('damage_types.fire')}`,
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.heat_metal_1'),
      t('spells.components.heat_metal_2'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `12 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.minute')}`,
    },
    description: t('spells.level_2.heat_metal.description'),
  },

  {
    id: 'hold-person',
    name: t('spells.level_2.hold_person.name'),
    school: t('spells.schools.enchantment'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.hold_person'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `12 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.minute')}`,
    },
    description: t('spells.level_2.hold_person.description'),
  },

  {
    id: 'invisibility',
    name: t('spells.level_2.invisibility.name'),
    school: t('spells.schools.illusion'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.invisibility'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.touch'),
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.hour')}`,
    },
    description: t('spells.level_2.invisibility.description'),
  },

  {
    id: 'knock',
    name: t('spells.level_2.knock.name'),
    school: t('spells.schools.transmutation'),
    components: [t('spells.components.verbal')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `12 ${t('general_labels.squares')}`,
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_2.knock.description'),
  },

  {
    id: 'lesser-restoration',
    name: t('spells.level_2.lesser_restoration.name'),
    school: t('spells.schools.abjuration'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.touch'),
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_2.lesser_restoration.description'),
  },

  {
    id: 'levitate',
    name: t('spells.level_2.levitate.name'),
    school: t('spells.schools.transmutation'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.levitate'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `12 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 10 ${t('durations.minutes')}`,
    },
    description: t('spells.level_2.levitate.description'),
  },

  {
    id: 'locate-animals-or-plants',
    name: t('spells.level_2.locate_animals_or_plants.name'),
    school: t('spells.schools.divination'),
    ritual: true,
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.locate_animals_or_plants'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.self'),
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_2.locate_animals_or_plants.description'),
  },

  {
    id: 'locate-object',
    name: t('spells.level_2.locate_object.name'),
    school: t('spells.schools.divination'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.locate_object'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.self'),
    duration: {
      description: `${t('durations.concentration')} 10 ${t('durations.minutes')}`,
    },
    description: t('spells.level_2.locate_object.description'),
  },

  {
    id: 'magic-mouth',
    name: t('spells.level_2.magic_mouth.name'),
    school: t('spells.schools.illusion'),
    ritual: true,
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.magic_mouth'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `6 ${t('general_labels.squares')}`,
    duration: t('durations.until_dispelled'),
    description: t('spells.level_2.magic_mouth.description'),
  },

  {
    id: 'magic-weapon',
    name: t('spells.level_2.magic_weapon.name'),
    school: t('spells.schools.transmutation'),
    damage: '+1',
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.bonus_action')}`,
    range: t('general_labels.touch'),
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.hour')}`,
    },
    description: t('spells.level_2.magic_weapon.description'),
  },

  {
    id: 'mirror-image',
    name: t('spells.level_2.mirror_image.name'),
    school: t('spells.schools.illusion'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.self'),
    duration: `1 ${t('durations.minute')}`,
    description: t('spells.level_2.mirror_image.description'),
  },

  {
    id: 'misty-step',
    name: t('spells.level_2.misty_step.name'),
    school: t('spells.schools.conjuration'),
    components: [t('spells.components.verbal')],
    castingTime: `1 ${t('general_labels.bonus_action')}`,
    range: t('general_labels.self'),
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_2.misty_step.description'),
  },

  {
    id: 'moonbeam',
    name: t('spells.level_2.moonbeam.name'),
    school: t('spells.schools.evocation'),
    damage: `2d10 ${t('damage_types.radiant')}`,
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.moonbeam_1'),
      t('spells.components.moonbeam_2'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `24 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.minute')}`,
    },
    description: t('spells.level_2.moonbeam.description'),
  },

  {
    id: 'pass-without-trace',
    name: t('spells.level_2.pass_without_trace.name'),
    school: t('spells.schools.abjuration'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.pass_without_trace_1'),
      t('spells.components.pass_without_trace_2'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.self'),
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.hour')}`,
    },
    description: t('spells.level_2.pass_without_trace.description'),
  },

  {
    id: 'prayer-of-healing',
    name: t('spells.level_2.prayer_of_healing.name'),
    school: t('spells.schools.evocation'),
    healing: {
      description: `2d8 + ${t('general_labels.spellcasting_ability_modifier')}`,
    },
    components: [t('spells.components.verbal')],
    castingTime: `10 ${t('durations.minutes')}`,
    range: `6 ${t('general_labels.squares')}`,
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_2.prayer_of_healing.description'),
  },

  {
    id: 'protection-from-poison',
    name: t('spells.level_2.protection_from_poison.name'),
    school: t('spells.schools.abjuration'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.touch'),
    duration: `1 ${t('durations.hour')}`,
    description: t('spells.level_2.protection_from_poison.description'),
  },

  {
    id: 'ray-of-enfeeblement',
    name: t('spells.level_2.ray_of_enfeeblement.name'),
    school: t('spells.schools.necromancy'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `12 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.minute')}`,
    },
    description: t('spells.level_2.ray_of_enfeeblement.description'),
  },

  {
    id: 'rope-trick',
    name: t('spells.level_2.rope_trick.name'),
    school: t('spells.schools.transmutation'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.rope_trick_1'),
      t('spells.components.rope_trick_2'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.touch'),
    duration: `1 ${t('durations.hour')}`,
    description: t('spells.level_2.rope_trick.description'),
  },

  {
    id: 'scorching-ray',
    name: t('spells.level_2.scorching_ray.name'),
    school: t('spells.schools.evocation'),
    damage: `2d6 ${t('damage_types.fire')} ${t('spells.general_descriptions.per_ray')}`,
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `24 ${t('general_labels.squares')}`,
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_2.scorching_ray.description'),
  },

  {
    id: 'see-invisibility',
    name: t('spells.level_2.see_invisibility.name'),
    school: t('spells.schools.divination'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.see_invisibility_1'),
      t('spells.components.see_invisibility_2'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.self'),
    duration: `1 ${t('durations.hour')}`,
    description: t('spells.level_2.see_invisibility.description'),
  },

  {
    id: 'shatter',
    name: t('spells.level_2.shatter.name'),
    school: t('spells.schools.evocation'),
    damage: `3d8 ${t('damage_types.thunder')}`,
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.shatter'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `12 ${t('general_labels.squares')}`,
    duration: { description: t('durations.instantaneous') },
    description: t('spells.level_2.shatter.description'),
  },

  {
    id: 'silence',
    name: t('spells.level_2.silence.name'),
    school: t('spells.schools.illusion'),
    ritual: true,
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `24 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 10 ${t('durations.minutes')}`,
    },
    description: t('spells.level_2.silence.description'),
  },

  {
    id: 'spider-climb',
    name: t('spells.level_2.spider_climb.name'),
    school: t('spells.schools.transmutation'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.spider_climb_1'),
      t('spells.components.spider_climb_2'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.touch'),
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.hour')}`,
    },
    description: t('spells.level_2.spider_climb.description'),
  },

  {
    id: 'spike-growth',
    name: t('spells.level_2.spike_growth.name'),
    school: t('spells.schools.transmutation'),
    damage: `2d4 ${t('damage_types.piercing')}`,
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.spike_growth'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `30 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 10 ${t('durations.minutes')}`,
    },
    description: t('spells.level_2.spike_growth.description'),
  },

  {
    id: 'spiritual-weapon',
    name: t('spells.level_2.spiritual_weapon.name'),
    school: t('spells.schools.evocation'),
    damage: {
      description: `2d8 ${t('damage_types.force')} + ${t(
        'general_labels.spellcasting_ability_modifier',
      )}`,
    },
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.bonus_action')}`,
    range: `12 ${t('general_labels.squares')}`,
    duration: `1 ${t('durations.minute')}`,
    description: t('spells.level_2.spiritual_weapon.description'),
  },

  {
    id: 'suggestion',
    name: t('spells.level_2.suggestion.name'),
    school: t('spells.schools.enchantment'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.suggestion_1'),
      t('spells.components.suggestion_2'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `6 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 8 ${t('durations.hours')}`,
    },
    description: t('spells.level_2.suggestion.description'),
  },

  {
    id: 'warding-bond',
    name: t('spells.level_2.warding_bond.name'),
    school: t('spells.schools.abjuration'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.warding_bond'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: t('general_labels.touch'),
    duration: `1 ${t('durations.hour')}`,
    description: t('spells.level_2.warding_bond.description'),
  },

  {
    id: 'web',
    name: t('spells.level_2.web.name'),
    school: t('spells.schools.conjuration'),
    components: [
      t('spells.components.verbal'),
      t('spells.components.hand_movement'),
      t('spells.components.web'),
    ],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `12 ${t('general_labels.squares')}`,
    duration: {
      description: `${t('durations.concentration')} 1 ${t('durations.hour')}`,
    },
    description: t('spells.level_2.web.description'),
  },

  {
    id: 'zone-of-truth',
    name: t('spells.level_2.zone_of_truth.name'),
    school: t('spells.schools.enchantment'),
    components: [t('spells.components.verbal'), t('spells.components.hand_movement')],
    castingTime: `1 ${t('general_labels.action')}`,
    range: `12 ${t('general_labels.squares')}`,
    duration: `10 ${t('durations.minutes')}`,
    description: t('spells.level_2.zone_of_truth.description'),
  },
];

export default level2;
