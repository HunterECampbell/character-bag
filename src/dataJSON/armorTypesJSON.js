import i18n from '@/i18n';

i18n.silentTranslationWarn = true;

const armorTypes = [
  {
    id: 'light_armor',
    name: i18n.t('armor.types.light_armor'),
  },
  {
    id: 'medium_armor',
    name: i18n.t('armor.types.medium_armor'),
  },
  {
    id: 'heavy_armor',
    name: i18n.t('armor.types.heavy_armor'),
  },
  {
    id: 'shields',
    name: i18n.t('armor.types.shields'),
  },
  {
    id: 'nonmetal_light_armor',
    name: i18n.t('armor.types.nonmetal_light_armor'),
  },
  {
    id: 'nonmetal_medium_armor',
    name: i18n.t('armor.types.nonmetal_medium_armor'),
  },
  {
    id: 'nonmetal_shields',
    name: i18n.t('armor.types.nonmetal_shields'),
  },
];

export default armorTypes;
