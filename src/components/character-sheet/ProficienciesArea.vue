<script lang="ts" setup>
import { computed } from 'vue';
import { useProficienciesStore } from '@/stores/character/proficiencies/proficiencies.store';

import MyTextarea from '../my-components/MyTextarea.vue';

const proficienciesStore = useProficienciesStore();

const proficienciesComputed = computed({
  get(): string {
    return proficienciesStore.proficiencies;
  },
  set(value: string): void {
    proficienciesStore.setProficiencies(value);
  },
});

const setProficiencies = (value: string): void => {
  proficienciesComputed.value = value;
};
</script>

<template>
  <h1 id="proficiencies-title" class="header my-0">
    {{ $t('character_sheet.proficiencies.title') }}
  </h1>

  <my-textarea
    class="mt-6"
    :name="$t('character_sheet.proficiencies.title')"
    :value="proficienciesComputed"
    @input="setProficiencies"
  />
</template>

<style lang="scss" scoped></style>
