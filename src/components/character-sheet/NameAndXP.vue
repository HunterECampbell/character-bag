<script lang="ts" setup>
import { computed } from 'vue';
import { useCharacterStore } from '@/stores/character/character.store';
import type { Level } from '@/types';

import MyInput from '../my-components/MyInput.vue';
import MyProgressCircular from '../my-components/MyProgressCircular.vue';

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
const characterLevel = computed({
  get(): Level {
    return characterStore.currentCharacter.level;
  },
  set(value: Level): void {
    characterStore.currentCharacter.level = value;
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
    <my-input
      id="character-name-input"
      v-model="characterName"
      type="text"
      :name="$t('character_sheet.name')"
      large
    />

    <div id="race-and-class-area" class="mt-4 flex">
      <my-input
        id="character-race-input"
        v-model="characterRace"
        class="pr-2"
        type="text"
        :name="$t('character_sheet.race')"
      />
      <my-input
        id="character-class-input"
        v-model="characterClass"
        class="pl-2"
        type="text"
        :name="$t('character_sheet.class')"
      />
    </div>

    <div id="xp-area" class="mt-8 flex">
      <MyProgressCircular
        :label="$t('character_sheet.level')"
        :progress="50"
        :display-value="characterLevel"
      />
    </div>
  </section>
</template>

<style lang="scss" scoped></style>
