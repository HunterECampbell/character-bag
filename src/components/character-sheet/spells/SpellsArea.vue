<script lang="ts" setup>
import { computed, onMounted, ref } from 'vue';
import { useCharacterStore } from '@/stores/character/character.store';
import { useSpellsStore } from '@/stores/character/spells/spells.store';

import MyButtonIconWithLabel from '@/components/my-components/MyButtonIconWithLabel.vue';
import MyTextarea from '@/components/my-components/MyTextarea.vue';
import NavMenuSpellsIcon from '@/assets/svg-components/nav-menu-spells-icon.vue';
import NullSpellbook from './NullSpellbook.vue';
import SelectFromSpellbookModal from './SelectFromSpellbookModal.vue';
import SelectSpellCreationTypeModal from './SelectSpellCreationTypeModal.vue';
import SpellCarousel from './SpellCarousel.vue';
import { emptySpell } from '@/utils';

const characterStore = useCharacterStore();
const spellsStore = useSpellsStore();

const showCreationTypeModal = ref(false);
const showSelectFromSpellbookModal = ref(false);
const spellCarousel = ref();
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

const closeCreationTypeModal = (): void => {
  showCreationTypeModal.value = false;
};
const closeSelectFromSpellbookModal = (): void => {
  showSelectFromSpellbookModal.value = false;
};
const manuallyCreateSpell = (): void => {
  closeCreationTypeModal();
  openSpell();
};
const openCreationTypeModal = (): void => {
  showCreationTypeModal.value = true;
};
const openSelectFromSpellbookModal = (): void => {
  closeCreationTypeModal();
  showSelectFromSpellbookModal.value = true;
};
const openSpell = (): void => {
  spellCarousel.value.openSpell(emptySpell);
};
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

    <MyButtonIconWithLabel
      v-if="spellsStore.spellbook"
      id="add-spell-button"
      class="mt-4"
      :label="$t('character_sheet.spells.buttons.add')"
      @click="openCreationTypeModal"
    >
      <NavMenuSpellsIcon id="add-spell-icon" />
    </MyButtonIconWithLabel>

    <section id="spellbook-area" class="mt-6">
      <NullSpellbook v-if="spellsStore.spellbook === null" />
      <SpellCarousel
        v-if="spellsStore.spellbook && !showSelectFromSpellbookModal"
        :key="updateCarousel"
        ref="spellCarousel"
      />
    </section>

    <my-textarea
      class="mt-6"
      :name="$t('character_sheet.spells.spell_components')"
      :value="spellComponentsComputed"
      @input="setSpellComponents"
      @blur="saveCharacter"
    />
  </section>

  <SelectSpellCreationTypeModal
    :show-modal="showCreationTypeModal"
    @manually-create="manuallyCreateSpell"
    @select-from-spellbook="openSelectFromSpellbookModal"
    @close="closeCreationTypeModal"
  />

  <SelectFromSpellbookModal
    :show-modal="showSelectFromSpellbookModal"
    @close="closeSelectFromSpellbookModal"
  />
</template>

<style lang="scss" scoped>
#spells-area {
  #add-spell-icon {
    fill: white;
    height: 90px;
  }
}
</style>
