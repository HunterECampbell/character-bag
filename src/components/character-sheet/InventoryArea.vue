<script lang="ts" setup>
import { computed } from 'vue';
import { useCharacterStore } from '@/stores/character/character.store';
import { useInventoryStore } from '@/stores/character/inventory/inventory.store';

import MyTextarea from '../my-components/MyTextarea.vue';

const characterStore = useCharacterStore();
const inventoryStore = useInventoryStore();

const inventoryComputed = computed({
  get(): string {
    return inventoryStore.inventory;
  },
  set(value: string): void {
    inventoryStore.setInventory(value);
  },
});

const saveCharacter = async (): Promise<void> => {
  await characterStore.saveCharacter(characterStore.currentCharacter);
};
const setInventory = (value: string): void => {
  inventoryComputed.value = value;
};
</script>

<template>
  <section id="inventory-area" class="width-100-percent flex-column-center">
    <h1 id="inventory-title" class="header my-0">
      {{ $t('character_sheet.inventory.title') }}
    </h1>

    <my-textarea
      class="mt-6"
      :name="$t('character_sheet.inventory.title')"
      :value="inventoryComputed"
      @input="setInventory"
      @blur="saveCharacter"
    />
  </section>
</template>

<style lang="scss" scoped></style>
