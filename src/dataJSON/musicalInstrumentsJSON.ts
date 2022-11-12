import i18n from '@/i18n';

import type { IDAndName } from '@/global-types';

const musicalInstruments: IDAndName[] = [
  {
    id: 'bagpipes',
    name: i18n.global.t('musical_instruments.bagpipes'),
  },
  {
    id: 'drum',
    name: i18n.global.t('musical_instruments.drum'),
  },
  {
    id: 'dulcimer',
    name: i18n.global.t('musical_instruments.dulcimer'),
  },
  {
    id: 'flute',
    name: i18n.global.t('musical_instruments.flute'),
  },
  {
    id: 'lute',
    name: i18n.global.t('musical_instruments.lute'),
  },
  {
    id: 'lyre',
    name: i18n.global.t('musical_instruments.lyre'),
  },
  {
    id: 'horn',
    name: i18n.global.t('musical_instruments.horn'),
  },
  {
    id: 'pan_flute',
    name: i18n.global.t('musical_instruments.pan_flute'),
  },
  {
    id: 'shawm',
    name: i18n.global.t('musical_instruments.shawm'),
  },
  {
    id: 'viol',
    name: i18n.global.t('musical_instruments.viol'),
  },
];

export default musicalInstruments;
