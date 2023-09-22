<script lang="ts" setup>
import { computed, onMounted, ref } from 'vue';
import { useCharacterStore } from '@/stores/character/character.store';
import { useSpellsStore } from '@/stores/character/spells/spells.store';

import MyTextarea from '@/components/my-components/MyTextarea.vue';
import NullSpellbook from './NullSpellbook.vue';
import SpellCarousel from './SpellCarousel.vue';

const characterStore = useCharacterStore();
const spellsStore = useSpellsStore();

const updateCarousel = ref(0);

onMounted(async () => {
  await spellsStore.getSpellbook();
  updateCarousel.value++;
});

const spellComponentsComputed = computed({
  get(): string {
    return spellsStore.spellComponents;
  },
  set(value: string): void {
    spellsStore.setSpellComponents(value);
  },
});

const saveCharacter = async (): Promise<void> => {
  await characterStore.saveCharacter(characterStore.currentCharacter);
};
const setSpellComponents = (value: string): void => {
  spellComponentsComputed.value = value;
};
</script>

<template>
  <section id="spells-area" class="width-100-percent flex-column-center">
    <h1 id="spells-title" class="header my-0">
      {{ $t('character_sheet.spells.title') }}
    </h1>

    <section id="spellbook-area" class="mt-6">
      <NullSpellbook v-if="spellsStore.spellbook === null" />
      <SpellCarousel v-else :key="updateCarousel" />
    </section>

    <my-textarea
      class="mt-6"
      :name="$t('character_sheet.spells.spell_components')"
      :value="spellComponentsComputed"
      @input="setSpellComponents"
      @blur="saveCharacter"
    />
  </section>
</template>

<style lang="scss" scoped></style>
