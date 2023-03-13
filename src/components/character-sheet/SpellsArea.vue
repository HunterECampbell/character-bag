<script lang="ts" setup>
import { computed } from 'vue';
import { useCharacterStore } from '@/stores/character/character.store';
import { useSpellsStore } from '@/stores/character/spells/spells.store';

import MyTextarea from '../my-components/MyTextarea.vue';

const characterStore = useCharacterStore();
const spellsStore = useSpellsStore();

const spellsComputed = computed({
  get(): string {
    return spellsStore.spells;
  },
  set(value: string): void {
    spellsStore.setSpells(value);
  },
});

const saveCharacter = async (): Promise<void> => {
  await characterStore.saveCharacter(characterStore.currentCharacter);
};
const setSpells = (value: string): void => {
  spellsComputed.value = value;
};
</script>

<template>
  <section id="spells-area" class="width-100-percent flex-column-center">
    <h1 id="spells-title" class="header my-0">
      {{ $t('character_sheet.spells.title') }}
    </h1>

    <my-textarea
      class="mt-6"
      :name="$t('character_sheet.spells.title')"
      :value="spellsComputed"
      @input="setSpells"
      @blur="saveCharacter"
    />
  </section>
</template>

<style lang="scss" scoped></style>
