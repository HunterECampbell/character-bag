import i18n from '@/i18n';

const favoredEnemies = [
  {
    id: 'aberrations',
    name: i18n.global.t('enemy_types.aberrations'),
    languages: [i18n.global.t('languages.deep_speech'), i18n.global.t('languages.undercommon')],
  },
  {
    id: 'beasts',
    name: i18n.global.t('enemy_types.beasts'),
    languages: [],
  },
  {
    id: 'celestials',
    name: i18n.global.t('enemy_types.celestials'),
    languages: [i18n.global.t('languages.celestial')],
  },
  {
    id: 'constructs',
    name: i18n.global.t('enemy_types.constructs'),
    languages: [],
  },
  {
    id: 'dragons',
    name: i18n.global.t('enemy_types.dragons'),
    languages: [i18n.global.t('languages.draconic')],
  },
  {
    id: 'elementals',
    name: i18n.global.t('enemy_types.elementals'),
    languages: [i18n.global.t('languages.primordial')],
  },
  {
    id: 'fey',
    name: i18n.global.t('enemy_types.fey'),
    languages: [i18n.global.t('languages.sylvan')],
  },
  {
    id: 'fiends',
    name: i18n.global.t('enemy_types.fiends'),
    languages: [i18n.global.t('languages.abyssal'), i18n.global.t('languages.infernal')],
  },
  {
    id: 'giants',
    name: i18n.global.t('enemy_types.giants'),
    languages: [i18n.global.t('languages.giant')],
  },
  {
    id: 'monstrosities',
    name: i18n.global.t('enemy_types.monstrosities'),
    languages: [
      i18n.global.t('languages.primordial'),
      i18n.global.t('languages.sylvan'),
      i18n.global.t('languages.undercommon'),
    ],
  },
  {
    id: 'oozes',
    name: i18n.global.t('enemy_types.oozes'),
    languages: [],
  },
  {
    id: 'plants',
    name: i18n.global.t('enemy_types.plants'),
    languages: [],
  },
  {
    id: 'undead',
    name: i18n.global.t('enemy_types.undead'),
    languages: [],
  },
];

export default favoredEnemies;
