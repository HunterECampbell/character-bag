<script lang="ts" setup>
import { useHealthAndRestsStore } from '@/stores/character/healthAndRests/healthAndRests.store';

import HealthAndRests from '@/components/character-sheet/HealthAndRests.vue';
import DeathSaves from '@/components/character-sheet/DeathSaves.vue';
import QuickStats from '@/components/character-sheet/QuickStats.vue';
import ProficienciesArea from '@/components/character-sheet/ProficienciesArea.vue';
import EquipmentArea from '@/components/character-sheet/EquipmentArea.vue';
import SpellsArea from '@/components/character-sheet/spells/SpellsArea.vue';

import MyDivider from '@/components/my-components/MyDivider.vue';

const healthAndRestsStore = useHealthAndRestsStore();
</script>

<template>
  <div id="combat-view">
    <HealthAndRests />
    <MyDivider />

    <DeathSaves v-if="healthAndRestsStore.currentHP === 0" />
    <MyDivider v-if="healthAndRestsStore.currentHP === 0" />

    <QuickStats />
    <MyDivider />

    <ProficienciesArea />
    <MyDivider />

    <EquipmentArea />
    <MyDivider />

    <SpellsArea />
    <MyDivider />
  </div>
</template>

<style lang="scss" scoped></style>
