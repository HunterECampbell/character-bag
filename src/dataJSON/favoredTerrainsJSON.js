import i18n from '@/i18n';

i18n.silentTranslationWarn = true;

const favoredTerrains = [
  {
    id: 'arctic',
    name: i18n.t('terrains.arctic'),
  },
  {
    id: 'coast',
    name: i18n.t('terrains.coast'),
  },
  {
    id: 'desert',
    name: i18n.t('terrains.desert'),
  },
  {
    id: 'forest',
    name: i18n.t('terrains.forest'),
  },
  {
    id: 'grassland',
    name: i18n.t('terrains.grassland'),
  },
  {
    id: 'mountain',
    name: i18n.t('terrains.mountain'),
  },
  {
    id: 'swamp',
    name: i18n.t('terrains.swamp'),
  },
];

export default favoredTerrains;
