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
import languagesJSON from '@/dataJSON/languagesJSON.js';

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
      return languagesJSON.filter(
        (lang) =>
          lang.id === language.split("' ").join('_').toLowerCase() ||
          lang.id === language.split(' ').join('_').toLowerCase(),
      )[0];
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
