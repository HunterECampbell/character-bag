<script lang="ts" setup>
import { computed } from 'vue';
import { useCharacterStore } from '@/stores/character/character.store';
import { useProficienciesStore } from '@/stores/character/proficiencies/proficiencies.store';

import MyTextarea from '../my-components/MyTextarea.vue';

const characterStore = useCharacterStore();
const proficienciesStore = useProficienciesStore();

const proficienciesComputed = computed({
  get(): string {
    return proficienciesStore.proficiencies;
  },
  set(value: string): void {
    proficienciesStore.setProficiencies(value);
  },
});

const saveCharacter = async (): Promise<void> => {
  await characterStore.saveCharacter(characterStore.currentCharacter);
};
const setProficiencies = (value: string): void => {
  proficienciesComputed.value = value;
};
</script>

<template>
  <section id="proficiencies-area" class="width-100-percent flex-column-center">
    <h1 id="proficiencies-title" class="header my-0">
      {{ $t('character_sheet.proficiencies.title') }}
    </h1>

    <my-textarea
      class="mt-6"
      :name="$t('character_sheet.proficiencies.title')"
      :value="proficienciesComputed"
      @input="setProficiencies"
      @blur="saveCharacter"
    />
  </section>
</template>

<style lang="scss" scoped></style>
