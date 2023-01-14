import i18n from '@/i18n';

import type { Language } from '@/global-types';

const languages: Language[] = [
  {
    id: 'abyssal',
    name: i18n.global.t('languages.abyssal'),
    script: i18n.global.t('languages.infernal'),
    type: i18n.global.t('languages.exotic'),
    speakers: [i18n.global.t('languages.speakers.abyssal')],
  },
  {
    id: 'celestial',
    name: i18n.global.t('languages.celestial'),
    script: i18n.global.t('languages.celestial'),
    type: i18n.global.t('languages.exotic'),
    speakers: [i18n.global.t('languages.speakers.celestial')],
  },
  {
    id: 'common',
    name: i18n.global.t('languages.common'),
    script: i18n.global.t('languages.common'),
    type: i18n.global.t('languages.standard'),
    speakers: [i18n.global.t('languages.speakers.common')],
  },
  {
    id: 'deep_speech',
    name: i18n.global.t('languages.deep_speech'),
    script: i18n.global.t('general_labels.no'),
    type: i18n.global.t('languages.exotic'),
    speakers: [
      i18n.global.t('languages.speakers.deep_speech_1'),
      i18n.global.t('languages.speakers.deep_speech_2'),
    ],
  },
  {
    id: 'draconic',
    name: i18n.global.t('languages.draconic'),
    script: i18n.global.t('languages.draconic'),
    type: i18n.global.t('languages.exotic'),
    speakers: [
      i18n.global.t('languages.speakers.draconic_1'),
      i18n.global.t('languages.speakers.draconic_2'),
    ],
  },
  {
    id: 'druidic',
    name: i18n.global.t('languages.druidic'),
    script: i18n.global.t('languages.druidic'),
    type: i18n.global.t('languages.secret'),
    speakers: [i18n.global.t('languages.speakers.druids')],
  },
  {
    id: 'dwarvish',
    name: i18n.global.t('languages.dwarvish'),
    script: i18n.global.t('languages.dwarvish'),
    type: i18n.global.t('languages.standard'),
    speakers: [i18n.global.t('languages.speakers.dwarvish')],
  },
  {
    id: 'elvish',
    name: i18n.global.t('languages.elvish'),
    script: i18n.global.t('languages.elvish'),
    type: i18n.global.t('languages.standard'),
    speakers: [i18n.global.t('languages.speakers.elvish')],
  },
  {
    id: 'giant',
    name: i18n.global.t('languages.giant'),
    script: i18n.global.t('languages.dwarvish'),
    type: i18n.global.t('languages.standard'),
    speakers: [
      i18n.global.t('languages.speakers.giant_1'),
      i18n.global.t('languages.speakers.giant_2'),
    ],
  },
  {
    id: 'gnomish',
    name: i18n.global.t('languages.gnomish'),
    script: i18n.global.t('languages.dwarvish'),
    type: i18n.global.t('languages.standard'),
    speakers: [i18n.global.t('languages.speakers.gnomish')],
  },
  {
    id: 'goblin',
    name: i18n.global.t('languages.goblin'),
    script: i18n.global.t('languages.dwarvish'),
    type: i18n.global.t('languages.standard'),
    speakers: [i18n.global.t('languages.speakers.goblin')],
  },
  {
    id: 'halfling',
    name: i18n.global.t('languages.halfling'),
    script: i18n.global.t('languages.common'),
    type: i18n.global.t('languages.standard'),
    speakers: [i18n.global.t('languages.speakers.halfling')],
  },
  {
    id: 'infernal',
    name: i18n.global.t('languages.infernal'),
    script: i18n.global.t('languages.infernal'),
    type: i18n.global.t('languages.exotic'),
    speakers: [i18n.global.t('languages.speakers.infernal')],
  },
  {
    id: 'orc',
    name: i18n.global.t('languages.orc'),
    script: i18n.global.t('languages.dwarvish'),
    type: i18n.global.t('languages.standard'),
    speakers: [i18n.global.t('languages.speakers.orc')],
  },
  {
    id: 'primordial',
    name: i18n.global.t('languages.primordial'),
    script: i18n.global.t('languages.dwarvish'),
    type: i18n.global.t('languages.exotic'),
    speakers: [i18n.global.t('languages.speakers.primordial')],
  },
  {
    id: 'sylvan',
    name: i18n.global.t('languages.sylvan'),
    script: i18n.global.t('languages.elvish'),
    type: i18n.global.t('languages.exotic'),
    speakers: [i18n.global.t('languages.speakers.sylvan')],
  },
  {
    id: 'thieves_cant',
    name: i18n.global.t('languages.thieves_cant'),
    script: i18n.global.t('classes.rogue'),
    type: i18n.global.t('languages.secret'),
    speakers: [i18n.global.t('languages.speakers.rogues')],
  },
  {
    id: 'undercommon',
    name: i18n.global.t('languages.undercommon'),
    script: i18n.global.t('languages.elvish'),
    type: i18n.global.t('languages.exotic'),
    speakers: [i18n.global.t('languages.speakers.undercommon')],
  },
];

export default languages;
