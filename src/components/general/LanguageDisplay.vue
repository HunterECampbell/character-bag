<script lang="ts" setup>
import languagesJSON from '@/dataJSON/languagesJSON.js';

export interface Props {
  disabled?: boolean;
  isButton?: boolean;
  languageID: string;
}
const componentProps = withDefaults(defineProps<Props>(), {
  disabled: false,
  isButton: false,
});

const size = '200px';

const getLanguageData = () => {
  return languagesJSON.filter((lang) => lang.id === componentProps.languageID)[0];
};
</script>

<template>
  <v-card
    v-if="!componentProps.isButton"
    color="primary"
    class="language-item language-item-card pa-3 elevation-4 rounded-lg text-uppercase d-flex justify-center align-center flex-column"
    :height="size"
    :width="size"
  >
    <p class="language-label ma-0 text-center">
      {{ getLanguageData().name }}
    </p>

    <p class="sub-label ma-0 text-center text-capitalize">
      ({{ getLanguageData().script }} {{ $t('languages.script') }} | {{ getLanguageData().type }})
    </p>

    <div class="speakers-area flex-grow-1">
      <p class="speakers-label mb-0 mt-2 text-left">{{ $t('languages.speakers.label') }}:</p>
      <ul class="language-list pl-4 text-left">
        <li
          v-for="(value, valueIndex) in getLanguageData().speakers"
          :key="valueIndex"
          class="language-item-list"
        >
          {{ value }}
        </li>
      </ul>
    </div>
  </v-card>

  <v-btn
    v-else
    color="primary"
    class="language-item pa-3 elevation-4 rounded-lg text-uppercase d-flex justify-center align-center flex-column"
    :elevation="disabled ? 0 : 4"
    :disabled="disabled"
    :height="size"
    :width="size"
  >
    <p class="language-label ma-0 text-center">
      {{ getLanguageData().name }}
    </p>

    <p class="sub-label ma-0 text-center text-capitalize">
      ({{ getLanguageData().script }} {{ $t('languages.script') }} | {{ getLanguageData().type }})
    </p>

    <div class="speakers-area flex-grow-1">
      <p class="speakers-label mb-0 mt-3 text-left">{{ $t('languages.speakers.label') }}:</p>
      <ul class="language-list pl-4 text-left">
        <li
          v-for="(value, valueIndex) in getLanguageData().speakers"
          :key="valueIndex"
          class="language-item-list"
        >
          {{ value }}
        </li>
      </ul>
    </div>
  </v-btn>
</template>

<style lang="scss" scoped>
.language-item * {
  color: var(--primary-text-color);
  font-weight: bold;
  white-space: normal;
}
.language-item-card {
  letter-spacing: 1px;
  line-height: 1.2;
}

.language-label {
  font-size: 18px;
}

.sub-label {
  font-size: 14px;
}

.speakers-area {
  width: 100%;

  .speakers-label {
    font-size: 14px;
  }

  .language-item-list {
    font-size: 16px;
  }
}

::v-deep(.v-btn__content) {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100%;
}
</style>
