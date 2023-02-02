<script lang="ts" setup>
import { computed } from 'vue';
import { useInventoryStore } from '@/stores/character/inventory/inventory.store';

import MyTextarea from '../my-components/MyTextarea.vue';

const inventoryStore = useInventoryStore();

const inventoryComputed = computed({
  get(): string {
    return inventoryStore.inventory;
  },
  set(value: string): void {
    inventoryStore.setInventory(value);
  },
});

const setInventory = (value: string): void => {
  inventoryComputed.value = value;
};
</script>

<template>
  <h1 id="inventory-title" class="header my-0">
    {{ $t('character_sheet.inventory.title') }}
  </h1>

  <my-textarea
    class="mt-6"
    :name="$t('character_sheet.inventory.title')"
    :value="inventoryComputed"
    @input="setInventory"
  />
</template>

<style lang="scss" scoped></style>
