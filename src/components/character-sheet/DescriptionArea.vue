<script lang="ts" setup>
import { computed } from 'vue';
import { useDescriptionStore } from '@/stores/character/description/description.store';

import MyTextarea from '../my-components/MyTextarea.vue';

const descriptionStore = useDescriptionStore();

const backgroundComputed = computed({
  get(): string {
    return descriptionStore.background;
  },
  set(value: string): void {
    descriptionStore.setBackground(value);
  },
});
const descriptionComputed = computed({
  get(): string {
    return descriptionStore.description;
  },
  set(value: string): void {
    descriptionStore.setDescription(value);
  },
});
const languagesComputed = computed({
  get(): string {
    return descriptionStore.languages;
  },
  set(value: string): void {
    descriptionStore.setLanguages(value);
  },
});

const setBackground = (value: string): void => {
  backgroundComputed.value = value;
};
const setDescription = (value: string): void => {
  descriptionComputed.value = value;
};
const setLanguages = (value: string): void => {
  languagesComputed.value = value;
};
</script>

<template>
  <section id="description-area" class="width-100-percent flex-column-center">
    <h1 id="description-title" class="header my-0">
      {{ $t('character_sheet.description.title') }}
    </h1>

    <my-textarea
      class="mt-6"
      :name="$t('character_sheet.description.languages')"
      :value="languagesComputed"
      @input="setLanguages"
    />

    <my-textarea
      class="mt-6"
      :name="$t('character_sheet.description.description')"
      :value="descriptionComputed"
      @input="setDescription"
    />

    <my-textarea
      class="mt-6"
      :name="$t('character_sheet.description.background')"
      :value="backgroundComputed"
      @input="setBackground"
    />
  </section>
</template>

<style lang="scss" scoped></style>
