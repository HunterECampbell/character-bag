<script lang="ts" setup>
import CoinsArea from '@/components/character-sheet/CoinsArea.vue';
import InventoryArea from '@/components/character-sheet/InventoryArea.vue';

import MyDivider from '@/components/my-components/MyDivider.vue';
</script>

<template>
  <div id="inventory-view">
    <CoinsArea />
    <MyDivider />

    <InventoryArea />
    <MyDivider />
  </div>
</template>

<style lang="scss" scoped></style>
