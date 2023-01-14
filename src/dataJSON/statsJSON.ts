import i18n from '@/i18n';

import type { IDAndName } from '@/global-types';

const stats: IDAndName[] = [
  {
    id: 'charisma',
    name: i18n.global.t('stats.charisma'),
  },
  {
    id: 'constitution',
    name: i18n.global.t('stats.constitution'),
  },
  {
    id: 'dexterity',
    name: i18n.global.t('stats.dexterity'),
  },
  {
    id: 'intelligence',
    name: i18n.global.t('stats.intelligence'),
  },
  {
    id: 'strength',
    name: i18n.global.t('stats.strength'),
  },
  {
    id: 'wisdom',
    name: i18n.global.t('stats.wisdom'),
  },
];

export default stats;
