import i18n from '@/i18n';

import type { GeneralTrait } from '@/global-types';

const generalTraits: GeneralTrait[] = [
  { trait: 'amphibious' },
  {
    trait: 'bite',
    value: `1d6 + ${i18n.global.t('stats.abbreviated.strength')}`,
  },
  { trait: 'blindsider' },
  { trait: 'charge' },
  {
    trait: 'claws',
    value: `1d4 + ${i18n.global.t('stats.abbreviated.strength')}`,
  },
  {
    trait: 'dark_vision',
    value: i18n.global.t('general_labels.square', 12),
  },
  { trait: 'earth_walk' },
  { trait: 'emissary_of_the_sea' },
  { trait: 'enchantment_resistant' },
  { trait: 'equine_build' },
  { trait: 'fey_ancestry' },
  { trait: 'fey' },
  {
    trait: 'flight',
    value: i18n.global.t('general_labels.square', 6),
  },
  { trait: 'foresight' },
  { trait: 'fragile' },
  {
    trait: 'hooves',
    value: `1d4 + ${i18n.global.t('stats.abbreviated.strength')}`,
  },
  {
    trait: 'horns',
    value: `1d6 + ${i18n.global.t('stats.abbreviated.strength')}`,
  },
  { trait: 'jumper' },
  { trait: 'labyrinth_sense' },
  { trait: 'long_limbed' },
  { trait: 'lucky' },
  { trait: 'lucky_footwork' },
  { trait: 'magic_sight' },
  { trait: 'martial_cooperation' },
  { trait: 'mighty_roar' },
  { trait: 'nimble_escape' },
  { trait: 'powerful_attacks' },
  { trait: 'powerful_build' },
  { trait: 'radiant_flux' },
  { trait: 'relentless_endurance' },
  { trait: 'savage_attacks' },
  { trait: 'shape_changer' },
  { trait: 'sunlight_sensitivity' },
  { trait: 'surprise_attack', value: '+2d6' },
  { trait: 'swim', value: i18n.global.t('general_labels.square', 6) },
  {
    trait: 'tail_whip',
    value: `1d4 + ${i18n.global.t('stats.abbreviated.strength')}`,
  },
  {
    trait: 'talons',
    value: `1d4 + ${i18n.global.t('stats.abbreviated.strength')}`,
  },
  { trait: 'trance' },
  { trait: 'unending_breath' },
];

export default generalTraits;
