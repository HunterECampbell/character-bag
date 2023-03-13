<script lang="ts" setup>
import { computed } from 'vue';
import { useCharacterStore } from '@/stores/character/character.store';
import { useClassFeaturesStore } from '@/stores/character/classFeatures/classFeatures.store';

import MyTextarea from '../my-components/MyTextarea.vue';

const characterStore = useCharacterStore();
const classFeaturesStore = useClassFeaturesStore();

const classFeaturesComputed = computed({
  get(): string {
    return classFeaturesStore.classFeatures;
  },
  set(value: string): void {
    classFeaturesStore.setClassFeatures(value);
  },
});

const saveCharacter = async (): Promise<void> => {
  await characterStore.saveCharacter(characterStore.currentCharacter);
};
const setClassFeatures = (value: string): void => {
  classFeaturesComputed.value = value;
};
</script>

<template>
  <section id="class-features-area" class="width-100-percent flex-column-center">
    <h1 id="racial-traits-title" class="header my-0">
      {{ $t('character_sheet.class_features.title') }}
    </h1>

    <my-textarea
      class="mt-6"
      :name="$t('character_sheet.class_features.title')"
      :value="classFeaturesComputed"
      @input="setClassFeatures"
      @blur="saveCharacter"
    />
  </section>
</template>

<style lang="scss" scoped></style>
