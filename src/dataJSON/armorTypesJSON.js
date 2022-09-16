import i18n from '@/i18n';

i18n.silentTranslationWarn = true;

const armorTypes = [
  {
    id: 'light_armor',
    name: i18n.t('proficiencies.light_armor'),
  },
  {
    id: 'medium_armor',
    name: i18n.t('proficiencies.medium_armor'),
  },
  {
    id: 'heavy_armor',
    name: i18n.t('proficiencies.heavy_armor'),
  },
  {
    id: 'shields',
    name: i18n.t('proficiencies.shields'),
  },
];

export default armorTypes;
