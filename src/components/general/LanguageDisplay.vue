<template>
  <div class="language-display">
    <p class="language-label">
      {{ language }}
    </p>

    <p class="sub-label">({{ script }} {{ $t('languages.script') }} | {{ type }})</p>

    <div class="speakers-area">
      <ul class="language-list">
        <li v-for="(value, valueIndex) in speakers" :key="valueIndex" class="language-item-list">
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
    language: {
      type: String,
      required: true,
    },
    script: {
      type: String,
      required: true,
    },
    speakers: {
      type: Array,
      required: true,
    },
    type: {
      type: String,
      required: true,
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
  }

  .language-list {
    padding-left: 16px;
    text-align: left;
  }
  .language-item-list {
    font-size: 18px;
    font-weight: normal;
  }
}
</style>
