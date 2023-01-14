<script lang="ts" setup>
import { useCharactersStore } from '@/stores/characters';

import CharacterBagHeader from '@/components/characterBag/CharacterBagHeader.vue';
import CharacterBagEmpty from '@/components/characterBag/CharacterBagEmpty.vue';
import CharacterBagTiles from '@/components/characterBag/CharacterBagTiles.vue';

const charactersStore = useCharactersStore();
</script>

<template>
  <div id="character-bag-page" class="d-flex flex-column flex-grow-1">
    <CharacterBagHeader />

    <CharacterBagEmpty v-if="charactersStore.charactersGetter.length === 0" />
    <CharacterBagTiles v-else />
  </div>
</template>

<style lang="scss" scoped></style>
