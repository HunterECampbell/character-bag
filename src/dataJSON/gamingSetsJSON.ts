import i18n from '@/i18n';

import type { IDAndName } from '@/global-types';

const gamingSets: IDAndName[] = [
  {
    id: 'dice_set',
    name: i18n.global.t('gaming_sets.dice_set'),
  },
  {
    id: 'dice_set',
    name: i18n.global.t('gaming_sets.playing_card_set'),
  },
];

export default gamingSets;
