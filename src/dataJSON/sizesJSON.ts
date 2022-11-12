import i18n from '@/i18n';

import type { Size } from '@/global-types';

const sizes: Size[] = [
  {
    id: 'fine',
    name: i18n.global.t('sizes.fine'),
    maxHeight: i18n.global.t('sizes.heights.fine'),
    maxWeight: i18n.global.t('sizes.weights.fine'),
    space: i18n.global.t('sizes.spaces.fine'),
  },
  {
    id: 'diminutive',
    name: i18n.global.t('sizes.diminutive'),
    maxHeight: i18n.global.t('sizes.heights.diminutive'),
    maxWeight: i18n.global.t('sizes.weights.diminutive'),
    space: i18n.global.t('sizes.spaces.diminutive'),
  },
  {
    id: 'tiny',
    name: i18n.global.t('sizes.tiny'),
    maxHeight: i18n.global.t('sizes.heights.tiny'),
    maxWeight: i18n.global.t('sizes.weights.tiny'),
    space: i18n.global.t('sizes.spaces.tiny'),
  },
  {
    id: 'small',
    name: i18n.global.t('sizes.small'),
    maxHeight: i18n.global.t('sizes.heights.small'),
    maxWeight: i18n.global.t('sizes.weights.small'),
    space: i18n.global.t('sizes.spaces.small'),
  },
  {
    id: 'medium',
    name: i18n.global.t('sizes.medium'),
    maxHeight: i18n.global.t('sizes.heights.medium'),
    maxWeight: i18n.global.t('sizes.weights.medium'),
    space: i18n.global.t('sizes.spaces.medium'),
  },
  {
    id: 'large',
    name: i18n.global.t('sizes.large'),
    maxHeight: i18n.global.t('sizes.heights.large'),
    maxWeight: i18n.global.t('sizes.weights.large'),
    space: i18n.global.t('sizes.spaces.large'),
  },
  {
    id: 'huge',
    name: i18n.global.t('sizes.huge'),
    maxHeight: i18n.global.t('sizes.heights.huge'),
    maxWeight: i18n.global.t('sizes.weights.huge'),
    space: i18n.global.t('sizes.spaces.huge'),
  },
  {
    id: 'gargantuan',
    name: i18n.global.t('sizes.gargantuan'),
    maxHeight: i18n.global.t('sizes.heights.gargantuan'),
    maxWeight: i18n.global.t('sizes.weights.gargantuan'),
    space: i18n.global.t('sizes.spaces.gargantuan'),
  },
  {
    id: 'colossal',
    name: i18n.global.t('sizes.colossal'),
    maxHeight: i18n.global.t('sizes.heights.colossal'),
    maxWeight: i18n.global.t('sizes.weights.colossal'),
    space: i18n.global.t('sizes.spaces.colossal'),
  },
];

export default sizes;
