<script lang="ts" setup>
import { computed } from 'vue';
import { useCharacterStore } from '@/stores/character/character.store';
import { cleanNumberInput } from '@/utils';

import MyInput from '../my-components/MyInput.vue';
import MyProgressCircular from '../my-components/MyProgressCircular.vue';

const characterStore = useCharacterStore();

const characterCurrentHP = computed({
  get(): string {
    return characterStore.currentCharacter.currentHP.toString();
  },
  set(value: string): void {
    let cleanedValue = parseInt(value);
    if (cleanedValue > parseInt(totalMaxHP.value)) cleanedValue = parseInt(totalMaxHP.value);
    characterStore.currentCharacter.currentHP = cleanedValue;
  },
});
const characterMaxHP = computed({
  get(): string {
    return characterStore.currentCharacter.maxHP.toString();
  },
  set(value: string): void {
    characterStore.currentCharacter.maxHP = parseInt(value);
  },
});
const characterTemporaryHP = computed({
  get(): string {
    return characterStore.currentCharacter.temporaryHP.toString();
  },
  set(value: string): void {
    characterStore.currentCharacter.temporaryHP = parseInt(value);
    if (parseInt(characterCurrentHP.value) > parseInt(totalMaxHP.value))
      characterCurrentHP.value = totalMaxHP.value;
  },
});
const HPPercent = computed((): number =>
  parseInt(characterCurrentHP.value) > 0
    ? parseInt(characterCurrentHP.value) /
      (parseInt(characterMaxHP.value) + parseInt(characterTemporaryHP.value))
    : 0,
);
const totalMaxHP = computed((): string =>
  (parseInt(characterMaxHP.value) + parseInt(characterTemporaryHP.value)).toString(),
);

const setCurrentHP = (value: string) => {
  characterCurrentHP.value = cleanNumberInput(parseInt(value)).toString();
};
</script>

<template>
  <section id="health-and-rests-area" class="width-100-percent flex-column-center">
    {{ characterStore.currentCharacter }}
    <h1 id="health-title" class="my-0">{{ $t('character_sheet.health_and_rests.title') }}</h1>

    <div id="max-and-temporary-hp-area" class="mt-6 flex">
      <my-input
        id="character-max-hp-input"
        v-model="characterMaxHP"
        class="pr-2"
        type="number"
        min="0"
        :name="$t('character_sheet.health_and_rests.max_hp')"
      />
      <my-input
        id="character-temporary-hp-input"
        v-model="characterTemporaryHP"
        class="pl-2"
        type="number"
        :min="(-parseInt(characterMaxHP)).toString()"
        :name="$t('character_sheet.health_and_rests.temporary_hp')"
      />
    </div>

    <my-progress-circular
      id="character-current-hp-progress"
      class="mt-6"
      :label="$t('character_sheet.health_and_rests.current_hp')"
      :display-value="characterCurrentHP"
      :progress="HPPercent"
      use-input
      input-type="number"
      :max="totalMaxHP"
      min="0"
      @input-update="setCurrentHP"
    />
  </section>
</template>

<style lang="scss" scoped>
#health-and-rests-area {
  #health-title {
    font-size: 32px;
  }
}
</style>
