import i18n from '@/i18n';

import type { IDAndName } from '@/global-types';

const damageTypes: IDAndName[] = [
  {
    id: 'bludgeoning',
    name: i18n.global.t('damage_types.bludgeoning'),
  },
  {
    id: 'piercing',
    name: i18n.global.t('damage_types.piercing'),
  },
  {
    id: 'slashing',
    name: i18n.global.t('damage_types.slashing'),
  },
  {
    id: 'acid',
    name: i18n.global.t('damage_types.acid'),
  },
  {
    id: 'cold',
    name: i18n.global.t('damage_types.cold'),
  },
  {
    id: 'fire',
    name: i18n.global.t('damage_types.fire'),
  },
  {
    id: 'force',
    name: i18n.global.t('damage_types.force'),
  },
  {
    id: 'lightning',
    name: i18n.global.t('damage_types.lightning'),
  },
  {
    id: 'magic',
    name: i18n.global.t('damage_types.magic'),
  },
  {
    id: 'necrotic',
    name: i18n.global.t('damage_types.necrotic'),
  },
  {
    id: 'poison',
    name: i18n.global.t('damage_types.poison'),
  },
  {
    id: 'psychic',
    name: i18n.global.t('damage_types.psychic'),
  },
  {
    id: 'radiant',
    name: i18n.global.t('damage_types.radiant'),
  },
  {
    id: 'thunder',
    name: i18n.global.t('damage_types.thunder'),
  },
];

export default damageTypes;
