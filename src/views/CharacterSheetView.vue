<script lang="ts" setup>
import { onUnmounted } from 'vue';
import { emptyCharacterMock } from '@/mocks/allCharacters';
import { useCharacterStore } from '@/stores/character/character.store';

import MyCard from '@/components/my-components/MyCard.vue';

import NameAndXP from '@/components/character-sheet/NameAndXP.vue';

const characterStore = useCharacterStore();

onUnmounted(() => {
  characterStore.setCurrentCharacterData(emptyCharacterMock);
});
</script>

<template>
  <my-card id="character-sheet-view" class="pa-4 overflow flex" height="90%" width="80%">
    <NameAndXP />
  </my-card>
</template>
