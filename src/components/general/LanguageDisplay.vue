<template>
  <div
    class="language-display"
    :class="{ 'no-button-wrapper card': !hasWrapper, disabled: disabled }"
  >
    <p class="language-label">
      {{ language }}
    </p>

    <p class="sub-label">
      ({{ getLanguageData(language).script }} {{ $t('languages.script') }} |
      {{ getLanguageData(language).type }})
    </p>

    <div class="speakers-area">
      <p class="speakers-label">{{ $t('languages.speakers.label') }}:</p>
      <ul class="language-list">
        <li
          v-for="(value, valueIndex) in getLanguageData(language).speakers"
          :key="valueIndex"
          class="language-item-list"
        >
          {{ value }}
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
export default {
  name: 'LanguageDisplay',
  props: {
    disabled: {
      type: Boolean,
      required: false,
      default: false,
    },
    hasWrapper: {
      type: Boolean,
      required: false,
      default: false,
    },
    language: {
      type: String,
      required: true,
    },
  },
  methods: {
    getLanguageData(language) {
      const langData = {
        [this.$t('languages.abyssal')]: {
          script: this.$t('languages.infernal'),
          type: this.$t('languages.exotic'),
          speakers: [this.$t('languages.speakers.abyssal')],
        },
        [this.$t('languages.celestial')]: {
          script: this.$t('languages.celestial'),
          type: this.$t('languages.exotic'),
          speakers: [this.$t('languages.speakers.celestial')],
        },
        [this.$t('languages.common')]: {
          script: this.$t('languages.common'),
          type: this.$t('languages.standard'),
          speakers: [this.$t('languages.speakers.common')],
        },
        [this.$t('languages.deep_speech')]: {
          script: this.$t('general_labels.no'),
          type: this.$t('languages.exotic'),
          speakers: [
            this.$t('languages.speakers.deep_speech_1'),
            this.$t('languages.speakers.deep_speech_2'),
          ],
        },
        [this.$t('languages.draconic')]: {
          script: this.$t('languages.draconic'),
          type: this.$t('languages.exotic'),
          speakers: [
            this.$t('languages.speakers.draconic_1'),
            this.$t('languages.speakers.draconic_2'),
          ],
        },
        [this.$t('languages.druidic')]: {
          script: this.$t('languages.druidic'),
          type: this.$t('languages.secret'),
          speakers: [this.$t('languages.speakers.druids')],
        },
        [this.$t('languages.dwarvish')]: {
          script: this.$t('languages.dwarvish'),
          type: this.$t('languages.standard'),
          speakers: [this.$t('languages.speakers.dwarvish')],
        },
        [this.$t('languages.elvish')]: {
          script: this.$t('languages.elvish'),
          type: this.$t('languages.standard'),
          speakers: [this.$t('languages.speakers.elvish')],
        },
        [this.$t('languages.giant')]: {
          script: this.$t('languages.dwarvish'),
          type: this.$t('languages.standard'),
          speakers: [this.$t('languages.speakers.giant_1'), this.$t('languages.speakers.giant_2')],
        },
        [this.$t('languages.gnomish')]: {
          script: this.$t('languages.dwarvish'),
          type: this.$t('languages.standard'),
          speakers: [this.$t('languages.speakers.gnomish')],
        },
        [this.$t('languages.goblin')]: {
          script: this.$t('languages.dwarvish'),
          type: this.$t('languages.standard'),
          speakers: [this.$t('languages.speakers.goblin')],
        },
        [this.$t('languages.halfling')]: {
          script: this.$t('languages.common'),
          type: this.$t('languages.standard'),
          speakers: [this.$t('languages.speakers.halfling')],
        },
        [this.$t('languages.infernal')]: {
          script: this.$t('languages.infernal'),
          type: this.$t('languages.exotic'),
          speakers: [this.$t('languages.speakers.infernal')],
        },
        [this.$t('languages.orc')]: {
          script: this.$t('languages.dwarvish'),
          type: this.$t('languages.standard'),
          speakers: [this.$t('languages.speakers.orc')],
        },
        [this.$t('languages.primordial')]: {
          script: this.$t('languages.dwarvish'),
          type: this.$t('languages.exotic'),
          speakers: [this.$t('languages.speakers.primordial')],
        },
        [this.$t('languages.sylvan')]: {
          script: this.$t('languages.elvish'),
          type: this.$t('languages.exotic'),
          speakers: [this.$t('languages.speakers.sylvan')],
        },
        [this.$t('languages.thieves_cant')]: {
          script: this.$t('classes.rogue'),
          type: this.$t('languages.secret'),
          speakers: [this.$t('languages.speakers.rogues')],
        },
        [this.$t('languages.undercommon')]: {
          script: this.$t('languages.elvish'),
          type: this.$t('languages.exotic'),
          speakers: [this.$t('languages.speakers.undercommon')],
        },
      };
      return langData[language] || { script: '', type: '', speakers: '' };
    },
  },
};
</script>

<style lang="scss" scoped>
.language-display {
  height: 175px !important;
  width: 175px !important;

  .language-label {
    text-align: center;
    font-size: 24px;
    margin: 0;
  }

  .sub-label {
    text-align: center;
    font-size: 14px;
    margin: 0;
  }

  .speakers-area {
    flex-grow: 1;
    width: 100%;

    .speakers-label {
      text-align: left;
      font-size: 18px;
      margin-bottom: 0;
    }

    .language-list {
      margin-top: 4px;
      padding-left: 16px;
      text-align: left;
    }
    .language-item-list {
      font-size: 18px;
      font-weight: normal;
    }
  }
}
.disabled {
  .language-list {
    color: $global-white;
  }
}
.no-button-wrapper {
  background: var(--primary-color) !important;
}
</style>
