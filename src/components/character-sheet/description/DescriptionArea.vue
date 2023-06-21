<script lang="ts" setup>
import { computed } from 'vue';
import { useCharacterStore } from '@/stores/character/character.store';
import { useDescriptionStore } from '@/stores/character/description/description.store';

import AlignmentArea from './AlignmentArea.vue';
import MyTextarea from '../../my-components/MyTextarea.vue';

const characterStore = useCharacterStore();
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

const saveCharacter = async (): Promise<void> => {
  await characterStore.saveCharacter(characterStore.currentCharacter);
};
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

    <AlignmentArea />

    <my-textarea
      class="mt-6"
      :name="$t('character_sheet.description.languages')"
      :value="languagesComputed"
      @input="setLanguages"
      @blur="saveCharacter"
    />

    <my-textarea
      class="mt-6"
      :name="$t('character_sheet.description.description')"
      :value="descriptionComputed"
      @input="setDescription"
      @blur="saveCharacter"
    />

    <my-textarea
      class="mt-6"
      :name="$t('character_sheet.description.background')"
      :value="backgroundComputed"
      @input="setBackground"
      @blur="saveCharacter"
    />
  </section>
</template>

<style lang="scss" scoped></style>
