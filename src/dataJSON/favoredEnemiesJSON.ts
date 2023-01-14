import i18n from '@/i18n';

import type { FavoredEnemy } from '@/global-types';

const favoredEnemies: FavoredEnemy[] = [
  {
    id: 'aberrations',
    name: i18n.global.t('enemy_types.aberrations'),
    languageIDs: ['deep_speech', 'undercommon'],
  },
  {
    id: 'beasts',
    name: i18n.global.t('enemy_types.beasts'),
    languageIDs: [],
  },
  {
    id: 'celestials',
    name: i18n.global.t('enemy_types.celestials'),
    languageIDs: ['celestial'],
  },
  {
    id: 'constructs',
    name: i18n.global.t('enemy_types.constructs'),
    languageIDs: [],
  },
  {
    id: 'dragons',
    name: i18n.global.t('enemy_types.dragons'),
    languageIDs: ['draconic'],
  },
  {
    id: 'elementals',
    name: i18n.global.t('enemy_types.elementals'),
    languageIDs: ['primordial'],
  },
  {
    id: 'fey',
    name: i18n.global.t('enemy_types.fey'),
    languageIDs: ['sylvan'],
  },
  {
    id: 'fiends',
    name: i18n.global.t('enemy_types.fiends'),
    languageIDs: ['abyssal', 'infernal'],
  },
  {
    id: 'giants',
    name: i18n.global.t('enemy_types.giants'),
    languageIDs: ['giant'],
  },
  {
    id: 'monstrosities',
    name: i18n.global.t('enemy_types.monstrosities'),
    languageIDs: ['primordial', 'sylvan', 'undercommon'],
  },
  {
    id: 'oozes',
    name: i18n.global.t('enemy_types.oozes'),
    languageIDs: [],
  },
  {
    id: 'plants',
    name: i18n.global.t('enemy_types.plants'),
    languageIDs: [],
  },
  {
    id: 'undead',
    name: i18n.global.t('enemy_types.undead'),
    languageIDs: [],
  },
];

export default favoredEnemies;
