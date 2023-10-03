<script lang="ts" setup>
import ProficienciesArea from '@/components/character-sheet/ProficienciesArea.vue';
import AbilityScores from '@/components/character-sheet/AbilityScores.vue';
import SkillsArea from '@/components/character-sheet/SkillsArea.vue';

import MyDivider from '@/components/my-components/MyDivider.vue';
</script>

<template>
  <div id="skills-and-attributes-view">
    <ProficienciesArea />
    <MyDivider />

    <AbilityScores />
    <MyDivider />

    <SkillsArea />
    <MyDivider />

    <!-- TODO: Advantages/Disadvantages -->

    <!-- TODO: Immunities/Resistances -->

    <!-- TODO: Conditions -->
  </div>
</template>

<style lang="scss" scoped></style>
