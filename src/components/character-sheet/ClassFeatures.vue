<script lang="ts" setup>
import { computed } from 'vue';
import { useClassFeaturesStore } from '@/stores/character/classFeatures/classFeatures.store';

import MyTextarea from '../my-components/MyTextarea.vue';

const classFeaturesStore = useClassFeaturesStore();

const classFeaturesComputed = computed({
  get(): string {
    return classFeaturesStore.classFeatures;
  },
  set(value: string): void {
    classFeaturesStore.setClassFeatures(value);
  },
});

const setClassFeatures = (value: string): void => {
  classFeaturesComputed.value = value;
};
</script>

<template>
  <h1 id="racial-traits-title" class="header my-0">
    {{ $t('character_sheet.class_features.title') }}
  </h1>

  <my-textarea
    class="mt-6"
    :name="$t('character_sheet.class_features.title')"
    :value="classFeaturesComputed"
    @input="setClassFeatures"
  />
</template>

<style lang="scss" scoped></style>
