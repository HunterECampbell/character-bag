<script lang="ts" setup>
import { computed } from 'vue';
import { useCharacterStore } from '@/stores/character/character.store';
import { useNotesStore } from '@/stores/character/notes/notes.store';

import MyTextarea from '../my-components/MyTextarea.vue';

const characterStore = useCharacterStore();
const notesStore = useNotesStore();

const notesComputed = computed({
  get(): string {
    return notesStore.notes;
  },
  set(value: string): void {
    notesStore.setNotes(value);
  },
});

const saveCharacter = async (): Promise<void> => {
  await characterStore.saveCharacter(characterStore.currentCharacter);
};
const setNotes = (value: string): void => {
  notesComputed.value = value;
};
</script>

<template>
  <section id="notes-area" class="width-100-percent flex-column-center">
    <h1 id="notes-title" class="header my-0">
      {{ $t('character_sheet.notes.title') }}
    </h1>

    <my-textarea
      class="mt-6"
      :name="$t('character_sheet.notes.title')"
      :value="notesComputed"
      @input="setNotes"
      @blur="saveCharacter"
    />
  </section>
</template>

<style lang="scss" scoped></style>
