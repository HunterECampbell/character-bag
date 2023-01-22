<script lang="ts" setup>
import { computed } from 'vue';
import { useCharacterStore } from '@/stores/character/character.store';

import MyInput from '../my-components/MyInput.vue';

const characterStore = useCharacterStore();

const characterClass = computed({
  get(): string {
    return characterStore.currentCharacter.characterClass;
  },
  set(value: string): void {
    const currentCharacter = characterStore.currentCharacter;
    currentCharacter.characterClass = value;
  },
});
const characterName = computed({
  get(): string {
    return characterStore.currentCharacter.name;
  },
  set(value: string): void {
    const currentCharacter = characterStore.currentCharacter;
    currentCharacter.name = value;
  },
});
const characterRace = computed({
  get(): string {
    return characterStore.currentCharacter.race;
  },
  set(value: string): void {
    const currentCharacter = characterStore.currentCharacter;
    currentCharacter.race = value;
  },
});
</script>

<template>
  <section id="name-and-xp-area" class="width-100-percent flex-column-center">
    {{ characterStore.currentCharacter }}
    <my-input v-model="characterName" type="text" :name="$t('character_sheet.name')" large />

    <div id="race-and-class-area" class="mt-4 flex">
      <my-input
        v-model="characterRace"
        class="pr-2"
        type="text"
        :name="$t('character_sheet.race')"
      />
      <my-input
        v-model="characterClass"
        class="pl-2"
        type="text"
        :name="$t('character_sheet.class')"
      />
    </div>
  </section>
</template>

<style lang="scss" scoped></style>
