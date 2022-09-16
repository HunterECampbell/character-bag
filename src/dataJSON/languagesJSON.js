import i18n from '@/i18n';

i18n.silentTranslationWarn = true;

const languages = [
  {
    id: 'abyssal',
    name: i18n.t('languages.abyssal'),
    script: i18n.t('languages.infernal'),
    type: i18n.t('languages.exotic'),
    speakers: [i18n.t('languages.speakers.abyssal')],
  },
  {
    id: 'celestial',
    name: i18n.t('languages.celestial'),
    script: i18n.t('languages.celestial'),
    type: i18n.t('languages.exotic'),
    speakers: [i18n.t('languages.speakers.celestial')],
  },
  {
    id: 'common',
    name: i18n.t('languages.common'),
    script: i18n.t('languages.common'),
    type: i18n.t('languages.standard'),
    speakers: [i18n.t('languages.speakers.common')],
  },
  {
    id: 'deep_speech',
    name: i18n.t('languages.deep_speech'),
    script: i18n.t('general_labels.no'),
    type: i18n.t('languages.exotic'),
    speakers: [
      i18n.t('languages.speakers.deep_speech_1'),
      i18n.t('languages.speakers.deep_speech_2'),
    ],
  },
  {
    id: 'draconic',
    name: i18n.t('languages.draconic'),
    script: i18n.t('languages.draconic'),
    type: i18n.t('languages.exotic'),
    speakers: [i18n.t('languages.speakers.draconic_1'), i18n.t('languages.speakers.draconic_2')],
  },
  {
    id: 'druidic',
    name: i18n.t('languages.druidic'),
    script: i18n.t('languages.druidic'),
    type: i18n.t('languages.secret'),
    speakers: [i18n.t('languages.speakers.druids')],
  },
  {
    id: 'dwarvish',
    name: i18n.t('languages.dwarvish'),
    script: i18n.t('languages.dwarvish'),
    type: i18n.t('languages.standard'),
    speakers: [i18n.t('languages.speakers.dwarvish')],
  },
  {
    id: 'elvish',
    name: i18n.t('languages.elvish'),
    script: i18n.t('languages.elvish'),
    type: i18n.t('languages.standard'),
    speakers: [i18n.t('languages.speakers.elvish')],
  },
  {
    id: 'giant',
    name: i18n.t('languages.giant'),
    script: i18n.t('languages.dwarvish'),
    type: i18n.t('languages.standard'),
    speakers: [i18n.t('languages.speakers.giant_1'), i18n.t('languages.speakers.giant_2')],
  },
  {
    id: 'gnomish',
    name: i18n.t('languages.gnomish'),
    script: i18n.t('languages.dwarvish'),
    type: i18n.t('languages.standard'),
    speakers: [i18n.t('languages.speakers.gnomish')],
  },
  {
    id: 'goblin',
    name: i18n.t('languages.goblin'),
    script: i18n.t('languages.dwarvish'),
    type: i18n.t('languages.standard'),
    speakers: [i18n.t('languages.speakers.goblin')],
  },
  {
    id: 'halfling',
    name: i18n.t('languages.halfling'),
    script: i18n.t('languages.common'),
    type: i18n.t('languages.standard'),
    speakers: [i18n.t('languages.speakers.halfling')],
  },
  {
    id: 'infernal',
    name: i18n.t('languages.infernal'),
    script: i18n.t('languages.infernal'),
    type: i18n.t('languages.exotic'),
    speakers: [i18n.t('languages.speakers.infernal')],
  },
  {
    id: 'orc',
    name: i18n.t('languages.orc'),
    script: i18n.t('languages.dwarvish'),
    type: i18n.t('languages.standard'),
    speakers: [i18n.t('languages.speakers.orc')],
  },
  {
    id: 'primordial',
    name: i18n.t('languages.primordial'),
    script: i18n.t('languages.dwarvish'),
    type: i18n.t('languages.exotic'),
    speakers: [i18n.t('languages.speakers.primordial')],
  },
  {
    id: 'sylvan',
    name: i18n.t('languages.sylvan'),
    script: i18n.t('languages.elvish'),
    type: i18n.t('languages.exotic'),
    speakers: [i18n.t('languages.speakers.sylvan')],
  },
  {
    id: 'thieves_cant',
    name: i18n.t('languages.thieves_cant'),
    script: i18n.t('classes.rogue'),
    type: i18n.t('languages.secret'),
    speakers: [i18n.t('languages.speakers.rogues')],
  },
  {
    id: 'undercommon',
    name: i18n.t('languages.undercommon'),
    script: i18n.t('languages.elvish'),
    type: i18n.t('languages.exotic'),
    speakers: [i18n.t('languages.speakers.undercommon')],
  },
];

export default languages;
