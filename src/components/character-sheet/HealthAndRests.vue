<script lang="ts" setup>
import { computed, ref } from 'vue';
import { useCharacterStore } from '@/stores/character/character.store';
import { cleanNumberInput } from '@/utils';

import CharacterSheetHealIcon from '@/assets/svg-components/character-sheet-heal-icon.vue';
import CharacterSheetLongRestIcon from '@/assets/svg-components/character-sheet-long-rest-icon.vue';
import CharacterSheetShortRestIcon from '@/assets/svg-components/character-sheet-short-rest-icon.vue';
import CharacterSheetTakeDamageIcon from '@/assets/svg-components/character-sheet-take-damage-icon.vue';
import MyButtonIconWithLabel from '../my-components/MyButtonIconWithLabel.vue';
import MyInput from '../my-components/MyInput.vue';
import MyProgressCircular from '../my-components/MyProgressCircular.vue';

const characterStore = useCharacterStore();

const showHealModal = ref(false);
const showLongRestModal = ref(false);
const showShortRestModal = ref(false);
const showTakeDamageModal = ref(false);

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

const setCurrentHP = (value: string): void => {
  characterCurrentHP.value = cleanNumberInput(parseInt(value)).toString();
};
const toggleHealModal = (): void => {
  showHealModal.value = !showHealModal.value;
};
const toggleLongRestModal = (): void => {
  showLongRestModal.value = !showLongRestModal.value;
};
const toggleShortRestModal = (): void => {
  showShortRestModal.value = !showShortRestModal.value;
};
const toggleTakeDamageModal = (): void => {
  showTakeDamageModal.value = !showTakeDamageModal.value;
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

    <div id="rest-and-health-buttons-area" class="mt-8 flex-center-row">
      <my-button-icon-with-label
        id="long-rest-button"
        class="modal-button"
        :label="$t('character_sheet.health_and_rests.buttons.long_rest')"
        @click="toggleLongRestModal"
      >
        <CharacterSheetLongRestIcon />
      </my-button-icon-with-label>

      <my-button-icon-with-label
        id="short-rest-button"
        class="modal-button"
        :label="$t('character_sheet.health_and_rests.buttons.short_rest')"
        @click="toggleShortRestModal"
      >
        <CharacterSheetShortRestIcon />
      </my-button-icon-with-label>

      <my-button-icon-with-label
        id="heal-button"
        class="modal-button"
        :label="$t('character_sheet.health_and_rests.buttons.heal')"
        @click="toggleHealModal"
      >
        <CharacterSheetHealIcon />
      </my-button-icon-with-label>

      <my-button-icon-with-label
        id="take-damage-button"
        class="modal-button"
        :label="$t('character_sheet.health_and_rests.buttons.take_damage')"
        @click="toggleTakeDamageModal"
      >
        <CharacterSheetTakeDamageIcon />
      </my-button-icon-with-label>
    </div>
  </section>
</template>

<style lang="scss" scoped>
#health-and-rests-area {
  #health-title {
    font-size: 32px;
  }

  .modal-button {
    margin-left: 16px;
    margin-right: 16px;
  }
}
</style>
