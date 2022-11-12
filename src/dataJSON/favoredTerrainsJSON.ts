import i18n from '@/i18n';

import type { IDAndName } from '@/global-types';

const favoredTerrains: IDAndName[] = [
  {
    id: 'arctic',
    name: i18n.global.t('terrains.arctic'),
  },
  {
    id: 'coast',
    name: i18n.global.t('terrains.coast'),
  },
  {
    id: 'desert',
    name: i18n.global.t('terrains.desert'),
  },
  {
    id: 'forest',
    name: i18n.global.t('terrains.forest'),
  },
  {
    id: 'grassland',
    name: i18n.global.t('terrains.grassland'),
  },
  {
    id: 'mountain',
    name: i18n.global.t('terrains.mountain'),
  },
  {
    id: 'swamp',
    name: i18n.global.t('terrains.swamp'),
  },
];

export default favoredTerrains;
