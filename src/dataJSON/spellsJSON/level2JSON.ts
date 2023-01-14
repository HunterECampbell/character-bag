import i18n from '@/i18n';

import type { Spell } from '@/global-types';

const level2: Spell[] = [
  {
    id: 'acid-arrow',
    name: i18n.global.t('spells.level_2.acid_arrow.name'),
    level: 'level2',
    school: i18n.global.t('spells.schools.evocation'),
    damage: {
      description: `4d4 ${i18n.global.t('damage_types.acid')} ${i18n.global
        .t('general_labels.immediately')
        .toLowerCase()}, ${i18n.global.t('general_labels.and')} 2d4 ${i18n.global.t(
        'damage_types.acid',
      )} ${i18n.global.t('general_labels.end_its_next_turn')}`,
    },
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.acid_arrow_1'),
      i18n.global.t('spells.components.acid_arrow_2'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 18),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_2.acid_arrow.description'),
  },

  {
    id: 'aid',
    name: i18n.global.t('spells.level_2.aid.name'),
    level: 'level2',
    school: i18n.global.t('spells.schools.abjuration'),
    healing: {
      description: `${i18n.global.t('general_labels.each_target')} ${i18n.global
        .t('general_labels.gains')
        .toLowerCase()} 5 ${i18n.global.t('general_labels.max_hp')} ${i18n.global.t(
        'general_labels.and',
      )} 5 ${i18n.global.t('general_labels.current_hp')}`,
    },
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.aid'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 6),
    duration: i18n.global.t('durations.hour', 8),
    description: i18n.global.tm('spells.level_2.aid.description'),
  },

  {
    id: 'alter-self',
    name: i18n.global.t('spells.level_2.alter_self.name'),
    level: 'level2',
    school: i18n.global.t('spells.schools.transmutation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.self'),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.hour',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_2.alter_self.description'),
    descriptionList: i18n.global.tm('spells.level_2.alter_self.description_list'),
  },

  {
    id: 'animal-messenger',
    name: i18n.global.t('spells.level_2.animal_messenger.name'),
    level: 'level2',
    school: i18n.global.t('spells.schools.enchantment'),
    ritual: true,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.animal_messenger'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 6),
    duration: i18n.global.t('durations.hour', 24),
    description: i18n.global.tm('spells.level_2.animal_messenger.description'),
  },

  {
    id: 'arcane-lock',
    name: i18n.global.t('spells.level_2.arcane_lock.name'),
    level: 'level2',
    school: i18n.global.t('spells.schools.abjuration'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.arcane_lock'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.touch'),
    duration: i18n.global.t('durations.until_dispelled'),
    description: i18n.global.tm('spells.level_2.arcane_lock.description'),
  },

  {
    id: 'arcanists-magic-aura',
    name: i18n.global.t('spells.level_2.arcanists_magic_aura.name'),
    level: 'level2',
    school: i18n.global.t('spells.schools.illusion'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.arcanists_magic_aura'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.touch'),
    duration: i18n.global.t('durations.hour', 24),
    description: i18n.global.tm('spells.level_2.arcanists_magic_aura.description'),
    descriptionList: i18n.global.tm('spells.level_2.arcanists_magic_aura.description_list'),
  },

  {
    id: 'augury',
    name: i18n.global.t('spells.level_2.augury.name'),
    level: 'level2',
    school: i18n.global.t('spells.schools.divination'),
    ritual: true,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.augury'),
    ],
    castingTime: i18n.global.t('durations.minute', 1),
    range: i18n.global.t('general_labels.self'),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_2.augury.description'),
    descriptionList: i18n.global.tm('spells.level_2.augury.description_list'),
  },

  {
    id: 'barkskin',
    name: i18n.global.t('spells.level_2.barkskin.name'),
    level: 'level2',
    school: i18n.global.t('spells.schools.transmutation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.barkskin'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.touch'),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.hour',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_2.barkskin.description'),
  },

  {
    id: 'blindness-or-deafness',
    name: i18n.global.t('spells.level_2.blindness_or_deafness.name'),
    level: 'level2',
    school: i18n.global.t('spells.schools.necromancy'),
    components: [i18n.global.t('spells.components.verbal')],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 6),
    duration: i18n.global.t('durations.minute', 1),
    description: i18n.global.tm('spells.level_2.blindness_or_deafness.description'),
  },

  {
    id: 'blur',
    name: i18n.global.t('spells.level_2.blur.name'),
    level: 'level2',
    school: i18n.global.t('spells.schools.illusion'),
    components: [i18n.global.t('spells.components.verbal')],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.self'),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_2.blur.description'),
  },

  {
    id: 'calm-emotions',
    name: i18n.global.t('spells.level_2.calm_emotions.name'),
    level: 'level2',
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
    description: i18n.global.tm('spells.level_2.calm_emotions.description'),
    descriptionList: i18n.global.tm('spells.level_2.calm_emotions.description_list'),
  },

  {
    id: 'continual-flame',
    name: i18n.global.t('spells.level_2.continual_flame.name'),
    level: 'level2',
    school: i18n.global.t('spells.schools.evocation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.continual_flame'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.touch'),
    duration: i18n.global.t('durations.until_dispelled'),
    description: i18n.global.tm('spells.level_2.continual_flame.description'),
  },

  {
    id: 'darkness',
    name: i18n.global.t('spells.level_2.darkness.name'),
    level: 'level2',
    school: i18n.global.t('spells.schools.evocation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.darkness_1'),
      i18n.global.t('spells.components.darkness_2'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 12),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        10,
      )}`,
    },
    description: i18n.global.tm('spells.level_2.darkness.description'),
  },

  {
    id: 'darkvision',
    name: i18n.global.t('spells.level_2.darkvision.name'),
    level: 'level2',
    school: i18n.global.t('spells.schools.transmutation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.darkvision'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.touch'),
    duration: i18n.global.t('durations.hour', 8),
    description: i18n.global.tm('spells.level_2.darkvision.description'),
  },

  {
    id: 'detect-thoughts',
    name: i18n.global.t('spells.level_2.detect_thoughts.name'),
    level: 'level2',
    school: i18n.global.t('spells.schools.divination'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.detect_thoughts'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.self'),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_2.detect_thoughts.description'),
  },

  {
    id: 'enhance-ability',
    name: i18n.global.t('spells.level_2.enhance_ability.name'),
    level: 'level2',
    school: i18n.global.t('spells.schools.transmutation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.enhance_ability'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.touch'),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.hour',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_2.enhance_ability.description'),
    descriptionList: i18n.global.tm('spells.level_2.enhance_ability.description_list'),
  },

  {
    id: 'enlarge-or-reduce',
    name: i18n.global.t('spells.level_2.enlarge_or_reduce.name'),
    level: 'level2',
    school: i18n.global.t('spells.schools.transmutation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.enlarge_or_reduce'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 6),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_2.enlarge_or_reduce.description'),
    descriptionList: i18n.global.tm('spells.level_2.enlarge_or_reduce.description_list'),
  },

  {
    id: 'enthrall',
    name: i18n.global.t('spells.level_2.enthrall.name'),
    level: 'level2',
    school: i18n.global.t('spells.schools.enchantment'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 12),
    duration: i18n.global.t('durations.minute', 1),
    description: i18n.global.tm('spells.level_2.enthrall.description'),
  },

  {
    id: 'find-steed',
    name: i18n.global.t('spells.level_2.find_steed.name'),
    level: 'level2',
    school: i18n.global.t('spells.schools.conjuration'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: i18n.global.t('durations.minute', 10),
    range: i18n.global.t('general_labels.square', 6),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_2.find_steed.description'),
    descriptionList: i18n.global.tm('spells.level_2.find_steed.description_list'),
  },

  {
    id: 'find-traps',
    name: i18n.global.t('spells.level_2.find_traps.name'),
    level: 'level2',
    school: i18n.global.t('spells.schools.divination'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 24),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_2.find_traps.description'),
  },

  {
    id: 'flame-blade',
    name: i18n.global.t('spells.level_2.flame_blade.name'),
    level: 'level2',
    school: i18n.global.t('spells.schools.evocation'),
    damage: `3d6 ${i18n.global.t('damage_types.fire')}`,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.flame_blade'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.bonus_action')}`,
    range: i18n.global.t('general_labels.self'),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        10,
      )}`,
    },
    description: i18n.global.tm('spells.level_2.flame_blade.description'),
  },

  {
    id: 'flaming-sphere',
    name: i18n.global.t('spells.level_2.flaming_sphere.name'),
    level: 'level2',
    school: i18n.global.t('spells.schools.conjuration'),
    damage: `2d6 ${i18n.global.t('damage_types.fire')}`,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.flaming_sphere_1'),
      i18n.global.t('spells.components.flaming_sphere_2'),
      i18n.global.t('spells.components.flaming_sphere_3'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 12),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_2.flaming_sphere.description'),
  },

  {
    id: 'gentle-repose',
    name: i18n.global.t('spells.level_2.gentle_repose.name'),
    level: 'level2',
    school: i18n.global.t('spells.schools.necromancy'),
    ritual: true,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.gentle_repose'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.touch'),
    duration: i18n.global.t('durations.day', 10),
    description: i18n.global.tm('spells.level_2.gentle_repose.description'),
  },

  {
    id: 'gust-of-wind',
    name: i18n.global.t('spells.level_2.gust_of_wind.name'),
    level: 'level2',
    school: i18n.global.t('spells.schools.evocation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.gust_of_wind'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: {
      description: `${i18n.global.t('general_labels.self')} (12x2 ${i18n.global.t(
        'damage_types.line',
      )})`,
    },
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_2.gust_of_wind.description'),
  },

  {
    id: 'heat-metal',
    name: i18n.global.t('spells.level_2.heat_metal.name'),
    level: 'level2',
    school: i18n.global.t('spells.schools.transmutation'),
    damage: `2d8 ${i18n.global.t('damage_types.fire')}`,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.heat_metal_1'),
      i18n.global.t('spells.components.heat_metal_2'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 12),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_2.heat_metal.description'),
  },

  {
    id: 'hold-person',
    name: i18n.global.t('spells.level_2.hold_person.name'),
    level: 'level2',
    school: i18n.global.t('spells.schools.enchantment'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.hold_person'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 12),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_2.hold_person.description'),
  },

  {
    id: 'invisibility',
    name: i18n.global.t('spells.level_2.invisibility.name'),
    level: 'level2',
    school: i18n.global.t('spells.schools.illusion'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.invisibility'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.touch'),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.hour',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_2.invisibility.description'),
  },

  {
    id: 'knock',
    name: i18n.global.t('spells.level_2.knock.name'),
    level: 'level2',
    school: i18n.global.t('spells.schools.transmutation'),
    components: [i18n.global.t('spells.components.verbal')],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 12),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_2.knock.description'),
  },

  {
    id: 'lesser-restoration',
    name: i18n.global.t('spells.level_2.lesser_restoration.name'),
    level: 'level2',
    school: i18n.global.t('spells.schools.abjuration'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.touch'),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_2.lesser_restoration.description'),
  },

  {
    id: 'levitate',
    name: i18n.global.t('spells.level_2.levitate.name'),
    level: 'level2',
    school: i18n.global.t('spells.schools.transmutation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.levitate'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 12),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        10,
      )}`,
    },
    description: i18n.global.tm('spells.level_2.levitate.description'),
  },

  {
    id: 'locate-animals-or-plants',
    name: i18n.global.t('spells.level_2.locate_animals_or_plants.name'),
    level: 'level2',
    school: i18n.global.t('spells.schools.divination'),
    ritual: true,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.locate_animals_or_plants'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.self'),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_2.locate_animals_or_plants.description'),
  },

  {
    id: 'locate-object',
    name: i18n.global.t('spells.level_2.locate_object.name'),
    level: 'level2',
    school: i18n.global.t('spells.schools.divination'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.locate_object'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.self'),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        10,
      )}`,
    },
    description: i18n.global.tm('spells.level_2.locate_object.description'),
  },

  {
    id: 'magic-mouth',
    name: i18n.global.t('spells.level_2.magic_mouth.name'),
    level: 'level2',
    school: i18n.global.t('spells.schools.illusion'),
    ritual: true,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.magic_mouth'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 6),
    duration: i18n.global.t('durations.until_dispelled'),
    description: i18n.global.tm('spells.level_2.magic_mouth.description'),
  },

  {
    id: 'magic-weapon',
    name: i18n.global.t('spells.level_2.magic_weapon.name'),
    level: 'level2',
    school: i18n.global.t('spells.schools.transmutation'),
    damage: '+1',
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.bonus_action')}`,
    range: i18n.global.t('general_labels.touch'),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.hour',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_2.magic_weapon.description'),
  },

  {
    id: 'mirror-image',
    name: i18n.global.t('spells.level_2.mirror_image.name'),
    level: 'level2',
    school: i18n.global.t('spells.schools.illusion'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.self'),
    duration: i18n.global.t('durations.minute', 1),
    description: i18n.global.tm('spells.level_2.mirror_image.description'),
  },

  {
    id: 'misty-step',
    name: i18n.global.t('spells.level_2.misty_step.name'),
    level: 'level2',
    school: i18n.global.t('spells.schools.conjuration'),
    components: [i18n.global.t('spells.components.verbal')],
    castingTime: `1 ${i18n.global.t('general_labels.bonus_action')}`,
    range: i18n.global.t('general_labels.self'),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_2.misty_step.description'),
  },

  {
    id: 'moonbeam',
    name: i18n.global.t('spells.level_2.moonbeam.name'),
    level: 'level2',
    school: i18n.global.t('spells.schools.evocation'),
    damage: `2d10 ${i18n.global.t('damage_types.radiant')}`,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.moonbeam_1'),
      i18n.global.t('spells.components.moonbeam_2'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 24),
    duration: {
      description: `${i18n.global.t('durations.concentration')} 1 ${i18n.global.t(
        'durations.minute',
      )}`,
    },
    description: i18n.global.tm('spells.level_2.moonbeam.description'),
  },

  {
    id: 'pass-without-trace',
    name: i18n.global.t('spells.level_2.pass_without_trace.name'),
    level: 'level2',
    school: i18n.global.t('spells.schools.abjuration'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.pass_without_trace_1'),
      i18n.global.t('spells.components.pass_without_trace_2'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.self'),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.hour',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_2.pass_without_trace.description'),
  },

  {
    id: 'prayer-of-healing',
    name: i18n.global.t('spells.level_2.prayer_of_healing.name'),
    level: 'level2',
    school: i18n.global.t('spells.schools.evocation'),
    healing: {
      description: `2d8 + ${i18n.global.t('general_labels.spellcasting_ability_modifier')}`,
    },
    components: [i18n.global.t('spells.components.verbal')],
    castingTime: i18n.global.t('durations.minute', 10),
    range: i18n.global.t('general_labels.square', 6),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_2.prayer_of_healing.description'),
  },

  {
    id: 'protection-from-poison',
    name: i18n.global.t('spells.level_2.protection_from_poison.name'),
    level: 'level2',
    school: i18n.global.t('spells.schools.abjuration'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.touch'),
    duration: i18n.global.t('durations.hour', 1),
    description: i18n.global.tm('spells.level_2.protection_from_poison.description'),
  },

  {
    id: 'ray-of-enfeeblement',
    name: i18n.global.t('spells.level_2.ray_of_enfeeblement.name'),
    level: 'level2',
    school: i18n.global.t('spells.schools.necromancy'),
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
    description: i18n.global.tm('spells.level_2.ray_of_enfeeblement.description'),
  },

  {
    id: 'rope-trick',
    name: i18n.global.t('spells.level_2.rope_trick.name'),
    level: 'level2',
    school: i18n.global.t('spells.schools.transmutation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.rope_trick_1'),
      i18n.global.t('spells.components.rope_trick_2'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.touch'),
    duration: i18n.global.t('durations.hour', 1),
    description: i18n.global.tm('spells.level_2.rope_trick.description'),
  },

  {
    id: 'scorching-ray',
    name: i18n.global.t('spells.level_2.scorching_ray.name'),
    level: 'level2',
    school: i18n.global.t('spells.schools.evocation'),
    damage: `2d6 ${i18n.global.t('damage_types.fire')} ${i18n.global.t(
      'spells.general_descriptions.per_ray',
    )}`,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 24),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_2.scorching_ray.description'),
  },

  {
    id: 'see-invisibility',
    name: i18n.global.t('spells.level_2.see_invisibility.name'),
    level: 'level2',
    school: i18n.global.t('spells.schools.divination'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.see_invisibility_1'),
      i18n.global.t('spells.components.see_invisibility_2'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.self'),
    duration: i18n.global.t('durations.hour', 1),
    description: i18n.global.tm('spells.level_2.see_invisibility.description'),
  },

  {
    id: 'shatter',
    name: i18n.global.t('spells.level_2.shatter.name'),
    level: 'level2',
    school: i18n.global.t('spells.schools.evocation'),
    damage: `3d8 ${i18n.global.t('damage_types.thunder')}`,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.shatter'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 12),
    duration: { description: i18n.global.t('durations.instantaneous') },
    description: i18n.global.tm('spells.level_2.shatter.description'),
  },

  {
    id: 'silence',
    name: i18n.global.t('spells.level_2.silence.name'),
    level: 'level2',
    school: i18n.global.t('spells.schools.illusion'),
    ritual: true,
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
    description: i18n.global.tm('spells.level_2.silence.description'),
  },

  {
    id: 'spider-climb',
    name: i18n.global.t('spells.level_2.spider_climb.name'),
    level: 'level2',
    school: i18n.global.t('spells.schools.transmutation'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.spider_climb_1'),
      i18n.global.t('spells.components.spider_climb_2'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.touch'),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.hour',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_2.spider_climb.description'),
  },

  {
    id: 'spike-growth',
    name: i18n.global.t('spells.level_2.spike_growth.name'),
    level: 'level2',
    school: i18n.global.t('spells.schools.transmutation'),
    damage: `2d4 ${i18n.global.t('damage_types.piercing')}`,
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.spike_growth'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 30),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.minute',
        10,
      )}`,
    },
    description: i18n.global.tm('spells.level_2.spike_growth.description'),
  },

  {
    id: 'spiritual-weapon',
    name: i18n.global.t('spells.level_2.spiritual_weapon.name'),
    level: 'level2',
    school: i18n.global.t('spells.schools.evocation'),
    damage: {
      description: `2d8 ${i18n.global.t('damage_types.force')} + ${i18n.global.t(
        'general_labels.spellcasting_ability_modifier',
      )}`,
    },
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.bonus_action')}`,
    range: i18n.global.t('general_labels.square', 12),
    duration: i18n.global.t('durations.minute', 1),
    description: i18n.global.tm('spells.level_2.spiritual_weapon.description'),
  },

  {
    id: 'suggestion',
    name: i18n.global.t('spells.level_2.suggestion.name'),
    level: 'level2',
    school: i18n.global.t('spells.schools.enchantment'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.suggestion_1'),
      i18n.global.t('spells.components.suggestion_2'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 6),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.hour',
        8,
      )}`,
    },
    description: i18n.global.tm('spells.level_2.suggestion.description'),
  },

  {
    id: 'warding-bond',
    name: i18n.global.t('spells.level_2.warding_bond.name'),
    level: 'level2',
    school: i18n.global.t('spells.schools.abjuration'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.warding_bond'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.touch'),
    duration: i18n.global.t('durations.hour', 1),
    description: i18n.global.tm('spells.level_2.warding_bond.description'),
  },

  {
    id: 'web',
    name: i18n.global.t('spells.level_2.web.name'),
    level: 'level2',
    school: i18n.global.t('spells.schools.conjuration'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
      i18n.global.t('spells.components.web'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 12),
    duration: {
      description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
        'durations.hour',
        1,
      )}`,
    },
    description: i18n.global.tm('spells.level_2.web.description'),
  },

  {
    id: 'zone-of-truth',
    name: i18n.global.t('spells.level_2.zone_of_truth.name'),
    level: 'level2',
    school: i18n.global.t('spells.schools.enchantment'),
    components: [
      i18n.global.t('spells.components.verbal'),
      i18n.global.t('spells.components.hand_movement'),
    ],
    castingTime: `1 ${i18n.global.t('general_labels.action')}`,
    range: i18n.global.t('general_labels.square', 12),
    duration: i18n.global.t('durations.minute', 10),
    description: i18n.global.tm('spells.level_2.zone_of_truth.description'),
  },
];

export default level2;
