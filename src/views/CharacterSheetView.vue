<script lang="ts" setup>
import { onUnmounted } from 'vue';
import { emptyCharacterMock } from '@/mocks/allCharacters';
import { useCharacterStore } from '@/stores/character/character.store';
import { useHealthAndRestsStore } from '@/stores/character/healthAndRests/healthAndRests.store';

import MyCard from '@/components/my-components/MyCard.vue';
import MyDivider from '@/components/my-components/MyDivider.vue';

import NameAndXP from '@/components/character-sheet/NameAndXP.vue';
import HealthAndRests from '@/components/character-sheet/HealthAndRests.vue';
import DeathSaves from '@/components/character-sheet/DeathSaves.vue';
import QuickStats from '@/components/character-sheet/QuickStats.vue';
import EquipmentArea from '@/components/character-sheet/EquipmentArea.vue';
import SpellsArea from '@/components/character-sheet/SpellsArea.vue';
import AbilityScores from '@/components/character-sheet/AbilityScores.vue';
import SkillsArea from '@/components/character-sheet/SkillsArea.vue';
import RacialTraits from '@/components/character-sheet/RacialTraits.vue';
import ClassFeatures from '@/components/character-sheet/ClassFeatures.vue';
import ProficienciesArea from '@/components/character-sheet/ProficienciesArea.vue';
import InventoryArea from '@/components/character-sheet/InventoryArea.vue';
import DescriptionArea from '@/components/character-sheet/DescriptionArea.vue';
import NotesArea from '@/components/character-sheet/NotesArea.vue';

const characterStore = useCharacterStore();
const healthAndRestsStore = useHealthAndRestsStore();

onUnmounted(() => {
  characterStore.setCurrentCharacterData(emptyCharacterMock);
});
</script>

<template>
  <my-card
    id="character-sheet-view"
    class="pa-4 pb-6 overflow flex flex-column"
    height="90%"
    width="80%"
  >
    <NameAndXP />
    <my-divider />

    <HealthAndRests />
    <my-divider />

    <DeathSaves v-if="healthAndRestsStore.currentHP === 0" />
    <my-divider v-if="healthAndRestsStore.currentHP === 0" />

    <QuickStats />
    <my-divider />

    <EquipmentArea />
    <my-divider />

    <SpellsArea />
    <my-divider />

    <AbilityScores />
    <my-divider />

    <SkillsArea />
    <my-divider />

    <RacialTraits />
    <my-divider />

    <ClassFeatures />
    <my-divider />

    <ProficienciesArea />
    <my-divider />

    <InventoryArea />
    <my-divider />

    <DescriptionArea />
    <my-divider />

    <NotesArea />
  </my-card>
</template>
