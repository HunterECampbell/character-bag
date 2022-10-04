import i18n from '@/i18n';

i18n.silentTranslationWarn = true;

const armorTypes = [
  {
    id: 'light_armor',
    name: i18n.t('armors.types.light_armor'),
  },
  {
    id: 'medium_armor',
    name: i18n.t('armors.types.medium_armor'),
  },
  {
    id: 'heavy_armor',
    name: i18n.t('armors.types.heavy_armor'),
  },
  {
    id: 'shields',
    name: i18n.t('armors.types.shields'),
  },
  {
    id: 'nonmetal_light_armor',
    name: i18n.t('armors.types.nonmetal_light_armor'),
  },
  {
    id: 'nonmetal_medium_armor',
    name: i18n.t('armors.types.nonmetal_medium_armor'),
  },
  {
    id: 'nonmetal_shields',
    name: i18n.t('armors.types.nonmetal_shields'),
  },
];

export default armorTypes;
