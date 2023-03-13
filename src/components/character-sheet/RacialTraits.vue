<script lang="ts" setup>
import { computed } from 'vue';
import { useCharacterStore } from '@/stores/character/character.store';
import { useRacialTraitsStore } from '@/stores/character/racialTraits/racialTraits.store';

import MyTextarea from '../my-components/MyTextarea.vue';

const characterStore = useCharacterStore();
const racialTraitsStore = useRacialTraitsStore();

const racialTraitsComputed = computed({
  get(): string {
    return racialTraitsStore.racialTraits;
  },
  set(value: string): void {
    racialTraitsStore.setRacialTraits(value);
  },
});

const saveCharacter = async (): Promise<void> => {
  await characterStore.saveCharacter(characterStore.currentCharacter);
};
const setRacialTraits = (value: string): void => {
  racialTraitsComputed.value = value;
};
</script>

<template>
  <section id="racial-traits-area" class="width-100-percent flex-column-center">
    <h1 id="racial-traits-title" class="header my-0">
      {{ $t('character_sheet.racial_traits.title') }}
    </h1>

    <my-textarea
      class="mt-6"
      :name="$t('character_sheet.racial_traits.title')"
      :value="racialTraitsComputed"
      @input="setRacialTraits"
      @blur="saveCharacter"
    />
  </section>
</template>

<style lang="scss" scoped></style>
